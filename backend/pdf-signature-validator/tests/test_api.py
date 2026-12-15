from types import SimpleNamespace

from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health_reports_setup_required_when_trust_bundle_missing(monkeypatch):
    from app import main
    monkeypatch.setattr(main, "settings", SimpleNamespace(
        cca_trust_bundle="/definitely/missing/cca.pem",
        allowed_origins=("http://localhost:8000",),
        max_upload_bytes=20 * 1024 * 1024,
    ))
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "setup_required"
    assert response.json()["validation_enabled"] is False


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


def test_missing_trust_store_never_issues_valid_verdict(monkeypatch):
    from app import main
    monkeypatch.setattr(main, "settings", SimpleNamespace(
        cca_trust_bundle="/definitely/missing/cca.pem",
        allowed_origins=("http://localhost:8000",),
        max_upload_bytes=20 * 1024 * 1024,
    ))
    response = client.post(
        "/api/validate",
        files={"file": ("unsigned.pdf", b"%PDF-1.7\n%%EOF", "application/pdf")},
    )
    assert response.status_code in {422, 503}
    if response.status_code == 503:
        assert "not configured" in response.json()["detail"].lower()



def test_health_includes_security_headers():
    response = client.get("/health")
    assert response.headers["x-content-type-options"] == "nosniff"
    assert response.headers["cache-control"] == "no-store"
    assert response.headers["x-frame-options"] == "DENY"


def test_rejects_upload_over_configured_limit(monkeypatch):
    from app import main
    monkeypatch.setattr(main, "settings", SimpleNamespace(
        cca_trust_bundle="/definitely/missing/cca.pem",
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
        b"<< /Length 43 >>\\nstream\\nBT /F1 12 Tf 72 720 Td (Test PDF) Tj ET\\nendstream",
        b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    ]
    output = bytearray(b"%PDF-1.4\\n")
    offsets = [0]
    for number, body in enumerate(objects, start=1):
        offsets.append(len(output))
        output.extend(f"{number} 0 obj\\n".encode())
        output.extend(body)
        output.extend(b"\\nendobj\\n")
    xref_offset = len(output)
    output.extend(f"xref\\n0 {len(objects) + 1}\\n".encode())
    output.extend(b"0000000000 65535 f \\n")
    for offset in offsets[1:]:
        output.extend(f"{offset:010d} 00000 n \\n".encode())
    output.extend(
        f"trailer\\n<< /Size {len(objects) + 1} /Root 1 0 R >>\\nstartxref\\n{xref_offset}\\n%%EOF\\n".encode()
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
