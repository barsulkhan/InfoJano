# PDF Digital Signature Validator — Work Tracker

Last updated: 2026-12-15
Tool page: `pdf-signature-validator.html` (development preview; noindex; not connected or deployed)
Overall status: **Development scaffold hardened — per-signature context isolation, upload cleanup and a hardened runtime example added; validation remains preliminary and release-blocked**

## User-approved scope and constraints
- Build an InfoJano tool for validating embedded PDF digital signatures, with India CCA trust hierarchy as the first market.
- Architecture selected: separate secure API server; temporary processing only; no permanent PDF storage.
- Keep original signed PDF unchanged. Any optional visual/flattened display copy is a separate convenience artifact and must never be described as the original signed record.
- No changes to homepage header, hero, navigation, calculators, ID-card/Aadhaar/Voter/Ration workflows, global CSS/JS, DNS, Cloudflare, or production deployment as part of this planning task.
- User subsequently instructed “Redy koro”; development scaffold and isolated preview are being prepared on this branch only. No production hosting, trust bundle, sitemap, service-worker, homepage card, or deployment changes are authorised or made.

## Feature cards

### Completed
- [x] [CARD-001] Repository rules and architecture inspection — read `PROJECT_RULES.md`, `README.md`, `docs/PROJECT_HANDOFF.md`, `docs/APPROVED_SITE_BASELINE.md`, `project-notes/TOOL-WORK-TRACKING-STANDARD.md`, `project-notes/TOOL-RESEARCH-STANDARD.md`, existing backend scaffolds and tool index. No application code changed.
- [x] [CARD-002] Initial architecture — separate Python API/container, pyHanko candidate engine, explicit CCA trust configuration, ephemeral file handling, structured per-signature report.
- [x] [CARD-003] Market and competitor desk research — India-first; reviewed SignValid, PDFCraft, pdfsignature.in, kitkeeps, ToolNinja and Adobe Reader workflow. Quantitative keyword metrics unavailable/not yet measured.
- [x] [CARD-004] CCA source review — current CCA IOG v4.1 (16 June 2026) identified; active roots and historic root listings, certificate-chain FAQ, CRL/OCSP service information recorded.
- [x] [CARD-005] Research decision — **conditional GO** for a tightly scoped India CCA validator, subject to representative real-PDF test corpus, trust-store verification, security review and hosting/cost approval.

### In progress
- [x] [CARD-009] Implement backend API scaffold — FastAPI upload endpoint, pyHanko preliminary signature parsing/validation, explicit CCA bundle requirement, no remote fetching, per-signature isolated validation contexts, upload cleanup and no final Valid verdict. Runtime CI currently being rechecked; real signed-PDF validation remains open.
- [ ] [CARD-010] Build frontend page and integration — isolated noindex preview created; API URL intentionally blank; not connected to a live endpoint.
- [x] [CARD-006] Obtain and inspect the complete 122-page CCA Interoperability Guidelines v4.1 PDF and map the initial applicable requirements to tests. Reviewed document control, India PKI hierarchy/sub-CA model, certificate fields/extensions, CRL distribution points, OCSP responder profile, CRL profile and Annexure IV application-developer guidance. A detailed implementation clause matrix remains a development gate.

### Backlog
- [ ] [CARD-007] Confirm hosting provider, region, budget, resource limits, retention controls and operational owner.
- [ ] [CARD-008] Build and verify a representative, lawfully obtained test corpus covering current and historic CCA roots, valid/invalid/tampered/multi-signature/password-protected PDFs, timestamps, revocation and inconclusive network states.
- [ ] [CARD-013] Implement CCA-specific validation policy, signing-time/timestamp assessment, and SSRF-safe CRL/OCSP checks.
- [ ] [CARD-011] Security, functional, mobile/desktop, accessibility and load QA.
- [ ] [CARD-012] Release review and deployment approval.

