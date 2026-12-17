from types import SimpleNamespace

from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health_reports_setup_required_when_trust_bundle_missing(monkeypatch):
    from app import main
    monkeypatch.setattr(main, "settings", SimpleNamespace(
        cca_trust_bundle="/definitely/missing/cca.pem",
        crl_bundle_dir="/definitely/missing/crls",
        ocsp_bundle_dir="/definitely/missing/ocsp",
        cca_intermediates_bundle="/definitely/missing/intermediates.pem",
        crl_files=("/etc/secrets/missing-test.crl",),
        allowed_origins=("http://localhost:8000",),
        max_upload_bytes=20 * 1024 * 1024,
    ))
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "preliminary_only"
    assert response.json()["validation_enabled"] is True
    assert response.json()["certificate_trust_enabled"] is False
    assert response.json()["final_valid_verdict_enabled"] is False
    assert response.json()["missing_crl_files"] == ["missing-test.crl"]
    assert response.json()["intermediate_bundle_present"] is False


def test_rejects_non_pdf_extension():
    response = client.post(
        "/api/validate",
        files={"file": ("not-a-pdf.txt", b"hello", "text/plain")},
    )
    assert response.status_code == 415


def test_rejects_wrong_pdf_magic():
    response = client.post(
        "/api/validate",
        files={"file": ("fake.pdf", b"not a pdf", "application/pdf")},
    )
    assert response.status_code == 422


def test_rejects_malformed_pdf_with_pdf_header():
    response = client.post(
        "/api/validate",
        files={"file": ("broken.pdf", b"%PDF-1.7\\nnot-a-structured-pdf", "application/pdf")},
    )
    assert response.status_code == 422


def test_unsigned_pdf_is_reported_without_a_trust_store():
    response = client.post(
        "/api/validate",
        files={"file": ("unsigned.pdf", _minimal_unsigned_pdf(), "application/pdf")},
    )
    assert response.status_code == 200
    assert response.json()["document_status"] == "no_signatures"
    assert response.json()["signature_count"] == 0



def test_health_includes_security_headers():
    response = client.get("/health")
    assert response.headers["x-content-type-options"] == "nosniff"
    assert response.headers["cache-control"] == "no-store"
    assert response.headers["x-frame-options"] == "DENY"


def test_rejects_upload_over_configured_limit(monkeypatch):
    from app import main
    monkeypatch.setattr(main, "settings", SimpleNamespace(
        cca_trust_bundle="/definitely/missing/cca.pem",
        crl_bundle_dir="/definitely/missing/crls",
        ocsp_bundle_dir="/definitely/missing/ocsp",
        cca_intermediates_bundle="/definitely/missing/intermediates.pem",
        crl_files=(),
        allowed_origins=("http://localhost:8000",),
        max_upload_bytes=32,
    ))
    response = client.post(
        "/api/validate",
        files={"file": ("large.pdf", b"%PDF-" + b"x" * 40, "application/pdf")},
    )
    assert response.status_code == 413



def _minimal_unsigned_pdf():
    objects = [
        b"<< /Type /Catalog /Pages 2 0 R >>",
        b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
        b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 5 0 R >> >> /Contents 4 0 R >>",
        b"<< /Length 39 >>\nstream\nBT /F1 12 Tf 72 720 Td (Test PDF) Tj ET\nendstream",
        b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    ]
    output = bytearray(b"%PDF-1.4\n")
    offsets = [0]
    for number, body in enumerate(objects, start=1):
        offsets.append(len(output))
        output.extend(f"{number} 0 obj\n".encode())
        output.extend(body)
        output.extend(b"\nendobj\n")
    xref_offset = len(output)
    output.extend(f"xref\n0 {len(objects) + 1}\n".encode())
    output.extend(b"0000000000 65535 f \n")
    for offset in offsets[1:]:
        output.extend(f"{offset:010d} 00000 n \n".encode())
    output.extend(
        f"trailer\n<< /Size {len(objects) + 1} /Root 1 0 R >>\nstartxref\n{xref_offset}\n%%EOF\n".encode()
    )
    return bytes(output)


