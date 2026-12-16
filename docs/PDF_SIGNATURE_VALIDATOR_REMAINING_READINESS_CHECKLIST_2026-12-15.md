# PDF Signature Validator — Remaining Readiness Checklist

Status date: 16 December 2026  
Scope: implementation, external evidence, security and release readiness.  
Production status: **NOT READY**. The validator remains a development preview and must not issue a final Valid verdict.

## 1. Completed and verified

- [x] PR #427 development scaffold merged/closed as recorded in repository history: isolated FastAPI + pyHanko backend, noindex frontend preview, bounded upload, non-root container example, preliminary-only inspection and fail-closed policy.
- [x] PR #428 merged: simplified upload → Scan & Verify → result flow; frontend green state requires all signatures to have final valid status, passed integrity, trusted certificate and good revocation result; verified-PDF download is guarded by a backend payload.
- [x] PR #429 merged: CCA root certificate research and fingerprint verification requirements documented. No roots were activated.
- [x] PR #430 merged: PDF Validator information cards/FAQ styling and mobile overflow/layout hardening.
- [x] Latest checked UI commit: 8b27672a967be40ecb77a5c03b44bb2b505e66b7.
- [x] Latest checked CI for that commit: Tool Regression Browser Tests passed (run 49795219060; JavaScript syntax, Chromium desktop/mobile browser tests, Lighthouse mobile and desktop steps completed); PDF Validator API Tests passed (run 49795219141); Global Footer QA passed (run 49795219063); APK build and package-count verification passed (run 49795219121; release publishing skipped).
- [x] Backend API exposes /health and POST /api/validate; API tests cover malformed/unsigned PDFs, upload limits, security headers, encrypted-password status shapes, isolated validation contexts, no-trust preliminary behavior, timestamp reporting and revocation-evidence file handling.
- [x] Backend uses pyHanko 0.38.0, disables arbitrary certificate fetching, uses a separate ValidationContext per signature, and never infers revocation GOOD merely from the presence of a CRL/OCSP file.
- [x] Backend README accurately documents that Starlette UploadFile may spool to OS temporary storage; it does not claim memory-only processing.
- [x] Current frontend explicitly says the secure verification service is not connected. API_BASE_URL is blank; file selection does not upload the PDF or produce a result.

## 2. CCA contact attempt — corrected status on 16 December

- [x] An email requesting out-of-band SHA-256/SHA-1 thumbprints for CCA India 2022 and CCA India 2022 SPL, plus authoritative root/CRL locations, was sent to verifyroot@cca.gov.in on 15 December 2026.
- [x] Gmail delivery-status notification was checked on 16 December: the email **BOUNCED** with SMTP 550 5.1.1, “User does not exist”. There is no CCA response. Do not describe this request as delivered or awaiting a reply.
- [x] Current CCA Root Certificate and Root CA FAQ pages were rechecked. They still publish verifyroot@cca.gov.in for out-of-band thumbprints and latest CRLs.
- [x] CCA's official Contact Us page publishes info@cca.gov.in as its general contact address: https://www.cca.gov.in/contactus.html.
- [ ] User/owner to approve a new request to info@cca.gov.in explaining the published verification mailbox bounced and asking CCA to confirm the correct operational mailbox or provide the official thumbprints through an alternative official channel.
- [ ] Do not send another external email automatically; obtain owner approval before sending.
- [ ] After receiving an authoritative response, download the matching certificates directly from the official CCA website and independently calculate SHA-256/SHA-1; compare exact DER certificate bytes and record evidence/provenance.

## 3. Current implementation audit — what is still deliberately disabled

### Trust and certificate chain
- [ ] No independently CCA-confirmed root fingerprint has been received.
- [ ] No approved CCA trust bundle is provisioned. Third-party fingerprint values in the research note are comparison leads only and must never be activated as trust anchors.
- [ ] Implement explicit reviewed root/intermediate scope, chain-building policy, certificate constraints/key usage/policy OIDs and path validation after authoritative evidence is available.
- [ ] Define supported licensed CA chains and certificate-policy coverage; do not claim all Indian DSC providers are supported until tested.

