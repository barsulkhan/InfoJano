# InfoJano PDF Signature Validator — Backend

Status: **development preview; not production-ready**. The API is deployed on Render Free at `https://infojano-pdf-validator.onrender.com`; health endpoint: `/health`. The CCA India 2022 standard document-signing root is bundled in the container and its DER SHA-256 fingerprint was confirmed for this project. Runtime availability of Render Secret Files, issuer-scope matching and CRL freshness still require live verification. The API deliberately issues preliminary results only and never a final Valid verdict. Render Free instances spin down after inactivity; expect cold starts.

## Architecture
- Python 3.12 + FastAPI API in a separate container.
- pyHanko 0.38.0 for PDF embedded-signature parsing and preliminary validation.
- Explicit CCA trust bundle. Operating-system/TLS roots are never used as document-signature trust.
- No online certificate fetching in this initial scaffold. This prevents certificate-controlled outbound requests/SSRF while the network policy is being designed.
- Upload limit: 20 MiB. The route reads a bounded byte buffer and does not deliberately save PDFs to an application data directory. Important: Starlette/FastAPI `UploadFile` uses a spooled temporary file and may spill to the OS temp directory. Strict ephemeral-only production processing therefore requires a dedicated size-limited tmpfs for `/tmp` (or a reviewed streaming implementation), cleanup verification, and proxy/container body-retention controls. Do not claim memory-only processing until this is tested.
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

## CCA trust and revocation evidence
The API accepts a reviewed CCA trust bundle at `CCA_TRUST_BUNDLE`, DER CRLs in `CCA_CRL_BUNDLE_DIR` (files ending in `.crl` or `.der`), and DER OCSP responses in `CCA_OCSP_BUNDLE_DIR` (files ending in `.ocsp` or `.der`). Defaults are `/app/trust/cca-trust-bundle.pem`, `/app/trust/crls`, and `/app/trust/ocsp`.

The validator supplies the local CRL/OCSP evidence to pyHanko with `revocation_mode="hard-fail"` and `allow_fetching=False`. It never follows AIA, CRL or OCSP URLs extracted from an uploaded PDF. Missing, stale, unrelated or otherwise insufficient evidence must fail validation rather than being treated as good. Keep the directories read-only and update evidence through a controlled, reviewed process. Do not assume a bundle is correct merely because it parses.

**Important:** this wiring does not download, refresh, authenticate or schedule CCA/CA revocation material. The standard CCA India 2022 root is bundled at `trust/cca-trust-bundle.pem`; its DER SHA-256 fingerprint is `9A3FD3176798E842DDCB12C262F11CFACCA70A8B84C6EA6FDA30842A95A94CD8`. The separate CCA India 2022 SPL root is excluded from this generic nCode document-signing trust path. Intermediate certificates and CRLs must still be checked against official CCA/issuing-CA sources, issuer scope and freshness, and tested against real certificates. Until the full policy and fixture corpus are approved, the API must not issue a final Valid verdict. See [trust/README.md](trust/README.md). Do not use the host operating-system trust list as a substitute.

## Hardened runtime example
A non-production Docker Compose example is provided at `deploy/compose.hardened.example.yaml`. It demonstrates a read-only container filesystem, dedicated size-limited `/tmp` tmpfs for Starlette's multipart spool, non-root execution, dropped Linux capabilities, no-new-privileges, process/memory/CPU limits and loopback-only API binding. It is a starting point only: verify the runtime UID, host tmpfs behaviour, reverse-proxy request buffering/body limits, TLS, rate limits, network egress and monitoring on the selected host. The example is not a deployment approval or a complete production security review.

## Validation report fields and manual QA matrix

The report exposes, per embedded signature: signer identity, signer-reported signing time, trusted timestamp status/time (when available), digest and signature algorithms, byte-range coverage, incremental modification analysis, DocMDP compliance, certificate trust, revocation state and final status. A signer-reported date is never described as a trusted timestamp. A timestamp is only reported valid when pyHanko reports its cryptographic validity, integrity and trust as true. Missing or indeterminate evidence is not promoted to a pass.

Before release, exercise this matrix with real PDFs from independently controlled test certificates (never fabricated trust roots):

| Fixture | Expected behaviour |
|---|---|
| Unsigned PDF | No embedded signatures; no Valid verdict |
| Valid signed PDF, trusted test chain, current revocation evidence | Per-signature result follows the explicit test policy |
| Altered signed bytes | Integrity failure |
| Expired or untrusted signer chain | Trust failure or indeterminate under policy |
| Revoked signer certificate | Revoked / failed |
| Missing, stale or wrong-issuer revocation evidence | Unknown / indeterminate, never good |
| Valid trusted timestamp | Timestamp validity and time shown separately from signer-reported time |
| Invalid/untrusted timestamp | Timestamp failure or indeterminate; never silently accepted |
| Multiple signatures | Each signature evaluated independently |
| Later permitted PDF revision | Coverage and modification policy explained; not automatically called tampering |
| Later disallowed/suspicious revision | Warning or failure according to validation policy |
| Encrypted PDF | Correct password accepted; absent/wrong password rejected safely |
| Malformed, oversized and non-PDF upload | Rejected with safe, non-sensitive error |