def test_valid_unsigned_pdf_is_reported_as_no_signatures():
    from app.validator import validate_pdf_bytes

    report = validate_pdf_bytes(
        _minimal_unsigned_pdf(),
        "unsigned.pdf",
        "/definitely/missing/cca.pem",
    )
    assert report.document_status == "no_signatures"
    assert report.signature_count == 0
    assert report.signatures == []



def test_each_signature_gets_an_isolated_validation_context(monkeypatch):
    from app import validator

    contexts = []
    signatures = [object(), object()]

    class FakeReader:
        def __init__(self, stream, strict=True):
            self.embedded_signatures = signatures

    def context_factory(**kwargs):
        context = object()
        contexts.append(context)
        assert kwargs["allow_fetching"] is False
        assert kwargs["revocation_mode"] == "hard-fail"
        assert kwargs["other_certs"] == []
        assert kwargs["crls"] == []
        assert kwargs["ocsps"] == []
        return context

    seen_contexts = []

    def fake_validate(signature, signer_validation_context):
        seen_contexts.append(signer_validation_context)
        return SimpleNamespace(
            intact=True,
            valid=True,
            trusted=True,
            signing_cert=None,
            coverage=None,
            diff_result=None,
            pretty_print_details=lambda: "Synthetic test status",
        )

    monkeypatch.setattr(validator, "PdfFileReader", FakeReader)
    monkeypatch.setattr(validator, "_load_trust_roots", lambda _path: [object()])
    monkeypatch.setattr(validator, "ValidationContext", context_factory)
    monkeypatch.setattr(validator, "validate_pdf_signature", fake_validate)

    report = validator.validate_pdf_bytes(
        b"%PDF-1.7\\nsynthetic",
        "multi-signed.pdf",
        "/unused/test-bundle.pem",
    )

    assert report.signature_count == 2
    assert len(contexts) == 2
    assert seen_contexts == contexts
    assert contexts[0] is not contexts[1]



def test_signature_without_cca_bundle_is_inspected_but_never_trusted(monkeypatch):
    from app import validator

    class FakeReader:
        def __init__(self, stream, strict=True):
            self.embedded_signatures = [object()]

    def context_factory(**kwargs):
        assert kwargs["trust_roots"] == []
        assert kwargs["allow_fetching"] is False
        return object()

    monkeypatch.setattr(validator, "PdfFileReader", FakeReader)
    monkeypatch.setattr(
        validator, "_load_trust_roots",
        lambda _path: (_ for _ in ()).throw(validator.TrustStoreNotReady("not configured")),
    )
    monkeypatch.setattr(validator, "ValidationContext", context_factory)
    monkeypatch.setattr(
        validator, "validate_pdf_signature",
        lambda *_args, **_kwargs: SimpleNamespace(
            intact=True, valid=True, trusted=True, signing_cert=None,
            coverage=None, diff_result=None,
            pretty_print_details=lambda: "Synthetic preliminary result",
        ),
    )

    report = validator.validate_pdf_bytes(
        b"%PDF-1.7\\nsynthetic",
        "sample.pdf",
        "/missing/cca.pem",
    )
    assert report.signature_count == 1
    assert report.signatures[0].cryptographic_status == "passed"
    assert report.signatures[0].content_integrity_status == "passed"
    assert report.signatures[0].cms_signature_status == "passed"
    assert report.signatures[0].trust_status == "not_configured"
    assert report.signatures[0].final_status == "indeterminate"
    assert "trust bundle is not configured" in " ".join(report.signatures[0].details)



def test_revocation_evidence_loader_ignores_unapproved_file_types(tmp_path):
    from app.validator import _load_revocation_evidence

    (tmp_path / "issuer.crl").write_bytes(b"reviewed-crl-bytes")
    (tmp_path / "response.ocsp").write_bytes(b"reviewed-ocsp-bytes")
    (tmp_path / "notes.txt").write_text("not revocation evidence")
    assert _load_revocation_evidence(str(tmp_path), (".crl", ".der")) == [b"reviewed-crl-bytes"]
    assert _load_revocation_evidence(str(tmp_path), (".ocsp", ".der")) == [b"reviewed-ocsp-bytes"]


