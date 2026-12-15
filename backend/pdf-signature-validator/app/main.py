from __future__ import annotations

import logging

from fastapi import FastAPI, File, Form, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from starlette.concurrency import run_in_threadpool

from .config import get_settings
from .schemas import ValidationReport
from .validator import InvalidPdf, TrustStoreNotReady, _load_revocation_evidence, _load_trust_roots, validate_pdf_bytes

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("infojano.pdf-validator")

settings = get_settings()
app = FastAPI(
    title="InfoJano PDF Signature Validator API",
    version="0.1.0",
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
    return {
        "service": "infojano-pdf-signature-validator",
        "status": "ready" if trust_ready else "preliminary_only",
        "validation_enabled": True,
        "certificate_trust_enabled": trust_ready,
        "revocation_evidence_configured": bool(
            _load_revocation_evidence(settings.crl_bundle_dir, (".crl", ".der"))
            or _load_revocation_evidence(settings.ocsp_bundle_dir, (".ocsp", ".der"))
        ),
        "final_valid_verdict_enabled": False,
        "max_upload_bytes": settings.max_upload_bytes,
    }

@app.post("/api/validate", response_model=ValidationReport)
async def validate(file: UploadFile = File(...), password: str = Form(default="")):
    filename = (file.filename or "document.pdf").replace("\\", "/").split("/")[-1][:120]
    if not filename.lower().endswith(".pdf"):
        raise HTTPException(status_code=415, detail="Only PDF files are supported.")

    content_type = (file.content_type or "").lower()
    if content_type not in {"application/pdf", "application/octet-stream", ""}:
        raise HTTPException(status_code=415, detail="The uploaded file must be a PDF.")

    try:
        data = await file.read(settings.max_upload_bytes + 1)
    finally:
        await file.close()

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
