from __future__ import annotations

import os
from dataclasses import dataclass


DEFAULT_CRL_FILES = (
    "/etc/secrets/cca-india-2022.crl",
    "/etc/secrets/ncode-ca-2022.crl",
    "/etc/secrets/ncode-dsc-subca-2022.crl",
    "/etc/secrets/ncode-esign-subca-2024.crl",
)


@dataclass(frozen=True)
class Settings:
    cca_trust_bundle: str
    cca_intermediates_bundle: str
    crl_files: tuple[str, ...]
    crl_bundle_dir: str
    ocsp_bundle_dir: str
    allowed_origins: tuple[str, ...]
    max_upload_bytes: int


def get_settings() -> Settings:
    raw_origins = os.getenv("ALLOWED_ORIGINS", "http://localhost:8000")
    origins = tuple(item.strip() for item in raw_origins.split(",") if item.strip())
    raw_crl_files = os.getenv("CCA_CRL_FILES", ",".join(DEFAULT_CRL_FILES))
    crl_files = tuple(item.strip() for item in raw_crl_files.split(",") if item.strip())
    try:
        max_bytes = int(os.getenv("MAX_UPLOAD_BYTES", str(20 * 1024 * 1024)))
    except ValueError:
        max_bytes = 20 * 1024 * 1024
    max_bytes = min(max(max_bytes, 1024 * 1024), 20 * 1024 * 1024)
    return Settings(
        # The CCA India 2022 standard document-signing root was supplied
        # for this project and its SHA-256 fingerprint was confirmed by the
        # project owner against the CCA email. The separate SPL root is excluded.
        cca_trust_bundle=os.getenv(
            "CCA_TRUST_BUNDLE", "/app/trust/cca-trust-bundle.pem"
        ),
        cca_intermediates_bundle=os.getenv(
            "CCA_INTERMEDIATES_BUNDLE", "/etc/secrets/cca-intermediates.pem"
        ),
        crl_files=crl_files,
        crl_bundle_dir=os.getenv("CCA_CRL_BUNDLE_DIR", "/app/trust/crls"),
        ocsp_bundle_dir=os.getenv("CCA_OCSP_BUNDLE_DIR", "/app/trust/ocsp"),
        allowed_origins=origins,
        max_upload_bytes=max_bytes,
    )