def test_revocation_evidence_loader_rejects_oversized_files(tmp_path):
    import pytest
    from app.validator import TrustStoreNotReady, _load_revocation_evidence

    (tmp_path / "oversized.crl").write_bytes(b"x" * (10 * 1024 * 1024 + 1))
    with pytest.raises(TrustStoreNotReady):
        _load_revocation_evidence(str(tmp_path), (".crl", ".der"))


def test_missing_revocation_directories_are_treated_as_unconfigured(tmp_path):
    from app.validator import _load_revocation_evidence

    assert _load_revocation_evidence(str(tmp_path / "missing"), (".crl", ".der")) == []



def test_encrypted_pdf_rejects_failed_password_status_shapes(monkeypatch):
    import pytest
    from app import validator

    failed_statuses = [
        SimpleNamespace(status=SimpleNamespace(name="FAILED")),
        SimpleNamespace(name="FAILED"),
    ]

    for auth_result in failed_statuses:
        class FakeReader:
            encrypted = True
            embedded_signatures = []

            def __init__(self, stream, strict=True):
                pass

            def decrypt(self, password):
                assert password == "test-password"
                return auth_result

        monkeypatch.setattr(validator, "PdfFileReader", FakeReader)
        with pytest.raises(validator.PdfPasswordError, match="password is incorrect"):
            validator.validate_pdf_bytes(
                b"%PDF-1.7\\nsynthetic",
                "encrypted.pdf",
                "/missing/cca.pem",
                password="test-password",
            )


def test_encrypted_pdf_accepts_direct_pyhanko_auth_status(monkeypatch):
    from app import validator

    class FakeReader:
        encrypted = True
        embedded_signatures = []

        def __init__(self, stream, strict=True):
            pass

        def decrypt(self, password):
            assert password == "test-password"
            return SimpleNamespace(name="OWNER")

    monkeypatch.setattr(validator, "PdfFileReader", FakeReader)
    report = validator.validate_pdf_bytes(
        b"%PDF-1.7\\nsynthetic",
        "encrypted.pdf",
        "/missing/cca.pem",
        password="test-password",
    )
    assert report.document_status == "no_signatures"


def test_timestamp_and_algorithm_evidence_are_reported_without_overclaiming(monkeypatch):
    from datetime import datetime, timezone
    from app import validator

    class FakeReader:
        def __init__(self, stream, strict=True):
            self.embedded_signatures = [object()]

    timestamp = SimpleNamespace(
        valid=True,
        intact=True,
        trusted=True,
        timestamp=datetime(2026, 12, 1, 10, 30, tzinfo=timezone.utc),
    )
    fake_status = SimpleNamespace(
        intact=True,
        valid=True,
        trusted=True,
        signing_cert=None,
        coverage=SimpleNamespace(name="ENTIRE_REVISION"),
        diff_result=None,
        signer_reported_dt=datetime(2026, 12, 1, 10, 0, tzinfo=timezone.utc),
        timestamp_validity=timestamp,
        docmdp_ok=True,
        md_algorithm="sha256",
        pkcs7_signature_mechanism="rsassa_pkcs1v15",
        pretty_print_details=lambda: "Synthetic timestamp test",
    )
    monkeypatch.setattr(validator, "PdfFileReader", FakeReader)
    monkeypatch.setattr(validator, "_load_trust_roots", lambda _path: [object()])
    monkeypatch.setattr(validator, "ValidationContext", lambda **_kwargs: object())
    monkeypatch.setattr(validator, "validate_pdf_signature", lambda *_a, **_kw: fake_status)

    report = validator.validate_pdf_bytes(
        b"%PDF-1.7\\nsynthetic",
        "timestamped.pdf",
        "/unused/test-bundle.pem",
    )
    item = report.signatures[0]
    assert item.timestamp_status == "valid"
    assert item.content_integrity_status == "passed"
    assert item.cms_signature_status == "passed"
    assert item.signing_time_source == "trusted_timestamp"
    assert item.timestamp_time == "2026-12-01T10:30:00+00:00"
    assert item.digest_algorithm == "sha256"
    assert item.signature_algorithm == "rsassa_pkcs1v15"
    assert item.docmdp_ok is True
    assert item.final_status == "indeterminate"


