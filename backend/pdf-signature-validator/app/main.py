from __future__ import annotations

import logging
from pathlib import Path

from fastapi import FastAPI, File, Form, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from starlette.concurrency import run_in_threadpool

from .config import get_settings
from .schemas import BatchFileResult, BatchValidationReport, ValidationReport
from .validator import InvalidPdf, TrustStoreNotReady, _load_crl_files, _load_intermediate_certs, _load_revocation_evidence, _load_trust_roots, validate_pdf_bytes, verify_crl_file

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("infojano.pdf-validator")

settings = get_settings()
MAX_BATCH_FILES = 50
MAX_BATCH_TOTAL_BYTES = 100 * 1024 * 1024

app = FastAPI(
    title="InfoJano PDF Signature Validator API",
    version="0.2.0",
    docs_url=None,
    redoc_url=None,
    openapi_url=None,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=list(settings.allowed_origins),
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)


@app.middleware("http")
async def security_headers(request, call_next):
    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["Referrer-Policy"] = "no-referrer"
    response.headers["Cache-Control"] = "no-store"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["Permissions-Policy"] = "camera=(), microphone=(), geolocation=()"
    return response


@app.get("/health")
async def health():
    try:
        _load_trust_roots(settings.cca_trust_bundle)
        trust_ready = True
    except TrustStoreNotReady:
        trust_ready = False
    intermediate_path = getattr(settings, "cca_intermediates_bundle", "")
    intermediate_path_present = bool(intermediate_path and Path(intermediate_path).is_file())
    try:
        intermediates = _load_intermediate_certs(intermediate_path)
        intermediate_error = None
    except TrustStoreNotReady as exc:
        intermediates = []
        intermediate_error = str(exc)

    # Report every configured Render CRL separately. Missing files must be
    # visible in health output instead of silently looking like a complete setup.
    crl_file_checks = []
    explicit_crls = []
    for filename in getattr(settings, "crl_files", ()):
        path = Path(filename)
        check = {"file": path.name, "present": path.is_file(), "parsed": False}
        if path.is_file():
            try:
                parsed = _load_crl_files((str(path),))
                check["parsed"] = len(parsed) == 1
                explicit_crls.extend(parsed)
            except TrustStoreNotReady as exc:
                check["error"] = str(exc)
        crl_file_checks.append(check)

    # Cryptographically verify each configured CRL against the CA certificates
    # already supplied as trust roots/intermediates. Presence or ASN.1 parsing alone
    # must never be represented as verified revocation evidence.
    crl_crypto_checks = []
    try:
        from cryptography import x509
        issuer_certificates = []
        for bundle in (settings.cca_trust_bundle, intermediate_path):
            if bundle and Path(bundle).is_file():
                issuer_certificates.extend(x509.load_pem_x509_certificates(Path(bundle).read_bytes()))
        for filename in getattr(settings, "crl_files", ()):
            crl_crypto_checks.append(verify_crl_file(filename, issuer_certificates))
    except Exception as exc:
        crl_crypto_checks = [{"error": f"CRL issuer verification unavailable: {type(exc).__name__}"}]

    try:
        directory_crls = _load_revocation_evidence(
            settings.crl_bundle_dir, (".crl", ".der")
        )
        directory_crl_error = None
    except TrustStoreNotReady as exc:
        directory_crls = []
        directory_crl_error = str(exc)
    try:
        ocsps = _load_revocation_evidence(
            settings.ocsp_bundle_dir, (".ocsp", ".der")
        )
        ocsp_error = None
    except TrustStoreNotReady as exc:
        ocsps = []
        ocsp_error = str(exc)

    return {
        "service": "infojano-pdf-signature-validator",
        "status": "preliminary_only",
        "validation_enabled": True,
        "certificate_trust_enabled": trust_ready,
        "intermediate_bundle_present": intermediate_path_present,
        "intermediate_certificates_loaded": len(intermediates),
        "intermediate_bundle_error": intermediate_error,
        "crl_file_checks": crl_file_checks,
        "crl_cryptographic_checks": crl_crypto_checks,
        "crl_crypto_failures": [item.get("file", "bundle") for item in crl_crypto_checks if not (item.get("issuer_matched") and item.get("signature_valid") and item.get("currently_valid"))],
        "missing_crl_files": [item["file"] for item in crl_file_checks if not item["present"]],
        "invalid_crl_files": [item["file"] for item in crl_file_checks if item["present"] and not item["parsed"]],
        "directory_crl_error": directory_crl_error,
        "ocsp_evidence_error": ocsp_error,
        "revocation_evidence_configured": bool(explicit_crls or directory_crls or ocsps),
        "crl_evidence_count": len(explicit_crls) + len(directory_crls),
        "final_valid_verdict_enabled": False,
        "max_upload_bytes": settings.max_upload_bytes,
        "max_batch_files": MAX_BATCH_FILES,
        "max_batch_total_bytes": MAX_BATCH_TOTAL_BYTES,
    }


def _safe_filename(file: UploadFile) -> str:
    return (file.filename or "document.pdf").replace("\\", "/").split("/")[-1][:120]


def _validate_upload_type(file: UploadFile, filename: str) -> str | None:
    if not filename.lower().endswith(".pdf"):
        return "Only PDF files are supported."
    content_type = (file.content_type or "").lower()
    if content_type not in {"application/pdf", "application/octet-stream", ""}:
        return "The uploaded file must be a PDF."
    return None