## Proposed architecture
- Static frontend: new isolated `pdf-signature-validator.html` and `pdf-signature-validator.js`; do not modify shared header/hero/navigation.
- API: separate container-hosted Python + FastAPI service, not a GitHub Pages-only implementation and not a Cloudflare Worker doing the cryptographic processing.
- Engine candidate: pyHanko with explicit validation contexts and explicitly configured trust roots; exact version and dependency lock to be selected during implementation.
- Trust: pinned CCA RCAI root and licensed-CA certificates obtained from official CCA repositories; verify root fingerprints out-of-band; maintain versioned trust-store provenance and update process.
- Revocation: CRL/OCSP with bounded timeouts, freshness checks and fail-closed/indeterminate semantics. Never call arbitrary user-controlled URLs; constrain certificate-discovered network retrieval against SSRF.
- File lifecycle: stream to isolated temporary memory/ephemeral storage, strict limits, delete after response/timeout; no permanent PDF, extracted personal data or signature-result storage.
- Result: per-signature structured report distinguishing cryptographic integrity, coverage, certificate path, signing-time evidence, revocation, timestamp and post-signing changes.
- Initial output: JSON/report and original PDF download; flattened verified display copy is deferred until its legal/UX implications and rendering fidelity are separately approved.

## QA and release checklist
- [ ] CCA IOG v4.1 clause mapping reviewed
- [ ] Trust anchors/fingerprints independently verified
- [ ] Valid and invalid signature corpus
- [ ] Modified bytes and post-signing incremental revisions
- [ ] Multiple signatures and certification/DocMDP cases
- [ ] Expired signer certificate with trustworthy historical signing-time evidence
- [ ] CRL good/revoked/stale/unavailable and OCSP good/revoked/unknown/timeout
- [ ] Timestamp valid/invalid/missing/untrusted
- [ ] Password-protected PDF and malformed/oversized PDFs
- [ ] SSRF, decompression/resource exhaustion, malware and parser isolation tests
- [ ] No permanent file retention/log leakage verified
- [ ] API rate limits, CORS, authentication/abuse controls verified
- [ ] Mobile/desktop and accessibility browser QA
- [ ] Hosting cost, region, backups/logging policy and incident response approved
- [ ] Production release explicitly approved

## Detailed work log

### 2026-12-15 — Initial development scaffold
- Requested: user said “Redy koro” after reviewing the implementation plan.
- Inspected: current branch tracker, project rules, tool work-tracking standard, existing PDF page conventions and existing backend pattern.
- Changed: created isolated FastAPI/pyHanko backend scaffold, API schemas, temporary upload route, health route, Dockerfile, requirements, CCA trust-store provenance/verification instructions, pytest tests, GitHub Actions test workflow, noindex frontend preview and frontend JS. Added API security response headers and upload-limit/security-header tests.
- Safety: CCA trust bundle is intentionally absent; API returns setup-required/503 without it. Remote certificate/revocation fetching is disabled. Final verdict is hard-coded to indeterminate. No live API URL is configured.
- Tests and results: GitHub Actions run #49550240848 passed Python compileall, pytest (7 passed, 2 dependency deprecation warnings, including a valid unsigned-PDF parser fixture), `node --check pdf-signature-validator.js`, and Docker image build. First run failed at pytest collection with `ModuleNotFoundError: app`; added `pytest.ini` (`pythonpath = .`) and rerun passed. The Docker image was not published or deployed. No browser QA, container image build or actual signed-PDF validation performed.
- PR/commit/workflow: Draft PR #427 opened; API, JavaScript and Docker CI run #49550240848 PASS; frontend syntax check run pending.
- Still pending: official CCA out-of-band root fingerprint confirmation; complete CCA clause matrix; lawful sample PDFs; revocation/SSRF-safe egress; host selection; browser QA; container security/runtime tests. The trust-store README now records the official CCA 2022 and 2022 SPL root candidates, their published validity periods, expired-root handling and mandatory out-of-band fingerprint confirmation.
- Protected areas preserved: homepage/header/hero/navigation, calculators, crop/print workflows, sitemap, service worker, privacy policy, DNS, Cloudflare and production site.

