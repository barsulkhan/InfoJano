# PDF Digital Signature Validator — QA Test Log

Last updated: 2026-12-15
Overall QA status: **API CI PASS (7 tests, including valid unsigned-PDF parser path); frontend syntax PASS; Docker image build PASS; signed real-PDF/CCA validation and browser QA pending**

## Test evidence

| ID | Test | Expected | Status | Evidence |
|---|---|---|---|---|
| QA-001 | Repository rules and protected-scope inspection | Project rules and protected files identified | PASS (read-only inspection) | PROJECT_RULES.md, README.md, PROJECT_HANDOFF.md reviewed |
| QA-002 | CCA guideline index inspection | Current IOG version/date recorded | PASS (index only) | CCA guidelines page lists IOG v4.1, 16 June 2026 |
| QA-003 | CCA trust root inspection | Active and historic root listings recorded | PASS (page inspection only) | CCA root certificate page |
| QA-004 | CCA chain/revocation guidance | Issuer chain, CRL and OCSP requirements noted | PASS (page inspection only) | CCA FAQ and services pages |
| QA-005 | pyHanko capability review | Validation contexts, trust path, revocation/diff APIs assessed | PASS (documentation review only) | pyHanko validation API docs |
| QA-006 | Actual valid PDF signature | Correct cryptographic and trust result | NOT RUN | No sample PDF processed |
| QA-007 | Tampered PDF | Invalid integrity result | NOT RUN | No sample PDF processed |
| QA-008 | Unknown/unavailable revocation | Indeterminate, never falsely Valid | NOT RUN | Backend not implemented |
| QA-009 | Browser/mobile/desktop | Usable, accessible workflow | NOT RUN | Frontend not implemented |
| QA-010 | Security/resource/retention | Isolation, SSRF controls, limits and cleanup pass | NOT RUN | Backend not implemented |

## 2026-12-15 — Initial planning QA
- No application code or backend was built.
- No PDF was uploaded to any third-party competitor.
- No real PDF signature validation test was run.
- No browser, API, security, load or deployment test was run.
- Documentation-only planning work is on branch `planning/pdf-signature-validator`.
- Next: inspect full CCA IOG v4.1 PDF; pin engine/dependencies; obtain lawful test corpus; implement only after explicit approval.

| QA-011 | Full CCA IOG v4.1 PDF opened and initial relevant sections reviewed | Identify applicable PKI/certificate/CRL/OCSP/application developer requirements | PASS — initial desk review | https://cca.gov.in/sites/files/pdf/guidelines/CCA-IOG.pdf; clause matrix and version-history reconciliation still pending |

| QA-012 | FastAPI upload/API test suite | Reject wrong file types/magic and fail closed without CCA trust bundle | PASS — 7 tests now | GitHub Actions run #49549822237, Python 3.12, pytest 7 passed |
| QA-013 | Python compile and pytest GitHub Actions workflow | Compile sources and run API tests on PR/push | PASS | Run #49549822237; compileall PASS; pytest 6 passed; 2 dependency deprecation warnings |
| QA-014 | Frontend preview source added | Mobile-responsive isolated UI; API remains disconnected by default | Source created; browser QA NOT RUN | pdf-signature-validator.html and pdf-signature-validator.js |

| QA-015 | First CI run import path | Resolve `ModuleNotFoundError: app` during pytest collection | FIXED | Added `pytest.ini` with `pythonpath = .`; rerun #49549239526 passed 4 tests |
| QA-016 | Frontend JavaScript syntax check | `node --check pdf-signature-validator.js` | PASS | GitHub Actions run #49549822237 |

## CI run detail
- First run #49549109062 failed during pytest collection because the backend package path was not on pytest's import path. Python compile passed. Root cause fixed with `backend/pdf-signature-validator/pytest.ini` (`pythonpath = .`).
- Follow-up run #49549239526: dependency installation PASS; Python compileall PASS; pytest PASS — 4 passed, 2 deprecation warnings (Starlette/httpx TestClient and pyHanko DSA dependency notice). The warnings are recorded, not hidden.\n- Latest run #49549392712: dependency installation PASS; Python compileall PASS; pytest 4 passed; `node --check pdf-signature-validator.js` PASS; overall workflow SUCCESS.
- A Node JavaScript syntax check was added afterward; its workflow result is pending.

| QA-017 | API response security headers | `nosniff`, `no-store`, `DENY`, no-referrer, restrictive permissions | PASS — covered by pytest | GitHub Actions run #49549822237 |
| QA-018 | Upload-size limit enforcement | Reject request above configured byte limit with HTTP 413 | PASS — covered by pytest | GitHub Actions run #49549822237 |
| QA-019 | Docker image build | Build isolated non-root API container without publishing image | PASS — build completed; image not published | GitHub Actions run #49549822237 |

## CCA trust research update — 15 December 2026
- Official CCA root page currently lists CCA India 2022 and CCA India 2022 SPL as existing roots, with validity through 2042. Expired roots are separately listed by CCA. The trust-store README records these facts and requires out-of-band SHA-256 thumbprint verification via CCA before use.
- CCA states signer certificate plus complete issuer chain to root are required; verification after certificate expiry requires issuer certificates and CRLs retained from signing time; long-term archival signature format is recommended for long-term verification.
- CCA lists CRL publication and OCSP service. Actual network retrieval is not implemented yet; arbitrary PDF-provided endpoints must not be fetched.

