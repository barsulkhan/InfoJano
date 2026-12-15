from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health_reports_setup_required_when_trust_bundle_missing(monkeypatch):
    from app import main
    monkeypatch.setattr(main.settings, "cca_trust_bundle", "/definitely/missing/cca.pem")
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


def test_missing_trust_store_never_returns_valid(monkeypatch):
    from app import main
    monkeypatch.setattr(main.settings, "cca_trust_bundle", "/definitely/missing/cca.pem")
    response = client.post(
        "/api/validate",
        files={"file": ("empty-signature.pdf", b"%PDF-1.7\n%%EOF", "application/pdf")},
    )
    assert response.status_code in {422, 503}
    assert "valid" not in response.text.lower() or response.status_code == 503
