#!/usr/bin/env python3
"""Offline, fail-closed audit of operator-supplied India PKI trust material.

This is a material preflight only. It does not download files, build a complete
RFC 5280 path, or decide PDF signature validity. Root pins must be authenticated
out-of-band with CCA before being placed in the manifest.
"""
from __future__ import annotations

import argparse
import json
import sys
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

from cryptography import x509
from cryptography.hazmat.primitives import hashes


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
    return cert.fingerprint(hashes.SHA256()).hex().upper()


def utc(value: datetime) -> datetime:
    if value.tzinfo is None:
        return value.replace(tzinfo=timezone.utc)
    return value.astimezone(timezone.utc)


def _check_root(cert: x509.Certificate, now: datetime) -> None:
    if cert.subject != cert.issuer:
        raise ValueError("Pinned certificate is not self-issued.")
    try:
        constraints = cert.extensions.get_extension_for_class(x509.BasicConstraints).value
    except x509.ExtensionNotFound as exc:
        raise ValueError("Pinned certificate has no BasicConstraints CA extension.") from exc
    if not constraints.ca:
        raise ValueError("Pinned certificate is not a CA.")
    try:
        usage = cert.extensions.get_extension_for_class(x509.KeyUsage).value
        if not usage.key_cert_sign:
            raise ValueError("Pinned CA certificate does not permit keyCertSign.")
    except x509.ExtensionNotFound:
        pass
    if not (utc(cert.not_valid_before_utc) <= now <= utc(cert.not_valid_after_utc)):
        raise ValueError("Pinned root certificate is outside its validity period.")
    try:
        cert.verify_directly_issued_by(cert)
    except Exception as exc:
        raise ValueError("Pinned self-issued root certificate self-signature is invalid.") from exc


def audit(manifest_path: Path, certs_dir: Path, crls_dir: Path, now: datetime | None = None) -> dict[str, Any]:
    if not manifest_path.is_file():
        raise ValueError("Manifest file does not exist.")
    if not certs_dir.is_dir():
        raise ValueError("Certificate directory does not exist.")
    if not crls_dir.is_dir():
        raise ValueError("CRL directory does not exist.")

    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    pins = {str(x).replace(":", "").upper() for x in manifest.get("approved_root_sha256", [])}
    if not pins:
        raise ValueError("Manifest has no approved_root_sha256 pins; obtain CCA out-of-band fingerprints first.")
    if any(len(pin) != 64 or any(ch not in "0123456789ABCDEF" for ch in pin) for pin in pins):
        raise ValueError("Every approved root pin must be a 64-character SHA-256 hex fingerprint.")

    now_utc = utc(now or datetime.now(timezone.utc))
    certificates: list[tuple[Path, x509.Certificate]] = []
    for path in sorted(certs_dir.iterdir()):
        if path.is_file() and path.suffix.lower() in {".pem", ".cer", ".crt", ".der"}:
            try:
                certificates.append((path, load_certificate(path)))
            except Exception as exc:
                raise ValueError(f"Cannot parse certificate file: {path.name}") from exc

    found_pins = {sha256_fingerprint(cert): (path, cert) for path, cert in certificates}
    missing_pins = sorted(pins - set(found_pins))
    if missing_pins:
        raise ValueError("Pinned root certificate(s) missing or fingerprint mismatch: " + ", ".join(missing_pins))
    for pin in sorted(pins):
        try:
            _check_root(found_pins[pin][1], now_utc)
        except ValueError as exc:
            raise ValueError(f"Pinned root {found_pins[pin][0].name} failed root checks: {exc}") from exc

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

        issuer_candidates = [(cert_path, cert) for cert_path, cert in certificates if cert.subject == crl.issuer]
        if len(issuer_candidates) != 1:
            failures.append(f"{path.name}: expected exactly one issuer certificate, found {len(issuer_candidates)}")
            continue
        issuer_path, issuer = issuer_candidates[0]
        try:
            signature_valid = crl.is_signature_valid(issuer.public_key())
        except Exception:
            signature_valid = False
        try:
            issuer_usage = issuer.extensions.get_extension_for_class(x509.KeyUsage).value
            if not issuer_usage.crl_sign:
                failures.append(f"{path.name}: issuer certificate does not permit cRLSign")
                signature_valid = False
        except x509.ExtensionNotFound:
            pass
        last_update_raw = getattr(crl, "last_update_utc", None) or crl.last_update
        next_update_raw = getattr(crl, "next_update_utc", None) or crl.next_update
        last_update = utc(last_update_raw)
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
        "root_pins_matched": sorted(pins),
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
