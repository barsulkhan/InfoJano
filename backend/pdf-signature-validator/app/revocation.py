from __future__ import annotations

from datetime import datetime, timezone
from typing import Iterable, Any

from cryptography import x509
from cryptography.exceptions import InvalidSignature
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.asymmetric import dsa, ec, ed25519, ed448, padding, rsa


class RevocationEvidenceError(ValueError):
    """Raised when supplied CRL evidence cannot be safely evaluated."""


def _to_crypto_cert(cert: Any) -> x509.Certificate:
    if isinstance(cert, x509.Certificate):
        return cert
    dump = getattr(cert, "dump", None)
    if callable(dump):
        return x509.load_der_x509_certificate(dump())
    raise RevocationEvidenceError("Unsupported certificate representation in validation path.")


def _verify_crl_signature(crl: x509.CertificateRevocationList, issuer: x509.Certificate) -> None:
    public_key = issuer.public_key()
    signature = crl.signature
    payload = crl.tbs_certlist_bytes
    algorithm = crl.signature_hash_algorithm

    if isinstance(public_key, rsa.RSAPublicKey):
        params = getattr(crl, "signature_algorithm_parameters", None)
        public_key.verify(signature, payload, params or padding.PKCS1v15(), algorithm)
    elif isinstance(public_key, ec.EllipticCurvePublicKey):
        public_key.verify(signature, payload, ec.ECDSA(algorithm))
    elif isinstance(public_key, dsa.DSAPublicKey):
        public_key.verify(signature, payload, algorithm)
    elif isinstance(public_key, (ed25519.Ed25519PublicKey, ed448.Ed448PublicKey)):
        public_key.verify(signature, payload)
    else:
        raise RevocationEvidenceError("Unsupported CRL issuer public-key algorithm.")


def _extension_value(obj: Any, extension_type: type):
    try:
        return obj.extensions.get_extension_for_class(extension_type).value
    except x509.ExtensionNotFound:
        return None


def _check_one_certificate(
    certificate: x509.Certificate,
    issuer: x509.Certificate,
    crl_bytes: Iterable[bytes],
    validation_time: datetime,
) -> tuple[str, str]:
    if certificate.issuer != issuer.subject:
        return "unknown", "Issuer distinguished name does not match the proposed issuer certificate."

    try:
        key_usage = issuer.extensions.get_extension_for_class(x509.KeyUsage).value
        if not key_usage.crl_sign:
            return "unknown", "Issuer certificate does not permit cRLSign."
    except x509.ExtensionNotFound:
        return "unknown", "Issuer certificate has no KeyUsage extension; cRLSign cannot be confirmed."

    matching: list[x509.CertificateRevocationList] = []
    for raw in crl_bytes:
        try:
            candidate = x509.load_der_x509_crl(raw)
        except Exception:
            continue
        if candidate.issuer == issuer.subject:
            matching.append(candidate)

    if len(matching) != 1:
        return "unknown", "No unique issuer-matching CRL is available."

    crl = matching[0]
    aki = _extension_value(crl, x509.AuthorityKeyIdentifier)
    issuer_ski = _extension_value(issuer, x509.SubjectKeyIdentifier)
    if aki is not None:
        expected_ski = issuer_ski.digest if issuer_ski is not None else x509.SubjectKeyIdentifier.from_public_key(issuer.public_key()).digest
        if aki.key_identifier is not None and aki.key_identifier != expected_ski:
            return "unknown", "CRL Authority Key Identifier does not match the issuer certificate."
        if aki.authority_cert_serial_number is not None and aki.authority_cert_serial_number != issuer.serial_number:
            return "unknown", "CRL Authority Key Identifier serial does not match the issuer certificate."
        if aki.authority_cert_issuer:
            directory_names = [
                name.value for name in aki.authority_cert_issuer
                if isinstance(name, x509.DirectoryName)
            ]
            if directory_names and issuer.issuer not in directory_names:
                return "unknown", "CRL Authority Key Identifier issuer does not match the issuer certificate."

    if _extension_value(crl, x509.DeltaCRLIndicator) is not None:
        return "unknown", "Delta CRLs are not supported by this evaluator."
    if _extension_value(crl, x509.IssuingDistributionPoint) is not None:
        return "unknown", "Scoped/indirect CRLs are not supported by this evaluator."

    this_update = getattr(crl, "last_update_utc", None)
    next_update = getattr(crl, "next_update_utc", None)
    if this_update is None or next_update is None:
        return "unknown", "CRL freshness interval is incomplete."
    if validation_time < this_update or validation_time >= next_update:
        return "unknown", "CRL is not current at the requested validation time."

    try:
        _verify_crl_signature(crl, issuer)
    except (InvalidSignature, ValueError, TypeError):
        return "unknown", "CRL signature could not be verified with the issuer certificate."
    except Exception:
        return "unknown", "CRL signature verification failed."

    revoked = crl.get_revoked_certificate_by_serial_number(certificate.serial_number)
    if revoked is not None:
        revocation_date = getattr(revoked, "revocation_date_utc", None)
        if revocation_date is None or revocation_date <= validation_time:
            return "revoked", "Certificate serial number is listed in its issuer's current, verified CRL."
    return "good", "Certificate serial number is not listed in its issuer's current, verified CRL."


def evaluate_validation_path_revocation(
    validation_path: Any,
    crl_bytes: Iterable[bytes],
    validation_time: datetime | None = None,
) -> tuple[str, list[str]]:
    """Evaluate every non-root certificate in a pyhanko ValidationPath.

    'good' is returned only if a complete path is supplied and each child has
    exactly one current, issuer-matching, signature-verified, unscoped CRL.
    Unsupported CRL forms or any missing evidence fail closed to 'unknown'.
    """
    when = validation_time or datetime.now(timezone.utc)
    if when.tzinfo is None:
        raise ValueError("validation_time must be timezone-aware")

    try:
        path_certs = [_to_crypto_cert(c) for c in validation_path.iter_certs(include_root=True)]
    except Exception:
        return "unknown", ["A complete certificate validation path is unavailable."]

    if len(path_certs) < 2:
        return "unknown", ["A complete certificate path with an issuer certificate is unavailable."]

    evidence = list(crl_bytes)
    details: list[str] = []
    overall = "good"
    # pyhanko ValidationPath iterates from trust anchor to leaf.
    for index in range(len(path_certs) - 1, 0, -1):
        child, issuer = path_certs[index], path_certs[index - 1]
        status, detail = _check_one_certificate(child, issuer, evidence, when)
        details.append(f"Serial {child.serial_number}: {detail}")
        if status == "revoked":
            overall = "revoked"
        elif status != "good" and overall != "revoked":
            overall = "unknown"

    return overall, details