### 2026-12-15 — Planning, market and CCA standards review
- Requested: prepare the InfoJano PDF Digital Signature Validator after user selected a separate secure API and temporary-only processing.
- Inspected: repository rules, handoff, approved baseline, tool research/tracking standards, current tool index, existing short-link and Word Converter backend patterns.
- Changed: documentation only on branch `planning/pdf-signature-validator`; created this tracker, research dossier and QA log; updated tool index.
- Tests and results: repository/file inspection and external source review only. No application runtime, PDF validation, browser QA, deployment or security test run.
- Research: official CCA guidelines index lists IOG v4.1 dated 16 June 2026; CCA root page lists active CCA India 2022 and CCA India 2022 SPL roots and older expired roots; CCA FAQ requires signer certificate and complete issuer chain; CCA publishes CRL and offers OCSP. pyHanko documentation supports explicit validation contexts, PDF signature validation, trust paths and revocation detail reporting. Competitor field is crowded.
- PR/commit/workflow: planning branch created; no PR, merge or deployment.
- Issues and resolution: no measured keyword volume/KD/CPC dataset was retrieved; marked unavailable rather than estimated. Full IOG PDF clause review remains open. Production host/provider and costs not selected.
- Still pending: CARD-006 through CARD-012.
- Next step: inspect full CCA IOG v4.1 PDF; validate pyHanko compatibility/licence/version and trust-store approach; obtain lawful representative sample PDFs; decide hosting.
- Protected areas preserved: all application files, homepage/header/hero/navigation, calculators, protected print/crop workflows, site configuration, DNS and production deployment.

## Decisions and handoff
- 2026-12-15 — Conditional GO for India-first CCA PDF signature validation. Separate container API; ephemeral-only file processing; no persistent PDF storage. Development scaffold now exists on a non-main branch; not production-ready, not deployed, and not authorised for public use.


### 2026-12-15 — Follow-up implementation and status reconciliation
- Current implementation is no longer documentation-only: isolated frontend preview and FastAPI/pyHanko API scaffold are committed on this branch. The API requires an explicitly mounted CCA trust bundle, disables remote certificate fetching, enforces a 20 MiB upload cap, uses a non-root container, and always reports final status as indeterminate pending full policy/revocation work.
- Latest verified CI run #49550240848: compileall PASS, pytest **7 passed**, Node syntax PASS, Docker image build PASS (not published). Two dependency deprecation warnings remain recorded.
- Corrected task status: CARD-009 backend scaffold and CARD-010 frontend preview are implemented at scaffold level, but neither is complete for release. CARD-006 initial IOG review is complete; the detailed clause-to-test matrix remains a gate.
- Current official CCA index lists IOG v4.1 dated 16 June 2026 and CCA-CP v1.10 dated 1 July 2025. CCA’s verification guidance confirms complete issuer chain to root and retained issuer certificates/CRLs for historical verification after DSC expiry. No root fingerprint has yet been confirmed out-of-band.
- Still blocked: trusted CCA bundle, real signed-PDF test corpus, signing-time and timestamp policy, SSRF-safe CRL/OCSP implementation, security/browser/load QA, hosting decision and explicit release approval.
- No merge, production deployment, homepage/header/hero/navigation, calculator, protected print/crop, sitemap, service worker, DNS or Cloudflare changes were made.


### 2026-12-15 — Validation isolation and runtime hardening
- Reviewed pyHanko documentation confirming that `ValidationContext` objects are stateful and can accumulate revocation evidence. Updated the validator to create one context per embedded signature; added a mocked regression test proving two signatures receive distinct contexts.
- Upload file closure now occurs in a `finally` block to cover read exceptions.
- Corrected unsigned-PDF API test: a structurally valid unsigned PDF returns `no_signatures` without needing a CCA trust bundle. It is never reported as valid.
- Added `deploy/compose.hardened.example.yaml` showing read-only root filesystem, non-root UID, tmpfs-backed multipart temp directory, dropped capabilities, no-new-privileges, process/memory/CPU limits and loopback-only API binding. This is an example only and has not been deployed or security-certified.
- Latest CI recheck #49552207947 was queued/in progress when recorded; do not claim full PASS until all steps finish.
- Remaining hard blockers: verify CCA root fingerprints out-of-band, implement reviewed CCA policy/timestamp and SSRF-safe CRL/OCSP handling, produce lawful real signed-PDF test corpus, verify temp cleanup/runtime resource limits, complete browser/accessibility/security/load QA, select hosting and obtain explicit release approval.
