# InfoJano PDF Signature Validator — Backend

Status: **development scaffold; not production-ready and not connected to the website**. The UI endpoint is intentionally blank and the API remains unavailable until an independently verified CCA bundle is configured.

## Architecture
- Python 3.12 + FastAPI API in a separate container.
- pyHanko 0.38.0 for PDF embedded-signature parsing and preliminary validation.
- Explicit CCA trust bundle. Operating-system/TLS roots are never used as document-signature trust.
- No online certificate fetching in this initial scaffold. This prevents certificate-controlled outbound requests/SSRF while the network policy is being designed.
- Upload limit: 20 MiB. PDF bytes are handled in request memory; no application-level persistence or document-content logging.
- Non-root container user; one Uvicorn worker by default. Production requires container CPU/memory/time limits and reverse-proxy request limits.

## Local development
Python 3.12 is recommended.

```bash
cd backend/pdf-signature-validator
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Health endpoint: `GET http://127.0.0.1:8000/health`

Validation endpoint: `POST /api/validate` with multipart field `file`.

Run tests:

```bash
pytest -q
```

## CCA trust bundle
The API remains unavailable (HTTP 503) until a reviewed CCA trust bundle is mounted at `CCA_TRUST_BUNDLE`. See [trust/README.md](trust/README.md). Do not use the host operating-system trust list as a substitute.

## Important validation limitation
This first scaffold disables network fetching. It does not perform live CRL/OCSP revocation checks and deliberately returns `indeterminate` as the final status even when pyHanko's preliminary status is positive. No green “Signature Valid” verdict is possible yet.

The exact CCA certificate path policy, historical trust policy, timestamp validation, revocation freshness and PDF modification policy still require implementation and test evidence. A library status must not be promoted to a legal or official-government statement.

## Security requirements before public hosting
- Run the parser in a dedicated container with CPU, memory, process and wall-clock limits.
- Apply reverse-proxy body limits, request timeouts and per-IP rate limits.
- Keep the CCA bundle read-only; verify root fingerprints out-of-band.
- Keep CORS restricted to the exact production origin.
- Do not permit arbitrary AIA/CRL/OCSP URLs until an SSRF-safe egress design is implemented.
- Do not store uploaded PDFs or extracted signer identities; ensure infrastructure logs omit request bodies and filenames where feasible.
- Add malware/resource exhaustion and concurrency tests.
- Configure HTTPS, monitoring, patching and incident response before production.

## References
- CCA guidelines: https://cca.gov.in/guidelines.html
- CCA roots: https://www.cca.gov.in/root_certificate.html
- pyHanko validation API: https://docs.pyhanko.eu/en/stable/api-docs/pyhanko.sign.validation.html
- pyHanko validation security guidance: https://docs.pyhanko.eu/en/latest/lib-guide/validation/general-api.html
