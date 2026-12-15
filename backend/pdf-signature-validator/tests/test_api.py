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
