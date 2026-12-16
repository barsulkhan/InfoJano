from datetime import datetime, timedelta, timezone
import json

from cryptography import x509
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import rsa
from cryptography.x509.oid import NameOID

from trust.audit_trust_material import audit, sha256_fingerprint


def make_root_and_crl(tmp_path, next_update_delta=timedelta(days=2)):
    key = rsa.generate_private_key(public_exponent=65537, key_size=2048)
    name = x509.Name([x509.NameAttribute(NameOID.COMMON_NAME, "Synthetic Test Root")])
    now = datetime.now(timezone.utc)
    cert = (
        x509.CertificateBuilder()
        .subject_name(name).issuer_name(name).public_key(key.public_key())
        .serial_number(1001)
        .not_valid_before((now - timedelta(days=1)).replace(tzinfo=None))
        .not_valid_after((now + timedelta(days=365)).replace(tzinfo=None))
        .add_extension(x509.BasicConstraints(ca=True, path_length=1), critical=True)
        .add_extension(x509.KeyUsage(
            digital_signature=True, content_commitment=False, key_encipherment=False,
            data_encipherment=False, key_agreement=False, key_cert_sign=True,
            crl_sign=True, encipher_only=False, decipher_only=False,
        ), critical=True)
        .sign(key, hashes.SHA256())
    )
    crl = (
        x509.CertificateRevocationListBuilder()
        .issuer_name(name)
        .last_update((now - timedelta(minutes=1)).replace(tzinfo=None))
        .next_update((now + next_update_delta).replace(tzinfo=None))
        .sign(key, hashes.SHA256())
    )
    certs = tmp_path / "certs"
    crls = tmp_path / "crls"
    certs.mkdir()
    crls.mkdir()
    (certs / "root.pem").write_bytes(cert.public_bytes(serialization.Encoding.PEM))
    (crls / "root.crl").write_bytes(crl.public_bytes(serialization.Encoding.DER))
    manifest = tmp_path / "manifest.json"
    manifest.write_text(json.dumps({"approved_root_sha256": [sha256_fingerprint(cert)]}))
    return manifest, certs, crls


def test_audit_passes_for_pinned_root_and_signed_fresh_crl(tmp_path):
    manifest, certs, crls = make_root_and_crl(tmp_path)
    result = audit(manifest, certs, crls)
    assert result["audit_status"] == "passed"
    assert result["crls"][0]["signature_valid"] is True
    assert result["crls"][0]["fresh_at_audit_time"] is True


def test_audit_fails_when_root_pin_does_not_match(tmp_path):
    manifest, certs, crls = make_root_and_crl(tmp_path)
    manifest.write_text(json.dumps({"approved_root_sha256": ["00" * 32]}))
    try:
        audit(manifest, certs, crls)
    except ValueError as exc:
        assert "fingerprint mismatch" in str(exc)
    else:
        raise AssertionError("mismatched root pin must fail closed")


def test_audit_fails_for_expired_crl(tmp_path):
    manifest, certs, crls = make_root_and_crl(tmp_path, next_update_delta=timedelta(seconds=-1))
    result = audit(manifest, certs, crls)
    assert result["audit_status"] == "failed"
    assert result["crls"][0]["fresh_at_audit_time"] is False



def test_audit_rejects_pinned_non_ca_certificate(tmp_path):
    manifest, certs, crls = make_root_and_crl(tmp_path)
    key = rsa.generate_private_key(public_exponent=65537, key_size=2048)
    name = x509.Name([x509.NameAttribute(NameOID.COMMON_NAME, "Not A CA")])
    now = datetime.now(timezone.utc)
    leaf = (
        x509.CertificateBuilder()
        .subject_name(name).issuer_name(name).public_key(key.public_key())
        .serial_number(2002)
        .not_valid_before((now - timedelta(days=1)).replace(tzinfo=None))
        .not_valid_after((now + timedelta(days=30)).replace(tzinfo=None))
        .add_extension(x509.BasicConstraints(ca=False, path_length=None), critical=True)
        .sign(key, hashes.SHA256())
    )
    (certs / "root.pem").write_bytes(leaf.public_bytes(serialization.Encoding.PEM))
    manifest.write_text(json.dumps({"approved_root_sha256": [sha256_fingerprint(leaf)]}))
    try:
        audit(manifest, certs, crls)
    except ValueError as exc:
        assert "not a CA" in str(exc)
    else:
        raise AssertionError("a pinned non-CA certificate must fail closed")


def test_audit_rejects_malformed_sha256_pin(tmp_path):
    manifest, certs, crls = make_root_and_crl(tmp_path)
    manifest.write_text(json.dumps({"approved_root_sha256": ["NOT-A-FINGERPRINT"]}))
    try:
        audit(manifest, certs, crls)
    except ValueError as exc:
        assert "64-character SHA-256" in str(exc)
    else:
        raise AssertionError("malformed root pin must fail closed")