Automated CI covers synthetic/mocked validation paths and upload handling. It is not a substitute for this real signed-PDF fixture corpus or independent security review.

## Important validation limitation
This first scaffold disables network fetching. It does not perform live CRL/OCSP revocation checks and deliberately returns `indeterminate` as the final status even when pyHanko's preliminary status is positive. No green “Signature Valid” verdict is possible yet.

The exact CCA certificate path policy, historical trust policy, timestamp validation, revocation freshness and PDF modification policy still require implementation and test evidence. A library status must not be promoted to a legal or official-government statement.

## Security requirements before public hosting
- Run the parser in a dedicated container with CPU, memory, process and wall-clock limits.
- Apply reverse-proxy body limits, request timeouts and per-IP rate limits.
- Keep the CCA bundle read-only; verify root fingerprints out-of-band.
- Keep CORS restricted to the exact production origin.
- Do not permit arbitrary AIA/CRL/OCSP URLs until an SSRF-safe egress design is implemented.
- Mount a dedicated size-limited tmpfs for the multipart spool/temp directory; verify cleanup after success, parser error, timeout and process termination. Ensure proxy/container request-body buffering is not persistent.
- Do not store uploaded PDFs or extracted signer identities; ensure infrastructure logs omit request bodies and filenames where feasible.
- Add malware/resource exhaustion and concurrency tests.
- Configure HTTPS, monitoring, patching and incident response before production.

## References
- CCA guidelines: https://cca.gov.in/guidelines.html
- CCA roots: https://www.cca.gov.in/root_certificate.html
- pyHanko validation API: https://docs.pyhanko.eu/en/stable/api-docs/pyhanko.sign.validation.html
- pyHanko validation security guidance: https://docs.pyhanko.eu/en/latest/lib-guide/validation/general-api.html


## Batch API (development preview)

A sequential batch endpoint is available at `POST /api/validate/batch` using repeated multipart `files` fields. Optional repeated `passwords` fields are matched to files by their submitted order. It accepts up to 50 PDFs, enforces the configured per-file limit (20 MiB maximum) and a 100 MiB aggregate batch limit, and returns an independent outcome/report for each file. One malformed or unsupported file does not hide the results for the other files.

Example:

```bash
curl -X POST http://127.0.0.1:8000/api/validate/batch \
  -F "files=@first.pdf;type=application/pdf" \
  -F "files=@second.pdf;type=application/pdf"
```

This endpoint does not change the trust policy: every signed PDF remains preliminary/indeterminate until approved CCA document-signing trust anchors, authenticated per-issuer revocation evidence, timestamp/historical validation policy and real signed-PDF tests are complete. The InfoJano `pdf-signature-validator.html` and `pdf-signature-validator.js` frontend currently expose multi-file selection and call this batch endpoint when more than one PDF is selected; verify the deployed frontend and backend versions together before enabling public use. Apply a reverse-proxy/container request-body limit as well; multipart uploads may be spooled to temporary storage before the endpoint executes.


## Cryptographic diagnostics update (16 December 2026)

The API now reports two distinct cryptographic layers for each signature:

- `content_integrity_status`: whether the PDF signed-content digest matches the signed digest (pyHanko `status.intact`).
- `cms_signature_status`: whether the CMS signature value verifies cryptographically (pyHanko `status.valid`).
- `cryptographic_status` remains the conservative combined result: failed if either layer fails, passed only if both pass, otherwise indeterminate.

This separation is intended to make cross-validator discrepancies diagnosable. A local UIDAI e-Aadhaar sample was checked with Poppler `pdfsig` using its supplied password: Poppler reported “Signature is Valid” and “Certificate issuer isn't Trusted”. This is an independent diagnostic observation, not proof that pyHanko's result is wrong and not an approved trust decision. The sample contains personal information and is deliberately not committed to the repository. Before changing validation behaviour, reproduce the discrepancy in a controlled test fixture and inspect both the PDF ByteRange digest and CMS signature verification independently.


## Render Secret Files integration (development only)

The Render preview is configured to read the following user-supplied files under `/etc/secrets` (actual mount presence must be confirmed from the live `/health` response):
- `cca-intermediates.pem` — issuer/intermediate certificates only; never a trust anchor.
- `cca-india-2022.crl`, `ncode-ca-2022.crl`, `ncode-dsc-subca-2022.crl`, `ncode-esign-subca-2024.crl` — supplemental CRL evidence.

The application reads these paths by default. PEM-encoded X.509 CRLs are parsed and converted to DER before being passed to pyhanko-certvalidator. The intermediate bundle is passed as `other_certs`, not `trust_roots`. The confirmed standard CCA root is bundled inside the Docker image at `/app/trust/cca-trust-bundle.pem`; it is not expected as a Render Secret File. The separate SPL root is excluded. A successful local CI/Docker build does not prove that Render has mounted the intermediate and CRL files or that their issuer scope and freshness are correct. Keep this Render service as a development preview; do not connect the public frontend or submit sensitive citizen PDFs.
