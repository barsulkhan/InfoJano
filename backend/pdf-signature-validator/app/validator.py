from __future__ import annotations

import io
from pathlib import Path
from typing import Any

from asn1crypto import crl as asn1_crl, pem as asn1_pem
from pyhanko.keys import load_certs_from_pemder
from pyhanko.pdf_utils.reader import PdfFileReader
from pyhanko_certvalidator import ValidationContext
from pyhanko.sign.validation import validate_pdf_signature

from .schemas import SignatureResult, ValidationReport


class TrustStoreNotReady(RuntimeError):
    pass


class InvalidPdf(ValueError):
    pass


class PdfPasswordError(InvalidPdf):
    pass


def _load_trust_roots(bundle_path: str):
    path = Path(bundle_path)
    if not path.is_file() or path.stat().st_size == 0:
        raise TrustStoreNotReady("The CCA trust bundle has not been configured.")
    try:
        roots = list(load_certs_from_pemder([str(path)]))
    except Exception as exc:
        raise TrustStoreNotReady("The configured CCA trust bundle could not be parsed.") from exc
    if not roots:
        raise TrustStoreNotReady("The configured trust bundle contains no certificates.")
    return roots


def _load_intermediate_certs(bundle_path: str) -> list:
    """Load issuer/intermediate certificates as chain-building material, never trust anchors."""
    if not bundle_path:
        return []
    path = Path(bundle_path)
    if not path.is_file():
        return []
    if path.stat().st_size <= 0 or path.stat().st_size > 5 * 1024 * 1024:
        raise TrustStoreNotReady("The intermediate certificate bundle has an invalid size.")
    try:
        certs = list(load_certs_from_pemder([str(path)]))
    except Exception as exc:
        raise TrustStoreNotReady("The intermediate certificate bundle could not be parsed.") from exc
    if not certs:
        raise TrustStoreNotReady("The intermediate certificate bundle contains no certificates.")
    return certs


def _load_crl_files(file_paths: tuple[str, ...]) -> list[bytes]:
    """Load explicit PEM/DER CRL files and return validated DER bytes."""
    items: list[bytes] = []
    total = 0
    for filename in file_paths:
        path = Path(filename)
        if not path.is_file():
            continue
        size = path.stat().st_size
        if size <= 0 or size > 10 * 1024 * 1024:
            raise TrustStoreNotReady("A configured CRL file has an invalid size.")
        total += size
        if total > 50 * 1024 * 1024:
            raise TrustStoreNotReady("The configured CRL files exceed 50 MiB.")
        raw = path.read_bytes()
        try:
            if raw.lstrip().startswith(b"-----BEGIN"):
                label, _headers, der_bytes = asn1_pem.unarmor(raw)
                if label not in {"X509 CRL", "CRL"}:
                    raise ValueError("Unexpected PEM object type.")
            else:
                der_bytes = raw
            # Validate ASN.1 structure before passing evidence to pyhanko-certvalidator.
            asn1_crl.CertificateList.load(der_bytes, strict=True)
        except Exception as exc:
            raise TrustStoreNotReady(
                f"A configured CRL file is not a valid PEM/DER X.509 CRL: {path.name}"
            ) from exc
        items.append(der_bytes)
    return items


def _load_revocation_evidence(directory: str, suffixes: tuple[str, ...]) -> list[bytes]:
    """Load DER CRL/OCSP evidence from a directory; never fetch uploaded URLs."""
    path = Path(directory)
    if not path.is_dir():
        return []
    items: list[bytes] = []
    total = 0
    for item in sorted(path.iterdir()):
        if not item.is_file() or item.suffix.lower() not in suffixes:
            continue
        size = item.stat().st_size
        if size <= 0 or size > 10 * 1024 * 1024:
            raise TrustStoreNotReady("A revocation evidence file has an invalid size.")
        total += size
        if total > 50 * 1024 * 1024:
            raise TrustStoreNotReady("The revocation evidence bundle exceeds 50 MiB.")
        raw = item.read_bytes()
        if item.suffix.lower() in {".crl", ".der"} and raw.lstrip().startswith(b"-----BEGIN"):
            try:
                _label, _headers, raw = asn1_pem.unarmor(raw)
                asn1_crl.CertificateList.load(raw, strict=True)
            except Exception as exc:
                raise TrustStoreNotReady("A PEM CRL in the evidence directory could not be parsed.") from exc
        items.append(raw)
    return items