- Latest complete workflow run #49549822237: PASS. Python compileall PASS; pytest 6 passed (2 dependency deprecation warnings); Node syntax check PASS; Docker image build PASS. Docker image was built in CI only and not published/deployed.

| QA-020 | Valid unsigned PDF parser fixture | Parse a structurally valid PDF and report `no_signatures` without requiring CCA trust bundle | PASS | GitHub Actions run #49550240848; 7 pytest tests passed |

- Latest complete workflow run #49550240848 on commit `eea3e665`: PASS. Python compileall PASS; pytest 7 passed (2 dependency deprecation warnings); Node syntax check PASS; Docker image build PASS. A real structurally valid unsigned PDF fixture is now parsed successfully. This is not a signed-PDF validation test.


## 2026-12-15 — Current PR verification and CCA IOG v4.1 clarification
- Reconciled this log against the current development branch and latest workflow run #49550240848.
- Current CI evidence: Python compileall PASS; pytest **7 passed** (2 dependency deprecation warnings); Node syntax check PASS; Docker build PASS (image not published).
- QA-012 through QA-020 above describe the current state; older entries describing “backend not implemented” or 6 tests are historical snapshots and are superseded by the latest run.
- Official CCA Guidelines index currently identifies CCA-IOG **Version 4.1, dated 16 June 2026**, and CCA-CP **Version 1.10, dated 1 July 2025**. The IOG PDF cover/document-control page also says v4.1. Some extracted interior running footers still show v4.0; this is a document pagination/footer inconsistency, not evidence that the current index reverted to v4.0.
- CCA states signer certificate plus the complete issuer chain to the root are needed. It also says historical verification after DSC expiry requires issuer certificates and CRLs retained from signing time, and recommends long-term archival signature formats. These requirements remain release gates.
- No signed real-world PDF, CCA chain, CRL/OCSP, timestamp or historical-signature test has been completed. CI passing does not mean the tool is production-ready.
- Source: https://www.cca.gov.in/guidelines.html ; https://www.cca.gov.in/sites/files/pdf/guidelines/CCA-IOG.pdf ; https://cca.gov.in/index.php/signature_verification.html


## 2026-12-15 — Multi-signature isolation and upload cleanup hardening
- Code review found that pyHanko `ValidationContext` objects are stateful and accumulate certificate/revocation evidence. The validator now creates a separate context for each embedded signature so one signer’s evidence cannot bleed into another signer’s validation.
- Added a synthetic unit test asserting two signatures receive two distinct validation contexts; this is a mocked control-flow test, not a real cryptographic signed-PDF test.
- Upload file closure now runs in a `finally` block, including when reading the spooled upload raises an exception.
- Corrected API coverage for a valid unsigned PDF: it should return `no_signatures` without requiring a CCA trust bundle. This is not a signature-validity pass.
- Expected test count is now 8. GitHub Actions run #49551942904 was observed installing dependencies; final result has not yet been confirmed at log update time.
- Remaining release blockers are unchanged: CCA root fingerprint confirmation, CCA policy and revocation/timestamp validation, signed-PDF corpus, hardened temporary storage/runtime limits, browser/security/load QA and hosting approval.


- Follow-up workflow #49552207947: compileall PASS, pytest step PASS, JavaScript syntax PASS; Docker build was still in progress when last checked. The test step ran with the 8-test suite present at that commit.
- Added a ninth test afterward for a malformed file that has a PDF header but invalid internal structure. This latest test has not yet been confirmed by a completed CI run; do not include it in the passing count until verified.


## 2026-12-15 — Latest complete CI verification
- Workflow run #49552372430 completed successfully on commit `d220660c7d25290c574f6f6ad83a59a10a41fb5f`.
- Python compileall: PASS.
- API pytest: PASS — 9 tests (includes malformed PDF rejection and isolated per-signature validation-context test).
- Frontend JavaScript syntax: PASS.
- Docker image build: PASS (CI build only; image not published).
- This verifies the automated scaffold tests only. It does not validate a real CCA-signed PDF and does not make the web UI usable: API URL remains blank and no backend has been deployed.


## 2026-12-15 — Preparation for user-run preliminary tests
- Changed missing-CCA-bundle behaviour: the API can now attempt preliminary PDF signature integrity inspection with an empty trust-root set. This does **not** establish certificate trust. The response must say `trust_status=not_configured` and `final_status=indeterminate`.
- Added a mocked regression test proving that even a synthetic positive library trust flag cannot be promoted to trusted when no CCA bundle is configured.
- Health endpoint now distinguishes preliminary API availability from certificate trust readiness and explicitly reports that final Valid verdicts are disabled.
- Removed the hard-coded Compose UID override so the container uses the non-root UID defined by its Dockerfile; this avoids an image/runtime UID mismatch.
- This mode is suitable only for controlled development testing. It is not CCA-compliant validation and must not be presented as a final certificate validity check.
- The frontend still has no configured API URL; no public test link or deployment has been created.
- Latest expected test count: 10. Awaiting a fresh completed CI run for these changes.