### Revocation
- [ ] Local CRL/OCSP directories are only file loaders. The code supplies local bytes to pyHanko with hard-fail validation but does not fetch, refresh, authenticate, schedule or independently establish per-signer GOOD status.
- [ ] API currently reports revocation_status=unknown for every signature. This is intentional and safe.
- [ ] Implement and test CRL signature, issuer/scope, AKI, thisUpdate/nextUpdate freshness, serial revocation and delta/base CRL handling as applicable.
- [ ] If OCSP is used, validate CertID matching, responder authorization/chain, response signature, producedAt/thisUpdate/nextUpdate, nonce policy and revoked/unknown responses.
- [ ] Obtain authoritative evidence for each supported issuing CA. A root CRL alone does not establish revocation status for every end-entity DSC.
- [ ] Keep network fetching disabled until a separately reviewed allowlist-based fetcher has SSRF protections, redirect restrictions, DNS/IP checks, timeouts, response-size limits, caching and audit logs.

### Timestamp, historical and PDF modification policy
- [ ] Existing code reports signer-reported time separately from a trusted timestamp and keeps final status indeterminate. Validate timestamp signer chain, timestamp policy, TSA revocation and historical trust at signing time.
- [ ] Define historical validation and expired-at-present-but-valid-at-signing rules using trusted timestamp/LTV evidence; signer-reported local time is not trusted time.
- [ ] Define supported PDF signature profiles and policy for ByteRange coverage, incremental updates, DocMDP/FieldMDP, permitted changes, later signatures and suspicious modifications.
- [ ] Review CCA-IOG, Digital Signature (End Entity) Rules 2015, India PKI Certificate Policy, RCAI CPS and relevant issuing-CA CPS before implementing the final policy.

### Real-world test corpus and independent review
- [ ] No approved representative real signed-PDF corpus is present in the repository. Synthetic/mocked fixtures are not sufficient for release.
- [ ] Obtain non-sensitive, lawfully supplied samples covering supported CA chains, PAdES/CMS profiles, multiple signatures, trusted/untrusted/expired/revoked certificates, stale/missing/wrong-issuer CRLs, OCSP good/revoked/unknown, trusted/untrusted timestamps, incremental revisions, encrypted PDFs, malformed PDFs and large/resource-intensive inputs.
- [ ] Verify expected outcomes independently with trusted reference tooling and retain test evidence without uploading private Aadhaar/eAadhaar or confidential PDFs to GitHub/CI.
- [ ] Complete independent security and PKI policy review before any final-valid verdict is enabled.

## 4. Backend security and deployment gates

- [ ] Select/provision an approved production API host and obtain deployment authority/secrets. No validator API deployment is currently configured.
- [ ] Configure HTTPS, exact CORS allowlist for https://infojano.com, authentication/abuse controls as appropriate, rate limits, proxy and application body limits, timeouts and concurrency limits.
- [ ] Enforce container CPU/memory/process/wall-clock limits, read-only filesystem, non-root runtime, restricted egress and dedicated size-limited tmpfs for multipart spool.
- [ ] Test temporary-file cleanup on success, invalid password, parser exception, timeout, cancellation and process termination. Ensure proxy/container request buffering is not persistent.
- [ ] Review parser/decompression/resource-exhaustion protections, dependency vulnerabilities, logging/retention, monitoring and incident response.
- [ ] Provision reviewed trust bundle and revocation cache outside Git, mounted read-only. Never store private keys.
- [ ] Run security, load/concurrency, backup/restore and production smoke tests.

## 5. Frontend and integration gates

- [x] UI has a clear upload → Scan & Verify → result flow and responsive information cards.
- [x] Frontend is fail-closed: no green Verified result unless every required backend condition is satisfied.
- [x] Verified-PDF download is hidden unless a backend verified PDF payload is present.
- [ ] API_BASE_URL is intentionally blank. Connect only after the API is deployed, HTTPS/CORS/security settings are reviewed and API health confirms the expected preliminary/final policy state.
- [ ] Add end-to-end browser tests against the deployed API using non-sensitive test fixtures; verify no file upload occurs in the disconnected preview.
- [ ] Verify user-visible explanations for unsigned, invalid, indeterminate, revoked, untrusted, expired, timestamp, multiple-signature, password and service-unavailable outcomes.
- [ ] Confirm privacy notice and actual retention/data-flow behaviour before public launch.

## 6. Runtime safeguards that must remain

- API health status must remain preliminary_only until all release gates are signed off.
- final_valid_verdict_enabled must remain false.
- Certificate trust not configured and revocation not checked/unknown must never be represented as trusted or good.
- Frontend API_BASE_URL remains blank until secure API deployment and verification.
- Never upload the user's Aadhaar/eAadhaar PDF or password to GitHub, CI artifacts, fixtures, issue comments or external test services.
- Keep the preview noindex,nofollow. Do not remove this protection or add it to public search/indexing until owner approval and production launch review.
- Do not describe the current tool as definitive Indian DSC validity verification or as an official CCA service.