def verify_crl_file(path: str, issuer_certificates: list, now=None) -> dict:
    """Verify a local CRL's issuer, signature and validity window against supplied CA certificates."""
    from datetime import datetime, timezone
    from cryptography import x509
    from cryptography.hazmat.primitives.asymmetric import dsa, ec, ed25519, ed448, padding, rsa

    file_path = Path(path)
    result = {"file": file_path.name, "present": file_path.is_file(), "parsed": False,
              "issuer_matched": False, "signature_valid": False, "currently_valid": False}
    if not file_path.is_file():
        return result
    try:
        raw = file_path.read_bytes()
        crl = (x509.load_pem_x509_crl(raw) if raw.lstrip().startswith(b"-----BEGIN")
               else x509.load_der_x509_crl(raw))
        result["parsed"] = True
        result["issuer"] = crl.issuer.rfc4514_string()
        result["last_update"] = crl.last_update_utc.isoformat()
        result["next_update"] = crl.next_update_utc.isoformat() if crl.next_update_utc else None
        matches = [cert for cert in issuer_certificates if cert.subject == crl.issuer]
        if len(matches) != 1:
            result["error"] = "CRL issuer did not match exactly one configured CA certificate."
            return result
        issuer = matches[0]
        result["issuer_matched"] = True
        key = issuer.public_key()
        signature = crl.signature
        payload = crl.tbs_certlist_bytes
        algorithm = crl.signature_hash_algorithm
        if isinstance(key, rsa.RSAPublicKey):
            key.verify(signature, payload, padding.PKCS1v15(), algorithm)
        elif isinstance(key, ec.EllipticCurvePublicKey):
            key.verify(signature, payload, ec.ECDSA(algorithm))
        elif isinstance(key, dsa.DSAPublicKey):
            key.verify(signature, payload, algorithm)
        elif isinstance(key, (ed25519.Ed25519PublicKey, ed448.Ed448PublicKey)):
            key.verify(signature, payload)
        else:
            result["error"] = "Unsupported CRL issuer public-key algorithm."
            return result
        result["signature_valid"] = True
        current = now or datetime.now(timezone.utc)
        last_update = crl.last_update_utc
        next_update = crl.next_update_utc
        result["currently_valid"] = bool(next_update and last_update <= current <= next_update)
        if not result["currently_valid"]:
            result["error"] = "CRL is outside its validity window or has no nextUpdate."
    except Exception as exc:
        result["error"] = f"CRL verification failed: {type(exc).__name__}"
    return result


def _subject_name(cert: Any) -> str | None:
    try:
        return cert.subject.human_friendly
    except Exception:
        return None


def _enum_name(value: Any) -> str | None:
    if value is None:
        return None
    return getattr(value, "name", str(value))


