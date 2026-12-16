from datetime import datetime, timedelta, timezone
from types import SimpleNamespace

import pytest
from cryptography import x509
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import rsa
from cryptography.x509.oid import NameOID

from app.revocation import evaluate_validation_path_revocation


NOW = datetime(2026, 12, 16, 12, 0, tzinfo=timezone.utc)


def make_ca(name, issuer_key=None, issuer_name=None):
    key = rsa.generate_private_key(public_exponent=65537, key_size=2048)
    subject = x509.Name([x509.NameAttribute(NameOID.COMMON_NAME, name)])
    issuer_key = issuer_key or key
    issuer_name = issuer_name or subject
    cert = (
        x509.CertificateBuilder()
        .subject_name(subject)
        .issuer_name(issuer_name)
        .public_key(key.public_key())
        .serial_number(x509.random_serial_number())
        .not_valid_before(NOW - timedelta(days=30))
        .not_valid_after(NOW + timedelta(days=365))
        .add_extension(x509.BasicConstraints(ca=True, path_length=None), critical=True)
        .add_extension(x509.KeyUsage(
            digital_signature=True, content_commitment=False, key_encipherment=False,
            data_encipherment=False, key_agreement=False, key_cert_sign=True,
            crl_sign=True, encipher_only=False, decipher_only=False,
        ), critical=True)
        .add_extension(x509.SubjectKeyIdentifier.from_public_key(key.public_key()), critical=False)
        .add_extension(x509.AuthorityKeyIdentifier.from_issuer_public_key(issuer_key.public_key()), critical=False)
        .sign(issuer_key, hashes.SHA256())
    )
    return key, cert


def make_leaf(name, issuer_key, issuer_cert, serial):
    return (
        x509.CertificateBuilder()
        .subject_name(x509.Name([x509.NameAttribute(NameOID.COMMON_NAME, name)]))
        .issuer_name(issuer_cert.subject)
        .public_key(rsa.generate_private_key(public_exponent=65537, key_size=2048).public_key())
        .serial_number(serial)
        .not_valid_before(NOW - timedelta(days=10))
        .not_valid_after(NOW + timedelta(days=90))
        .add_extension(x509.BasicConstraints(ca=False, path_length=None), critical=True)
        .add_extension(x509.AuthorityKeyIdentifier.from_issuer_public_key(issuer_key.public_key()), critical=False)
        .sign(issuer_key, hashes.SHA256())
    )


def make_crl(issuer_key, issuer_cert, revoked_serials=(), next_update=None):
    builder = (
        x509.CertificateRevocationListBuilder()
        .issuer_name(issuer_cert.subject)
        .last_update(NOW - timedelta(hours=1))
        .next_update(next_update or NOW + timedelta(days=7))
        .add_extension(x509.AuthorityKeyIdentifier.from_issuer_public_key(issuer_key.public_key()), critical=False)
    )
    for serial in revoked_serials:
        entry = (
            x509.RevokedCertificateBuilder()
            .serial_number(serial)
            .revocation_date(NOW - timedelta(days=1))
            .build()
        )
        builder = builder.add_revoked_certificate(entry)
    return builder.sign(issuer_key, hashes.SHA256()).public_bytes(serialization.Encoding.DER)


def make_path(root, intermediate, leaf):
    certs = [root, intermediate, leaf]
    return SimpleNamespace(iter_certs=lambda include_root: iter(certs if include_root else certs[1:]))


def test_current_verified_crls_report_good_for_complete_path():
    root_key, root = make_ca("Root")
    int_key, intermediate = make_ca("Intermediate", root_key, root.subject)
    leaf = make_leaf("Signer", int_key, intermediate, 12345)
    crls = [make_crl(root_key, root), make_crl(int_key, intermediate)]
    status, details = evaluate_validation_path_revocation(make_path(root, intermediate, leaf), crls, NOW)
    assert status == "good"
    assert len(details) == 2


def test_exact_serial_membership_reports_revoked():
    root_key, root = make_ca("Root")
    int_key, intermediate = make_ca("Intermediate", root_key, root.subject)
    leaf = make_leaf("Signer", int_key, intermediate, 98765)
    crls = [make_crl(root_key, root), make_crl(int_key, intermediate, [leaf.serial_number])]
    status, details = evaluate_validation_path_revocation(make_path(root, intermediate, leaf), crls, NOW)
    assert status == "revoked"
    assert any("listed" in detail for detail in details)


def test_missing_or_stale_issuer_crl_is_unknown():
    root_key, root = make_ca("Root")
    int_key, intermediate = make_ca("Intermediate", root_key, root.subject)
    leaf = make_leaf("Signer", int_key, intermediate, 555)
    crls = [make_crl(root_key, root)]
    status, _ = evaluate_validation_path_revocation(make_path(root, intermediate, leaf), crls, NOW)
    assert status == "unknown"

    stale = [make_crl(root_key, root), make_crl(int_key, intermediate, next_update=NOW - timedelta(seconds=1))]
    status, _ = evaluate_validation_path_revocation(make_path(root, intermediate, leaf), stale, NOW)
    assert status == "unknown"


def test_wrong_issuer_crl_is_not_accepted():
    root_key, root = make_ca("Root")
    int_key, intermediate = make_ca("Intermediate", root_key, root.subject)
    other_key, other_ca = make_ca("Other CA")
    leaf = make_leaf("Signer", int_key, intermediate, 777)
    crls = [make_crl(root_key, root), make_crl(other_key, other_ca)]
    status, _ = evaluate_validation_path_revocation(make_path(root, intermediate, leaf), crls, NOW)
    assert status == "unknown"

def test_bad_signature_and_wrong_aki_fail_closed():
    root_key, root = make_ca("Root")
    int_key, intermediate = make_ca("Intermediate", root_key, root.subject)
    leaf = make_leaf("Signer", int_key, intermediate, 888)

    # Same issuer DN, different key: issuer-name matching alone must not pass.
    impostor_key, impostor = make_ca("Intermediate")
    impostor_crl = make_crl(impostor_key, impostor)
    status, _ = evaluate_validation_path_revocation(
        make_path(root, intermediate, leaf),
        [make_crl(root_key, root), impostor_crl],
        NOW,
    )
    assert status == "unknown"

    # A validly signed CRL with an AKI pointing at another key is also rejected.
    wrong_aki_builder = (
        x509.CertificateRevocationListBuilder()
        .issuer_name(intermediate.subject)
        .last_update(NOW - timedelta(hours=1))
        .next_update(NOW + timedelta(days=7))
        .add_extension(
            x509.AuthorityKeyIdentifier.from_issuer_public_key(root_key.public_key()),
            critical=False,
        )
    )
    wrong_aki_crl = wrong_aki_builder.sign(int_key, hashes.SHA256()).public_bytes(
        serialization.Encoding.DER
    )
    status, _ = evaluate_validation_path_revocation(
        make_path(root, intermediate, leaf),
        [make_crl(root_key, root), wrong_aki_crl],
        NOW,
    )
    assert status == "unknown"


def test_malformed_crl_is_not_accepted_as_good():
    root_key, root = make_ca("Root")
    int_key, intermediate = make_ca("Intermediate", root_key, root.subject)
    leaf = make_leaf("Signer", int_key, intermediate, 999)
    status, _ = evaluate_validation_path_revocation(
        make_path(root, intermediate, leaf),
        [make_crl(root_key, root), b"not-a-crl"],
        NOW,
    )
    assert status == "unknown"
