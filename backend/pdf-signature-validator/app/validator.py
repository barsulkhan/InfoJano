from __future__ import annotations

import io
from pathlib import Path
from typing import Any

from pyhanko.keys import load_certs_from_pemder
from pyhanko.pdf_utils.reader import PdfFileReader
from pyhanko_certvalidator import ValidationContext
from pyhanko_certvalidator.errors import RevokedError
from pyhanko.sign.validation import validate_pdf_signature

from .schemas import SignatureResult, ValidationReport
from .revocation import evaluate_validation_path_revocation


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


def _load_revocation_evidence(directory: str, suffixes: tuple[str, ...]) -> list[bytes]:
    """Load reviewed DER CRL/OCSP evidence; never fetch URLs from uploaded PDFs."""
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
        items.append(item.read_bytes())
    return items


def _load_intermediate_certs(bundle_path: str):
    path = Path(bundle_path)
    if not path.is_file() or path.stat().st_size == 0:
        return []
    try:
        certs = list(load_certs_from_pemder([str(path)]))
    except Exception as exc:
        raise TrustStoreNotReady("The configured CCA intermediate certificate bundle could not be parsed.") from exc
    return certs


def _subject_name(cert: Any) -> str | None:
    try:
        return cert.subject.human_friendly
    except Exception:
        return None


def _enum_name(value: Any) -> str | None:
    if value is None:
        return None
    return getattr(value, "name", str(value))


def validate_pdf_bytes(data: bytes, filename: str, trust_bundle: str, password: str | None = None, crl_bundle_dir: str = "/app/trust/crls", ocsp_bundle_dir: str = "/app/trust/ocsp", intermediate_bundle: str = "/app/trust/cca-intermediates.pem") -> ValidationReport:
    if not data.startswith(b"%PDF-"):
        raise InvalidPdf("The uploaded file does not have a valid PDF header.")

    try:
        reader = PdfFileReader(io.BytesIO(data), strict=True)
        if getattr(reader, "encrypted", False):
            if not password:
                raise PdfPasswordError("This PDF is password-protected. Enter its password and try again.")
            auth_result = reader.decrypt(password)
            # pyHanko versions expose AuthStatus either directly or via a
            # small result wrapper. Handle both without assuming .status.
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
        # Allow a preliminary integrity-only inspection for development/testing.
        # An empty trust list must never be interpreted as a trusted chain.
        roots = []
        trust_configured = False
    intermediates = _load_intermediate_certs(intermediate_bundle) if trust_configured else []
    crls = _load_revocation_evidence(crl_bundle_dir, ('.crl', '.der'))
    ocsps = _load_revocation_evidence(ocsp_bundle_dir, ('.ocsp', '.der'))
    revocation_configured = bool(crls or ocsps)
    # ValidationContext is stateful: it accumulates certificate and revocation
    # evidence. Create one context per signature to prevent evidence gathered
    # while processing one signer from influencing another signer.
    # Remote fetching remains disabled until a reviewed SSRF-safe policy exists.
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
            if diff_result is None:
                modification_analysis = "not_available"
            else:
                modification_analysis = _enum_name(getattr(diff_result, "modification_level", None)) or "analysed"

            details.append(status.pretty_print_details())
            revocation_status = "unknown"
            revocation_details_obj = getattr(status, "revocation_details", None)
            validation_path = getattr(status, "validation_path", None)
            if revocation_details_obj is not None:
                # pyHanko reports a revocation event on the signer or its path.
                revocation_status = "revoked"
                details.append("pyHanko reported revocation evidence for the signer certificate or its validation path.")
            elif trust_configured and trusted and validation_path is not None and crls:
                revocation_status, path_revocation_details = evaluate_validation_path_revocation(
                    validation_path, crls
                )
                details.extend(path_revocation_details)
            else:
                details.append("Per-certificate revocation is unknown: a trusted validation path and applicable local CRLs are required.")
            if not trust_configured:
                details.append("CCA trust bundle is not configured; certificate trust was not evaluated.")
            details.append("Local CRL/OCSP evidence was supplied to hard-fail validation; the separate per-certificate CRL evaluator reports its own result." if revocation_configured else "No local CRL/OCSP evidence is configured; revocation cannot be established.")
            details.append("Final status is deliberately indeterminate until the CCA policy and revocation evidence are implemented and verified.")

            # Keep the PDF byte-range digest and CMS public-key signature checks
            # separate. A single combined flag hides which cryptographic layer failed.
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
                # GOOD is emitted only after a trusted path is available and every
                # non-root certificate has a current, issuer-matching, verified CRL.
                revocation_status=revocation_status,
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
        except RevokedError:
            results.append(SignatureResult(
                index=index,
                field_name=str(field_name) if field_name else None,
                signer=signer,
                cryptographic_status="indeterminate",
                content_integrity_status="indeterminate",
                cms_signature_status="indeterminate",
                trust_status="indeterminate",
                revocation_status="revoked",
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
                details=["pyHanko's hard-fail path validation reported a revoked certificate in the signer chain; cryptographic signature details are not promoted from this failed validation attempt."],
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
        notice=("Preliminary validation only. CCA trust bundle is not configured, so certificate trust was not evaluated. Final Valid status is disabled until the CCA trust policy, revocation checks and representative test corpus have passed review." if not trust_configured else "Preliminary validation only. Final Valid status is disabled until the CCA trust policy, revocation checks and representative test corpus have passed review."),
    )
