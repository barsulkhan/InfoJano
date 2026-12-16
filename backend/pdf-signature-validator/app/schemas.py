from __future__ import annotations

from typing import Literal
from pydantic import BaseModel, Field


FinalStatus = Literal["valid", "invalid", "indeterminate", "valid_with_warnings"]


class SignatureResult(BaseModel):
    index: int = Field(ge=1)
    field_name: str | None = None
    signer: str | None = None
    cryptographic_status: Literal["passed", "failed", "indeterminate"]
    content_integrity_status: Literal["passed", "failed", "indeterminate"] = "indeterminate"
    cms_signature_status: Literal["passed", "failed", "indeterminate"] = "indeterminate"
    trust_status: Literal["trusted", "untrusted", "not_configured", "indeterminate"]
    revocation_status: Literal["not_checked", "good", "revoked", "unknown"]
    coverage: str | None = None
    signing_time: str | None = None
    signing_time_source: str | None = None
    timestamp_status: Literal["valid", "invalid", "indeterminate", "not_present"] = "indeterminate"
    timestamp_time: str | None = None
    digest_algorithm: str | None = None
    signature_algorithm: str | None = None
    docmdp_ok: bool | None = None
    modification_analysis: str
    final_status: FinalStatus
    details: list[str] = Field(default_factory=list)


class ValidationReport(BaseModel):
    filename: str
    signature_count: int = Field(ge=0)
    document_status: Literal["signatures_found", "no_signatures", "indeterminate"]
    signatures: list[SignatureResult] = Field(default_factory=list)
    notice: str


class BatchFileResult(BaseModel):
    filename: str
    outcome: Literal["completed", "rejected", "error"]
    report: ValidationReport | None = None
    error: str | None = None


class BatchValidationReport(BaseModel):
    requested_count: int = Field(ge=1, le=50)
    processed_count: int = Field(ge=0, le=50)
    results: list[BatchFileResult] = Field(default_factory=list)
    notice: str