## 7. Release decision

**NOT READY FOR PUBLIC VERIFICATION.** The current implementation is a useful development scaffold and preliminary signature-inspection tool only. It is not yet connected to the website, has no approved trust anchors, does not produce explicit GOOD revocation results, lacks a real signed-PDF corpus and has no production API host. A preliminary/indeterminate result is the only safe current outcome.

Next action: owner approval to contact CCA at the official general address info@cca.gov.in because the published verifyroot mailbox bounced. In parallel, continue local engineering/test preparation without activating trust or enabling final Valid status.


## 8. Reference-site and independent implementation research — 16 December 2026

### SignValid reference workflow (observed, not copied)
Reference: https://www.signvalid.in/

The public validator describes this user flow:
1. Select/drop one or multiple PDFs; password-protected PDFs are accepted.
2. Validate each embedded signature cryptographically, including integrity, CCA issuer chain, post-signing changes and revocation.
3. Show a per-signature report with signer, signing-time evidence, chain, document coverage and revocation limitations.
4. Produce a flattened, image-based display copy only when the mandatory checks pass; the site explicitly says this copy is not digitally signed and the original remains the signed record.
5. Batch mode queues files and offers per-file results plus CSV/JSON and ZIP output.

SignValid's Terms of Service expressly prohibit using its service/checks or verified-copy process as part of another website/app/service without written permission, and prohibit copying its pages/guides/design. InfoJano must therefore implement its own independent validation engine and original UI/report implementation. Do not call SignValid as an API, automate uploads to it, scrape private results, or copy its source/design. A similar high-level user journey is a product requirement, not permission to reuse its implementation.

Reference pages:
- https://www.signvalid.in/
- https://www.signvalid.in/terms
- https://www.signvalid.in/whats-new

### CCA-IOG 4.1 requirements confirmed
Official guideline: https://www.cca.gov.in/sites/files/pdf/guidelines/CCA-IOG.pdf (version 4.1, dated 16 June 2026; Annexure IV, Application Developer Guidelines).

Annexure IV requires, at minimum:
- Establish the RCAI trust anchor securely after verifying the certificate thumbprint.
- Define acceptable Certificate Policy OIDs.
- Build the complete prospective certificate path from signer to trust anchor.
- For every certificate in the path, verify issuer signature, validity period and revocation; authenticate CRL signatures or OCSP response and responder certificate signatures.
- Verify issuer/subject linkage, policy intersection, CA basic constraints/path-length and appropriate key usage/EKU.

The CCA root page lists CCA India 2022 and CCA India 2022 SPL as current roots, but a current root listing alone is not sufficient to accept both for document signing. Microsoft CCADB's public certificate report lists the CCA India 2022 root with Document Signing EKU, while the CCA India 2022 SPL root is listed for Server Authentication and Client Authentication only. Therefore, do not automatically add the SPL root to the general PDF-document-signing trust set. Its purpose must be assessed against the certificate policy/EKU of the actual signer chain and CCA policy. This is a trust-scope finding, not a CCA out-of-band confirmation.

Fingerprint comparison leads (not yet activated):
- CCA India 2022 SHA-256: 9A3FD3176798E842DDCB12C262F11CFACCA70A8B84C6EA6FDA30842A95A94CD8.
- CCA India 2022 SPL SHA-256: B724689B79B2EF9421EF8F5CC733EB093851B170EE715177005A09F226D8C91A.
These values appear in independent public certificate references and an open-source repository's embedded DER constants. They are still not the required CCA out-of-band confirmation and have not been recomputed from the official CCA downloads in this environment. Do not activate either fingerprint on that basis alone.

Sources:
- CCA roots: https://www.cca.gov.in/root_certificate.html
- CCA-IOG 4.1: https://www.cca.gov.in/sites/files/pdf/guidelines/CCA-IOG.pdf
- Microsoft CCADB certificate report: https://ccadb.my.salesforce-sites.com/microsoft/includedcacertificatereportformsft
- Independent implementation reference: https://github.com/xlurself/erp_dsc_signer/blob/main/doc/spec/002-india-ca-verification.md
- Independent embedded root reference: https://github.com/xlurself/erp_dsc_signer/blob/main/erp_dsc_signer/utils/pinned_roots.py