def test_batch_endpoint_returns_independent_results_for_each_file():
    response = client.post(
        "/api/validate/batch",
        files=[
            ("files", ("first.pdf", _minimal_unsigned_pdf(), "application/pdf")),
            ("files", ("second.pdf", _minimal_unsigned_pdf(), "application/pdf")),
        ],
    )
    assert response.status_code == 200
    payload = response.json()
    assert payload["requested_count"] == 2
    assert payload["processed_count"] == 2
    assert [item["filename"] for item in payload["results"]] == ["first.pdf", "second.pdf"]
    assert [item["outcome"] for item in payload["results"]] == ["completed", "completed"]
    assert all(item["report"]["document_status"] == "no_signatures" for item in payload["results"])
    assert all(item["report"]["signature_count"] == 0 for item in payload["results"])


def test_batch_endpoint_keeps_bad_file_failure_separate_from_valid_files():
    response = client.post(
        "/api/validate/batch",
        files=[
            ("files", ("notes.txt", b"not a PDF", "text/plain")),
            ("files", ("unsigned.pdf", _minimal_unsigned_pdf(), "application/pdf")),
        ],
    )
    assert response.status_code == 200
    payload = response.json()
    assert payload["requested_count"] == 2
    assert payload["results"][0]["outcome"] == "rejected"
    assert "Only PDF" in payload["results"][0]["error"]
    assert payload["results"][1]["outcome"] == "completed"
    assert payload["results"][1]["report"]["document_status"] == "no_signatures"


def test_batch_endpoint_rejects_more_than_fifty_files():
    response = client.post(
        "/api/validate/batch",
        files=[
            ("files", (f"file-{index}.pdf", _minimal_unsigned_pdf(), "application/pdf"))
            for index in range(51)
        ],
    )
    assert response.status_code == 413
    assert "at most 50" in response.json()["detail"]


def test_batch_endpoint_rejects_total_size_over_limit_before_processing(monkeypatch):
    from app import main
    monkeypatch.setattr(main, "MAX_BATCH_TOTAL_BYTES", 100)
    response = client.post(
        "/api/validate/batch",
        files=[
            ("files", ("first.pdf", _minimal_unsigned_pdf(), "application/pdf")),
            ("files", ("second.pdf", _minimal_unsigned_pdf(), "application/pdf")),
        ],
    )
    assert response.status_code == 413
    assert "total upload limit" in response.json()["detail"]



def test_crl_loader_decodes_pem_to_validated_der(tmp_path, monkeypatch):
    from app import validator

    pem = b"-----BEGIN X509 CRL-----\nQUJDRA==\n-----END X509 CRL-----\n"
    path = tmp_path / "sample.crl"
    path.write_bytes(pem)
    seen = []

    class FakeCrl:
        @staticmethod
        def load(data, strict=True):
            seen.append(data)
            return object()

    monkeypatch.setattr(validator.asn1_crl, "CertificateList", FakeCrl)
    loaded = validator._load_crl_files((str(path),))
    assert loaded == [b"ABCD"]
    assert seen == [b"ABCD"]


def test_crl_loader_skips_missing_configured_files(tmp_path):
    from app.validator import _load_crl_files

    assert _load_crl_files((str(tmp_path / "not-present.crl"),)) == []


def test_intermediate_bundle_is_not_treated_as_a_trust_anchor(tmp_path, monkeypatch):
    from app import validator

    bundle = tmp_path / "intermediates.pem"
    bundle.write_text("certificate placeholder")
    cert = object()
    monkeypatch.setattr(validator, "load_certs_from_pemder", lambda _paths: [cert])
    assert validator._load_intermediate_certs(str(bundle)) == [cert]



