#!/usr/bin/env python3
"""Offline, fail-closed audit of operator-supplied India PKI trust material.

This tool does not download files, discover trust anchors, build a complete
certificate path, or decide PDF signature validity. Root SHA-256 pins must be
obtained out-of-band from CCA and placed in the manifest by an operator.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import sys
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

from cryptography import x509
from cryptography.hazmat.primitives import serialization


def load_certificate(path: Path) -> x509.Certificate:
    data = path.read_bytes()
    if b"-----BEGIN CERTIFICATE-----" in data:
        return x509.load_pem_x509_certificate(data)
    return x509.load_der_x509_certificate(data)


def load_crl(path: Path) -> x509.CertificateRevocationList:
    data = path.read_bytes()
    if b"-----BEGIN X509 CRL-----" in data:
        return x509.load_pem_x509_crl(data)
    return x509.load_der_x509_crl(data)


def sha256_fingerprint(cert: x509.Certificate) -> str:
    return cert.fingerprint(__import__("cryptography").hazmat.primitives.hashes.SHA256()).hex().upper()


def utc(value: datetime) -> datetime:
    if value.tzinfo is None:
        return value.replace(tzinfo=timezone.utc)
    return value.astimezone(timezone.utc)


def audit(manifest_path: Path, certs_dir: Path, crls_dir: Path, now: datetime | None = None) -> dict[str, Any]:
    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    pins = {str(x).replace(":", "").upper() for x in manifest.get("approved_root_sha256", [])}
    if not pins:
        raise ValueError("Manifest has no approved_root_sha256 pins; obtain CCA out-of-band fingerprints first.")

    certificates: list[tuple[Path, x509.Certificate]] = []
    for path in sorted(certs_dir.iterdir()):
        if path.is_file() and path.suffix.lower() in {".pem", ".cer", ".crt", ".der"}:
            try:
                certificates.append((path, load_certificate(path)))
            except Exception as exc:
                raise ValueError(f"Cannot parse certificate file: {path.name}") from exc

    found_pins = {sha256_fingerprint(cert): path.name for path, cert in certificates}
    missing_pins = sorted(pins - set(found_pins))
    unexpected_pins = sorted(set(found_pins) & pins)
    if missing_pins:
        raise ValueError("Pinned root certificate(s) missing or fingerprint mismatch: " + ", ".join(missing_pins))

    now_utc = utc(now or datetime.now(timezone.utc))
    crl_results = []
    failures = []
    for path in sorted(crls_dir.iterdir()):
        if not path.is_file() or path.suffix.lower() not in {".crl", ".der", ".pem"}:
            continue
        try:
            crl = load_crl(path)
        except Exception:
            failures.append(f"{path.name}: parse failed")
            continue

        issuer_candidates = [
            (cert_path, cert) for cert_path, cert in certificates
            if cert.subject == crl.issuer
        ]
        if len(issuer_candidates) != 1:
            failures.append(f"{path.name}: expected exactly one issuer certificate, found {len(issuer_candidates)}")
            continue
        issuer_path, issuer = issuer_candidates[0]
        try:
            signature_valid = crl.is_signature_valid(issuer.public_key())
        except Exception:
            signature_valid = False
        last_update = utc(getattr(crl, "last_update_utc", crl.last_update))
        next_update_raw = getattr(crl, "next_update_utc", crl.next_update)
        next_update = utc(next_update_raw) if next_update_raw else None
        fresh = last_update <= now_utc and next_update is not None and now_utc <= next_update
        if not signature_valid:
            failures.append(f"{path.name}: CRL signature invalid for {issuer_path.name}")
        if not fresh:
            failures.append(f"{path.name}: CRL is not current or has no nextUpdate")
        crl_results.append({
            "file": path.name,
            "issuer_certificate": issuer_path.name,
            "signature_valid": bool(signature_valid),
            "this_update": last_update.isoformat(),
            "next_update": next_update.isoformat() if next_update else None,
            "fresh_at_audit_time": bool(fresh),
            "revoked_serial_count": len(crl),
        })

    if not crl_results:
        failures.append("No CRL files were audited.")
    return {
        "audit_status": "passed" if not failures else "failed",
        "root_pins_matched": unexpected_pins,
        "crls": crl_results,
        "failures": failures,
        "limitations": [
            "This is an offline material audit, not complete RFC 5280 path validation.",
            "CRL distribution-point scope, delta-CRL composition, indirect CRLs and policy constraints require separate review.",
            "No OCSP response is evaluated by this tool.",
            "A passed audit does not establish that a signer certificate is trusted or not revoked.",
            "Root pins must be authenticated out-of-band with CCA before use."
        ]
    }


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--manifest", type=Path, required=True)
    parser.add_argument("--certs-dir", type=Path, required=True)
    parser.add_argument("--crls-dir", type=Path, required=True)
    args = parser.parse_args()
    try:
        result = audit(args.manifest, args.certs_dir, args.crls_dir)
    except Exception as exc:
        print(json.dumps({"audit_status": "failed", "failures": [str(exc)]}, indent=2))
        return 2
    print(json.dumps(result, indent=2))
    return 0 if result["audit_status"] == "passed" else 1


if __name__ == "__main__":
    sys.exit(main())