def validate_pdf_bytes(
    data: bytes,
    filename: str,
    trust_bundle: str,
    password: str | None = None,
    crl_bundle_dir: str = "/app/trust/crls",
    ocsp_bundle_dir: str = "/app/trust/ocsp",
    intermediates_bundle: str = "",
    crl_files: tuple[str, ...] = (),
) -> ValidationReport:
    if not data.startswith(b"%PDF-"):
        raise InvalidPdf("The uploaded file does not have a valid PDF header.")

    try:
        reader = PdfFileReader(io.BytesIO(data), strict=True)
        if getattr(reader, "encrypted", False):
            if not password:
                raise PdfPasswordError("This PDF is password-protected. Enter its password and try again.")
            auth_result = reader.decrypt(password)
            auth_status = getattr(auth_result, "status", auth_result)
            if _enum_name(auth_status) == "FAILED":
                raise PdfPasswordError("The PDF password is incorrect. Check it and try again.")
        signatures = list(reader.embedded_signatures)
    except PdfPasswordError:
        raise
    except Exception as exc:
        raise InvalidPdf("The PDF could not be safely parsed. It may be damaged or unsupported.") from exc

    if not signatures:
        return ValidationReport(
            filename=filename,
            signature_count=0,
            document_status="no_signatures",
            signatures=[],
            notice="No embedded digital signatures were found. A visible signature image is not a cryptographic PDF signature.",
        )

    try:
        roots = _load_trust_roots(trust_bundle)
        trust_configured = True
    except TrustStoreNotReady:
        roots = []
        trust_configured = False

    # Intermediate certificates help build a chain but are never promoted to trust anchors.
    intermediates = _load_intermediate_certs(intermediates_bundle)
    crls = _load_crl_files(crl_files)
    crls.extend(_load_revocation_evidence(crl_bundle_dir, (".crl", ".der")))
    ocsps = _load_revocation_evidence(ocsp_bundle_dir, (".ocsp", ".der"))
    revocation_configured = bool(crls or ocsps)

    results: list[SignatureResult] = []
    for index, embedded in enumerate(signatures, start=1):
        validation_context = ValidationContext(
            trust_roots=roots,
            other_certs=intermediates,
            allow_fetching=False,
            crls=crls,
            ocsps=ocsps,
            revocation_mode="hard-fail",
        )
        details: list[str] = []
        field_name = getattr(embedded, "field_name", None)
        signer = _subject_name(getattr(embedded, "signer_cert", None))
        try:
            status = validate_pdf_signature(
                embedded,
                signer_validation_context=validation_context,
            )
            intact = bool(status.intact)
            cms_valid = bool(status.valid)
            trusted = bool(status.trusted) if trust_configured else False
            signer = _subject_name(getattr(status, "signing_cert", None)) or signer
            coverage = _enum_name(getattr(status, "coverage", None))
            signer_reported_dt = getattr(status, "signer_reported_dt", None)
            timestamp_status_obj = getattr(status, "timestamp_validity", None)
            timestamp_valid = getattr(timestamp_status_obj, "valid", None) if timestamp_status_obj is not None else None
            timestamp_intact = getattr(timestamp_status_obj, "intact", None) if timestamp_status_obj is not None else None
            timestamp_trusted = getattr(timestamp_status_obj, "trusted", None) if timestamp_status_obj is not None else None
            timestamp_status = (
                "not_present" if timestamp_status_obj is None else
                "valid" if timestamp_valid is True and timestamp_intact is True and timestamp_trusted is True else
                "invalid" if timestamp_valid is False or timestamp_intact is False or timestamp_trusted is False else
                "indeterminate"
            )
            timestamp_time = getattr(timestamp_status_obj, "timestamp", None) if timestamp_status_obj is not None else None
            signing_time = timestamp_time if timestamp_time is not None else signer_reported_dt
            signing_time_source = "trusted_timestamp" if timestamp_status == "valid" else "signer_reported" if signer_reported_dt is not None else "unknown"
            docmdp_ok = getattr(status, "docmdp_ok", None)
            diff_result = getattr(status, "diff_result", None)
            modification_analysis = (
                "not_available" if diff_result is None
                else _enum_name(getattr(diff_result, "modification_level", None)) or "analysed"
            )

            details.append(status.pretty_print_details())
            if not trust_configured:
                details.append("CCA root trust bundle is not configured; certificate trust was not evaluated.")
            details.append(
                "Local CRL/OCSP evidence was supplied to hard-fail validation; per-certificate GOOD status still requires fixture-based verification."
                if revocation_configured else
                "No local CRL/OCSP evidence is configured; revocation cannot be established."
            )
            details.append("Final status remains indeterminate until the CCA trust policy and real signed-PDF test corpus pass review.")

            content_integrity_status = "passed" if intact is True else "failed" if intact is False else "indeterminate"
            cms_signature_status = "passed" if cms_valid is True else "failed" if cms_valid is False else "indeterminate"
            if content_integrity_status == "failed" or cms_signature_status == "failed":
                crypto_status = "failed"
            elif content_integrity_status == "passed" and cms_signature_status == "passed":
                crypto_status = "passed"
            else:
                crypto_status = "indeterminate"
            details.append(f"PDF signed-content digest integrity: {content_integrity_status}.")
            details.append(f"CMS signature-value verification: {cms_signature_status}.")

            results.append(SignatureResult(
                index=index,
                field_name=str(field_name) if field_name else None,
                signer=signer,
                cryptographic_status=crypto_status,
                content_integrity_status=content_integrity_status,
                cms_signature_status=cms_signature_status,
                trust_status=("trusted" if trusted else "untrusted") if trust_configured else "not_configured",
                revocation_status="unknown",
                coverage=coverage,
                signing_time=signing_time.isoformat() if hasattr(signing_time, "isoformat") else None,
                signing_time_source=signing_time_source,
                timestamp_status=timestamp_status,
                timestamp_time=timestamp_time.isoformat() if hasattr(timestamp_time, "isoformat") else None,
                digest_algorithm=str(getattr(status, "md_algorithm", "") or "") or None,
                signature_algorithm=str(getattr(status, "pkcs7_signature_mechanism", "") or "") or None,
                docmdp_ok=docmdp_ok if isinstance(docmdp_ok, bool) else None,
                modification_analysis=modification_analysis,
                final_status="indeterminate",
                details=details,
            ))
        except Exception:
            results.append(SignatureResult(
                index=index,
                field_name=str(field_name) if field_name else None,
                signer=signer,
                cryptographic_status="indeterminate",
                content_integrity_status="indeterminate",
                cms_signature_status="indeterminate",
                trust_status="indeterminate",
                revocation_status="unknown",
                coverage=None,
                signing_time=None,
                signing_time_source="unknown",
                timestamp_status="indeterminate",
                timestamp_time=None,
                digest_algorithm=None,
                signature_algorithm=None,
                docmdp_ok=None,
                modification_analysis="not_available",
                final_status="indeterminate",
                details=["This signature could not be fully validated with the currently configured validation policy."],
            ))

    return ValidationReport(
        filename=filename,
        signature_count=len(results),
        document_status="signatures_found",
        signatures=results,
        notice=(
            "Preliminary validation only. CCA root trust bundle is not configured; intermediate certificates and CRLs are supplemental evidence only. Final Valid status remains disabled."
            if not trust_configured else
            "Preliminary validation only. Final Valid status remains disabled until the CCA policy, revocation checks and representative test corpus pass review."
        ),
    )
