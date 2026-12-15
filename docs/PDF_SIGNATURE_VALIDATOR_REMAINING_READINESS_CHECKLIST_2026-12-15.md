# PDF Signature Validator — Remaining Readiness Checklist

Status date: 15 December 2026
Scope: preparation and evidence tracking after PR #428 merge.
Production status: NOT READY. The validator remains preliminary-only and must not issue a final Valid verdict.

## Completed and verified

- [x] PR #428 merged to main (merge commit: 1315954592a4284496c7169aa4f7ac1358fc7b9b).
- [x] Global Footer QA passed.
- [x] PDF Validator API tests passed.
- [x] Tool Regression Browser Tests passed.
- [x] APK build, package-count verification, artifact upload, and tool APK release workflow succeeded (run 49605292923).
- [x] CCA root research recorded in docs/CCA_ROOT_FINGERPRINT_VERIFICATION_2026-12-15.md.
- [x] Email requesting out-of-band SHA-256/SHA-1 thumbprints and authoritative certificate/CRL locations sent to verifyroot@cca.gov.in on 15 December 2026. Awaiting CCA response.

## Prepared — no external trust or production activation

- [x] Root certificate candidates and their CCA-published validity periods documented.
- [x] Third-party fingerprint values clearly labelled as untrusted comparison leads only.
- [x] Fail-closed policy documented: no trust bundle, no final Valid verdict, no arbitrary remote certificate/CRL/OCSP fetches.
- [x] Production gate checklist recorded below.

## CCA CRL/OCSP research completed — activation still blocked

Official CCA sources checked:
- CCA Root Certificate page lists download links for the current 2022 and 2022 SPL roots and their latest CRLs, and explicitly directs relying parties to email verifyroot@cca.gov.in for out-of-band verification and latest CRLs: https://www.cca.gov.in/root_certificate.html
- CCA Root CA FAQ says RCAI CRLs are published on cca.gov.in and that the same verification mailbox can provide latest CA CRLs: https://www.cca.gov.in/index.php/root_ca_faq.html
- CCA Services page says RCAI CRLs for licensed-CA certificates are updated within one working day after a valid revocation request and at least monthly; it lists the RCAI OCSP service at http://ocvs.gov.in: https://cca.gov.in/services.html
- CCA FAQ says signer certificate plus the complete issuer chain are required; issuer certificates and CRLs are needed for signature verification and long-term verification: https://www.cca.gov.in/faq.html

Engineering decision:
- This confirms official service locations/policy information, not that any downloaded CRL/OCSP response has been authenticated, is current, or covers a particular signer chain.
- Do not install generic or unrelated CRLs. Root CRLs cover CA certificates; each supported licensed CA may publish separate end-entity/sub-CA CRLs and OCSP services.
- Do not configure the generic http://ocvs.gov.in endpoint until the actual CCA OCSP request/response profile, responder certificate chain, response signing and freshness policy are verified.
- Wait for CCA's email response, then obtain each supported issuer chain and matching evidence, validate signatures/scope/thisUpdate/nextUpdate and negative/revoked cases, and record evidence provenance before enabling any trust result.
- No CRL/OCSP bytes were downloaded or activated in this research pass.

## External blockers — cannot be completed locally

- [ ] Receive CCA out-of-band fingerprint confirmation.
- [ ] Download the matching root certificates directly from CCA and independently calculate SHA-256; compare exact bytes with CCA's reply.
- [ ] Obtain authoritative issuing-CA certificates and current signed CRLs/OCSP evidence for the supported signer chains; CCA service endpoints are identified above, but evidence has not been authenticated or activated.
- [ ] Review CCA-IOG, CCA Certificate Policy, applicable CA CPS, and the intended historical-signature validation policy.
- [ ] Obtain a legitimate, non-sensitive corpus of real signed PDFs covering supported Indian signer chains, timestamps, expired certificates, revoked certificates, incomplete chains, encryption/password protection, and incremental PDF updates. No safe real signed-PDF corpus is available in the repository; synthetic fixtures alone are insufficient.
- [ ] Complete independent review of trust-anchor scope and revocation freshness rules.

## Engineering and security gates before public API hosting

- [ ] Implement and test chain building against only the reviewed, read-only trust bundle.
- [ ] Verify CRL signatures, issuer scope, thisUpdate/nextUpdate freshness, serial revocation status, and fail-closed behavior. Treat missing/stale/unverifiable evidence as unknown, never GOOD.
- [ ] If OCSP is used, validate responder authorization, response signature, certificate ID match, nonce/freshness policy, and failure behavior.
- [ ] Keep remote retrieval disabled until a separately reviewed allowlist-based fetcher is implemented with SSRF protections, redirect restrictions, DNS/IP checks, timeouts, response-size limits, caching, and audit logs.
- [ ] Test encrypted PDFs, malformed PDFs, oversized uploads, parser exceptions, decompression/resource exhaustion, and cleanup after success/failure.
- [ ] Verify temporary-file handling and cleanup. Do not claim memory-only handling: Starlette UploadFile may spool to OS temporary storage.
- [ ] Select/provision a production host and obtain deployment authority/secrets; none are available in this repository task, so no public deployment was attempted.
- [ ] Configure HTTPS, exact CORS origins, authentication/abuse controls as appropriate, rate limits, request/body limits at proxy and application layers, concurrency limits, monitoring, and alerting.
- [ ] Run dependency/security review, load/concurrency tests, and production deployment smoke tests.
- [ ] Provision trust bundle and CRL cache outside Git, mounted read-only; never store private keys.
- [ ] Only after all gates pass, enable final verdicts with explicit evidence and independent sign-off.

## Current runtime safeguards to preserve

- API health must continue to report preliminary_only.
- final_valid_verdict_enabled must remain false.
- Certificate trust not configured and revocation not checked/unknown must not be represented as trusted or good.
- Frontend API_BASE_URL remains blank until the backend is securely deployed and verified.
- Never upload the user's Aadhaar/eAadhaar PDF or password to GitHub, CI artifacts, fixtures, or issue comments.
- Lighthouse SEO score on preview is 63 because the preview intentionally has noindex,nofollow; do not remove that protection before launch approval.

## Release decision

Do not publish or advertise this tool as providing definitive Indian DSC/PDF signature validity until every external and engineering gate above has evidence attached. A preliminary/indeterminate result is the only safe current outcome.