def test_crl_health_verification_checks_issuer_signature_and_freshness(tmp_path):
    from datetime import datetime, timedelta, timezone
    from cryptography import x509
    from cryptography.hazmat.primitives import hashes
    from cryptography.hazmat.primitives.asymmetric import rsa
    from cryptography.x509.oid import NameOID
    from app.validator import verify_crl_file

    key = rsa.generate_private_key(public_exponent=65537, key_size=2048)
    name = x509.Name([x509.NameAttribute(NameOID.COMMON_NAME, "Test CRL Issuer")])
    now = datetime.now(timezone.utc)
    issuer = (
        x509.CertificateBuilder()
        .subject_name(name)
        .issuer_name(name)
        .public_key(key.public_key())
        .serial_number(x509.random_serial_number())
        .not_valid_before(now - timedelta(days=1))
        .not_valid_after(now + timedelta(days=30))
        .add_extension(x509.BasicConstraints(ca=True, path_length=None), critical=True)
        .sign(key, hashes.SHA256())
    )
    crl = (
        x509.CertificateRevocationListBuilder()
        .issuer_name(name)
        .last_update(now - timedelta(minutes=5))
        .next_update(now + timedelta(days=2))
        .sign(key, hashes.SHA256())
    )
    path = tmp_path / "issuer.crl"
    path.write_bytes(crl.public_bytes(__import__("cryptography").hazmat.primitives.serialization.Encoding.PEM))

    result = verify_crl_file(str(path), [issuer], now=now)
    assert result["parsed"] is True
    assert result["issuer_matched"] is True
    assert result["signature_valid"] is True
    assert result["currently_valid"] is True

    wrong_key = rsa.generate_private_key(public_exponent=65537, key_size=2048)
    wrong_name = x509.Name([x509.NameAttribute(NameOID.COMMON_NAME, "Wrong Issuer")])
    wrong_issuer = (
        x509.CertificateBuilder()
        .subject_name(wrong_name)
        .issuer_name(wrong_name)
        .public_key(wrong_key.public_key())
        .serial_number(x509.random_serial_number())
        .not_valid_before(now - timedelta(days=1))
        .not_valid_after(now + timedelta(days=30))
        .add_extension(x509.BasicConstraints(ca=True, path_length=None), critical=True)
        .sign(wrong_key, hashes.SHA256())
    )
    wrong_result = verify_crl_file(str(path), [wrong_issuer], now=now)
    assert wrong_result["issuer_matched"] is False
    assert wrong_result["signature_valid"] is False


def test_crl_health_verification_rejects_expired_crl(tmp_path):
    from datetime import datetime, timedelta, timezone
    from cryptography import x509
    from cryptography.hazmat.primitives import hashes, serialization
    from cryptography.hazmat.primitives.asymmetric import rsa
    from cryptography.x509.oid import NameOID
    from app.validator import verify_crl_file

    key = rsa.generate_private_key(public_exponent=65537, key_size=2048)
    name = x509.Name([x509.NameAttribute(NameOID.COMMON_NAME, "Expired CRL Issuer")])
    now = datetime.now(timezone.utc)
    issuer = (
        x509.CertificateBuilder().subject_name(name).issuer_name(name)
        .public_key(key.public_key()).serial_number(x509.random_serial_number())
        .not_valid_before(now - timedelta(days=10)).not_valid_after(now + timedelta(days=10))
        .add_extension(x509.BasicConstraints(ca=True, path_length=None), critical=True)
        .sign(key, hashes.SHA256())
    )
    crl = (
        x509.CertificateRevocationListBuilder().issuer_name(name)
        .last_update(now - timedelta(days=3)).next_update(now - timedelta(days=1))
        .sign(key, hashes.SHA256())
    )
    path = tmp_path / "expired.crl"
    path.write_bytes(crl.public_bytes(serialization.Encoding.PEM))
    result = verify_crl_file(str(path), [issuer], now=now)
    assert result["issuer_matched"] is True
    assert result["signature_valid"] is True
    assert result["currently_valid"] is False