### GitHub implementation reference review
Reviewed `xlurself/erp_dsc_signer` specification 002. It is a detailed engineering reference for CCA certificate path construction, pinned trust anchors, AIA issuer retrieval, OCSP/CRL verification, SSRF protections, strict timeouts/size limits and adversarial tests. Its real-world example is specifically a SignX Class 3 chain and its residual limitations are explicitly documented. It is not a drop-in PDF validator and must not be copied wholesale: the CA host allowlist, chain assumptions, certificate profiles, OCSP behaviour and trust-root scope are specific to that project and its tested SignX certificates.

A second public project, `danted4/offline-pdf-signature-verifier`, is a local pyHanko-based Indian PDF verifier reference, but its documented revocation scope is limited to evidence embedded in the PDF; it is not a substitute for the live, issuer-matched CRL/OCSP checks required for InfoJano's intended service.

### Engineering direction for InfoJano
- Keep pyHanko as the PDF/CMS/PAdES signature-validation engine unless a documented test proves a gap.
- Add a separately reviewed CCA trust-policy layer: permitted document-signing roots, policy OIDs, chain profile and historical validation rules. Do not trust a root solely because its name says CCA or because a third-party repo pins it.
- Add a separate issuer-evidence layer for each non-root certificate. CRL/OCSP results must be cryptographically authenticated, match the exact issuer and serial/CertID, and meet freshness rules. CCA's RCAI CRL/OCSP services only cover the CA certificates issued by RCAI; end-entity DSCs require the relevant licensed CA's evidence.
- Build batch processing as a queue of independent per-file validations with per-file/per-signature outcomes. A batch must not turn one successful file into an overall success if another file fails or remains indeterminate.
- Only consider a downloadable display copy after a separately reviewed implementation proves every mandatory check; clearly label it as a non-signed convenience copy and preserve the original. Do not add a green tick or a downloadable verified copy while final status is disabled.
- Add a supported-document directory only as test evidence grows: distinguish “verified with real samples”, “same chain/profile but real sample pending”, “no embedded signature/QR-only”, and “outside CCA trust hierarchy”. Never infer document authenticity from printed text or issuer name alone.

### New status after research
- [x] Exact reference site recovered: SignValid (signvalid.in).
- [x] Public workflow and terms reviewed; no use of SignValid's validation service or proprietary copy implementation.
- [x] CCA-IOG 4.1 Annexure IV minimum trust/path/revocation requirements extracted.
- [x] Independent GitHub engineering reference reviewed; its SignX-specific assumptions and residual limitations recorded.
- [x] CCA India 2022 vs 2022 SPL purpose distinction flagged for trust-scope review.
- [ ] Official CCA out-of-band thumbprint confirmation and direct official root-file download/hash verification remain pending.
- [ ] InfoJano implementation, batch UI, production API deployment, real-PDF corpus and final release gates remain incomplete.


## 9. InfoJano batch workflow implementation follow-on — 16 December 2026

A separate application-code PR was opened so this documentation-only audit remains isolated:
- PR #432 — https://github.com/barsulkhan/InfoJano/pull/432
- Branch: `feat/pdf-validator-batch-api-2026-12-16`
- Adds `POST /api/validate/batch`, sequential per-file validation outcomes, up to 50 files, 20 MiB per file (existing cap), 100 MiB combined cap, optional per-file passwords, and independent error reporting.
- Adds a multi-file browser queue with drag/drop, clipboard paste, per-file password fields, per-file result cards, and client-side CSV/JSON report export.
- Keeps API_BASE_URL blank and preview no-upload behaviour intact. This is not a live backend connection.
- Does not add a SignValid-style flattened verified display copy; no final Valid verdict or trust anchor is enabled.
- No homepage/header/hero/navigation/site-wide CSS or unrelated tool files are changed.

QA on PR #432 at the time of this note:
- [x] PDF Signature Validator API workflow run 49799949727 completed successfully: dependency install, Python compile, pytest, frontend JavaScript syntax check and isolated Docker build all passed.
- [x] Global footer QA run 49799949776 passed.
- [x] Tool Regression Browser Tests run 49799949723 passed its JavaScript syntax step; Chromium desktop/mobile Playwright tests and Lighthouse steps were still in progress when checked.
- [ ] Complete browser regression and Lighthouse workflow; review any failures before merge.
- [ ] APK build workflow run 49799949806 was still in progress; verify its completion, but do not publish APK releases as part of this validator task.

This batch feature is an implementation step, not production readiness. The CCA trust/revocation, real-PDF corpus, independent security review, secure API hosting and deployment gates in sections 3–7 remain in force.
