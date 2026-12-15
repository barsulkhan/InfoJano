from __future__ import annotations

import io
import os
from pathlib import Path
from typing import Any

from pyhanko.keys import load_certs_from_pemder
from pyhanko.pdf_utils.reader import PdfFileReader
from pyhanko_certvalidator import ValidationContext
from pyhanko.sign.validation import validate_pdf_signature

from .schemas import SignatureResult, ValidationReport


class TrustStoreNotReady(RuntimeError):
    pass


class InvalidPdf(ValueError):
    pass


def _load_trust_roots(bundle_path: str):
    path = Path(bundle_path)
    if not path.is_file() or path.stat().st_size == 0:
        raise TrustStoreNotReady("The CCA trust bundle has not been configured.")
    roots = list(load_certs_from_pemder([str(path)]))
    if not roots:
        raise TrustStoreNotReady("The configured trust bundle contains no certificates.")
    return roots


def _subject_name(cert: Any) -> str | None:
    try:
        return cert.subject.human_friendly
    except Exception:
        return None


def validate_pdf_bytes(data: bytes, filename: str, trust_bundle: str) -> ValidationReport:
    if not data.startswith(b"%PDF-"):
        raise InvalidPdf("The uploaded file does not have a valid PDF header.")

    try:
        reader = PdfFileReader(io.BytesIO(data), strict=True)
        signatures = list(reader.embedded_signatures)
    except Exception as exc:
        # Never expose parser internals or uploaded document contents to clients.
        raise InvalidPdf("The PDF could not be safely parsed. It may be damaged, encrypted, or unsupported.") from exc

    if not signatures:
        return ValidationReport(
            filename=filename,
            signature_count=0,
            document_status="no_signatures",
            signatures=[],
            notice="No embedded digital signatures were found. A visible signature image is not a cryptographic PDF signature.",
        )

    roots = _load_trust_roots(trust_bundle)
    validation_context = ValidationContext(
        trust_roots=roots,
        allow_fetching=False,
    )

    results: list[SignatureResult] = []
    for index, embedded in enumerate(signatures, start=1):
        details: list[str] = []
        field_name = getattr(embedded, "field_name", None)
        signer = _subject_name(getattr(embedded, "signer_cert", None))
        try:
            status = validate_pdf_signature(
                embedded,
                signer_validation_context=validation_context,
            )
            passed = bool(status.bottom_line)
            details.append(status.pretty_print_details())
            results.append(SignatureResult(
                index=index,
                field_name=str(field_name) if field_name else None,
                signer=signer,
                cryptographic_status="passed" if passed else "failed",
                trust_status="trusted" if passed else "indeterminate",
                revocation_status="not_checked",
                final_status="indeterminate",
                details=details + [
                    "Online CRL/OCSP revocation checking is deliberately disabled in this initial build.",
                    "A successful library bottom-line result is not sufficient for a final Valid verdict until CCA policy, timestamp and revocation checks are implemented and tested.",
                ],
            ))
        except Exception:
            results.append(SignatureResult(
                index=index,
                field_name=str(field_name) if field_name else None,
                signer=signer,
                cryptographic_status="indeterminate",
                trust_status="indeterminate",
                revocation_status="not_checked",
                final_status="indeterminate",
                details=["This signature could not be fully validated with the currently configured validation policy."],
            ))

    return ValidationReport(
        filename=filename,
        signature_count=len(results),
        document_status="signatures_found",
        signatures=results,
        notice="Preliminary validation only. Final Valid status is disabled until the CCA trust policy, revocation checks and representative test corpus have passed review.",
    )