async def _read_bounded_upload(file: UploadFile) -> bytes:
    try:
        return await file.read(settings.max_upload_bytes + 1)
    finally:
        await file.close()


@app.post("/api/validate", response_model=ValidationReport)
async def validate(file: UploadFile = File(...), password: str = Form(default="")):
    filename = _safe_filename(file)
    type_error = _validate_upload_type(file, filename)
    if type_error:
        await file.close()
        raise HTTPException(status_code=415, detail=type_error)

    data = await _read_bounded_upload(file)
    if not data:
        raise HTTPException(status_code=400, detail="The uploaded PDF is empty.")
    if len(data) > settings.max_upload_bytes:
        raise HTTPException(status_code=413, detail="The PDF exceeds the 20 MB upload limit.")
    if not data.startswith(b"%PDF-"):
        raise HTTPException(status_code=422, detail="The uploaded file does not have a valid PDF header.")

    try:
        return await run_in_threadpool(
            validate_pdf_bytes,
            data,
            filename,
            settings.cca_trust_bundle,
            password or None,
            settings.crl_bundle_dir,
            settings.ocsp_bundle_dir,
            getattr(settings, "cca_intermediates_bundle", ""),
            getattr(settings, "crl_files", ()),
        )
    except TrustStoreNotReady:
        raise HTTPException(
            status_code=503,
            detail="The India CCA trust store is not configured. Validation is unavailable; no validity result has been issued.",
        )
    except InvalidPdf as exc:
        raise HTTPException(status_code=422, detail=str(exc))
    except Exception:
        logger.exception("PDF validation failed; document contents are not logged.")
        raise HTTPException(status_code=500, detail="The PDF could not be validated. Please try another supported PDF.")


@app.post("/api/validate/batch", response_model=BatchValidationReport)
async def validate_batch(
    files: list[UploadFile] = File(...),
    passwords: list[str] = Form(default=[]),
):
    if not files:
        raise HTTPException(status_code=422, detail="Choose at least one PDF file.")
    if len(files) > MAX_BATCH_FILES:
        for file in files:
            await file.close()
        raise HTTPException(status_code=413, detail=f"A batch can contain at most {MAX_BATCH_FILES} PDF files.")

    declared_total = sum(file.size or 0 for file in files)
    if declared_total > MAX_BATCH_TOTAL_BYTES:
        for file in files:
            await file.close()
        raise HTTPException(status_code=413, detail="The batch total upload limit is 100 MB.")

    results: list[BatchFileResult] = []
    total_bytes = 0
    batch_limit_reached = False

    for index, file in enumerate(files):
        filename = _safe_filename(file)
        if batch_limit_reached:
            await file.close()
            results.append(BatchFileResult(
                filename=filename,
                outcome="rejected",
                error="The batch total upload limit of 100 MB has been reached; this file was not processed.",
            ))
            continue

        type_error = _validate_upload_type(file, filename)
        if type_error:
            await file.close()
            results.append(BatchFileResult(
                filename=filename,
                outcome="rejected",
                error=type_error,
            ))
            continue

        data = await _read_bounded_upload(file)
        total_bytes += len(data)
        if total_bytes > MAX_BATCH_TOTAL_BYTES:
            batch_limit_reached = True
            results.append(BatchFileResult(
                filename=filename,
                outcome="rejected",
                error="The batch total upload limit of 100 MB has been reached.",
            ))
            continue
        if not data:
            results.append(BatchFileResult(
                filename=filename,
                outcome="rejected",
                error="The uploaded PDF is empty.",
            ))
            continue
        if len(data) > settings.max_upload_bytes:
            results.append(BatchFileResult(
                filename=filename,
                outcome="rejected",
                error="The PDF exceeds the 20 MB per-file upload limit.",
            ))
            continue
        if not data.startswith(b"%PDF-"):
            results.append(BatchFileResult(
                filename=filename,
                outcome="rejected",
                error="The uploaded file does not have a valid PDF header.",
            ))
            continue
        password = passwords[index] if index < len(passwords) else ""
        try:
            report = await run_in_threadpool(
                validate_pdf_bytes,
                data,
                filename,
                settings.cca_trust_bundle,
                password or None,
                settings.crl_bundle_dir,
                settings.ocsp_bundle_dir,
                getattr(settings, "cca_intermediates_bundle", ""),
                getattr(settings, "crl_files", ()),
            )
            results.append(BatchFileResult(
                filename=filename,
                outcome="completed",
                report=report,
            ))
        except (InvalidPdf, TrustStoreNotReady) as exc:
            results.append(BatchFileResult(
                filename=filename,
                outcome="error",
                error=str(exc),
            ))
        except Exception:
            logger.exception("PDF batch item validation failed; document contents are not logged.")
            results.append(BatchFileResult(
                filename=filename,
                outcome="error",
                error="The PDF could not be validated. Please try another supported PDF.",
            ))

    return BatchValidationReport(
        requested_count=len(files),
        processed_count=len(results),
        results=results,
        notice=(
            "Batch processing is preliminary only. Each file and embedded signature is reported separately. "
            "No file receives a final Valid verdict until the CCA trust policy, authenticated revocation checks "
            "and representative real-PDF test corpus have passed review."
        ),
    )
