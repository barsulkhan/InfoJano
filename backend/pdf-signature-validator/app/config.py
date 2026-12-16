from __future__ import annotations

import os
from dataclasses import dataclass


@dataclass(frozen=True)
class Settings:
    cca_trust_bundle: str
    crl_bundle_dir: str
    intermediate_bundle: str
    ocsp_bundle_dir: str
    allowed_origins: tuple[str, ...]
    max_upload_bytes: int


def get_settings() -> Settings:
    raw_origins = os.getenv("ALLOWED_ORIGINS", "http://localhost:8000")
    origins = tuple(item.strip() for item in raw_origins.split(",") if item.strip())
    try:
        max_bytes = int(os.getenv("MAX_UPLOAD_BYTES", str(20 * 1024 * 1024)))
    except ValueError:
        max_bytes = 20 * 1024 * 1024
    max_bytes = min(max(max_bytes, 1024 * 1024), 20 * 1024 * 1024)
    return Settings(
        cca_trust_bundle=os.getenv("CCA_TRUST_BUNDLE", "/app/trust/cca-trust-bundle.pem"),
        crl_bundle_dir=os.getenv("CCA_CRL_BUNDLE_DIR", "/app/trust/crls"),
        intermediate_bundle=os.getenv("CCA_INTERMEDIATE_BUNDLE", "/app/trust/cca-intermediates.pem"),
        ocsp_bundle_dir=os.getenv("CCA_OCSP_BUNDLE_DIR", "/app/trust/ocsp"),
        allowed_origins=origins,
        max_upload_bytes=max_bytes,
    )
