# CCA-IOG v4.1 — Implementation and Test Matrix

Reviewed: 2026-12-15  
Source: https://www.cca.gov.in/sites/files/pdf/guidelines/CCA-IOG.pdf  
Document control identifies Release v4.1, updated 16 June 2026. Interior page footers still show v4.0; retain this discrepancy in the evidence record and use the document-control version identifier unless CCA issues clarification.

## Product boundary
The first release is an independent India-CCA-focused technical inspection tool for PDFs containing embedded cryptographic signatures. It is not a government portal, legal opinion, identity verification service, or guarantee that document contents are true. A visible handwritten/signature image alone is not an embedded digital signature. Scanned PDFs, detached signatures and unsupported trust hierarchies must be identified as unsupported or not verifiable—not passed.

## End-to-end processing flow
1. User selects a PDF; browser checks extension/size for usability only. Server independently checks byte limit, content type and PDF structure.
2. Parse PDF and enumerate every embedded signature, preserving signature order and field name. A PDF with no embedded signatures receives a clear no-signatures result.
3. For each signature, identify signed byte ranges and cryptographic CMS data; verify digest/signature integrity against the signer's public key.
4. Build certificate path from signer through issuing CA/sub-CA to a configured CCA RCAI trust anchor. Validate issuer/subject linkage, certificate signatures, validity periods, basic constraints, key usage/extended key usage and certificate-policy intersection.
5. Establish signing-time evidence. A signer-supplied PDF date is not trusted time by itself. Validate any embedded trusted timestamp token under a separately configured TSA trust policy.
6. Check revocation for every relevant certificate using signed CRL and/or OCSP evidence. Check issuer/signature, thisUpdate/nextUpdate, freshness, serial number and status. A timeout, missing or stale response means unknown/indeterminate, never good.
7. Analyse PDF revision coverage and changes appended after signing. Distinguish later signatures/allowed form fill from suspicious changes; never silently infer all updates are harmless.
8. Return a per-signature report with evidence, warnings, provenance and a multi-state conclusion. Do not modify the original file or claim legal acceptance.

## Requirements-to-test mapping

| ID | CCA / technical requirement | Implementation expectation | Required test evidence | State |
|---|---|---|---|---|
| CCA-01 | Annexure IV §Prerequisites: trust anchor must be securely installed after thumbprint verification | Trust only reviewed CCA RCAI roots; store source, fingerprint, date and approval | Independently confirm SHA-256 fingerprints with CCA out-of-band; reject altered root | BLOCKED |
| CCA-02 | Annexure IV §Prerequisites: accepted Certificate Policy OIDs known | Explicit configurable allowlist of supported DSC policies/use cases | Accept allowed policy path; reject disallowed/missing policy where required | OPEN |
| CCA-03 | Annexure IV §Prerequisites: determine prospective path, AIA may provide issuer certs | Build signer→issuing CA/sub-CA→RCAI path; initially curated issuer bundle; any AIA retrieval later through hardened fetcher | Direct CA path; one-level sub-CA; missing issuer; wrong issuer; path loop; hostile AIA URL | OPEN |
| CCA-04 | Annexure IV §2: verify every certificate signature in path | Validate each child certificate signature with issuer public key | Valid chain; corrupted CA cert; wrong issuer key; algorithm mismatch | OPEN |
| CCA-05 | Annexure IV §2: current-time validity; product additionally needs defensible signing-time assessment | Report current certificate validity separately from signing-time validity; historical pass only with trustworthy time/evidence policy | Expired today but valid at trusted signing time; not-yet-valid; expired at signing; untrusted signer time | OPEN |
| CCA-06 | Annexure IV §2: revocation via CRL/OCSP and verify response signatures | Validate CRL issuer/signature and OCSP response/responder chain; freshness and status checks | Good, revoked, unknown, stale, expired, malformed, wrong issuer, timeout | OPEN |
| CCA-07 | Annexure IV §2: issuer name matches previous certificate subject | Enforce issuer/subject DN linkage and AKI/SKI/path constraints | Mismatched DN, AKI/SKI mismatch, correct sub-CA chain | OPEN |
| CCA-08 | Annexure IV §3: certificate-policy intersection meets application policy | Compute path policy intersection and apply supported-use policy | Accept/reject policy combinations; policy mapping/inhibit edge cases | OPEN |
| CCA-09 | Annexure IV §4: CA basicConstraints and path length | Enforce CA=true and path length for CA certificates | Valid root/intermediate/sub-CA; CA=false issuer; path length violation | OPEN |
| CCA-10 | Annexure IV: Key Usage / Extended Key Usage consistent with use | Apply document-signing-appropriate profile, do not blindly assume one KU bit for every CCA profile | Correct document signer, wrong EKU (e.g. serverAuth-only), missing/critical extension cases | OPEN |
| CCA-11 | Certificate profile §CRL Distribution Point | Parse CRL URI as data; no arbitrary direct outbound fetch | SSRF attempts via loopback/private/link-local/metadata IP, redirect, DNS rebinding, oversized response | OPEN |
| CCA-12 | AIA issuer/OCSP access information | Parse CA Issuers and OCSP locations; retrieval only through strict egress policy | Allowed official endpoint; forbidden host; redirect to private IP; invalid response | OPEN |
| CCA-13 | TSA certificate profile: timestamping EKU and certificate profile | Separate TSA trust context; validate timestamp token signature and chain | Valid TSA; wrong EKU; untrusted TSA; expired/revoked TSA; malformed token | OPEN |
| PDF-01 | PDF signature byte-range and CMS integrity | Verify exact signed byte ranges and CMS signature | Valid signed PDF; altered signed byte; malformed ByteRange; overlapping/out-of-bounds range | OPEN |
| PDF-02 | Multiple embedded signatures | Isolated validation result per signature; no shared mutable validation state unless proven safe | Two signers; first and second revisions; one invalid among valid signatures | OPEN |
| PDF-03 | Incremental revisions / DocMDP | Inspect changes after each signature; use conservative policy and disclose engine limitations | No change; permitted form fill; later signature; annotation/content tamper; suspicious object replacement | OPEN |
| PDF-04 | Encryption/password and parser hardening | Explicit support policy; strict resource limits; no uncontrolled decompression | Password PDF; malformed/encrypted; object stream bomb; excessive page/object count; timeout | OPEN |
| PRIV-01 | Ephemeral processing promise | No persistent PDF, extracted identity data or request-body logs | Verify temp cleanup on success/error/timeout; inspect logs and crash path | OPEN |
| SEC-01 | API isolation and abuse controls | Non-root container plus CPU/memory/time limits, proxy body limits, rate limit, CORS allowlist | Runtime config inspection, load tests, concurrent uploads, rate-limit tests | OPEN |

## Result semantics (proposed)
- **Valid**: cryptographic integrity, applicable PDF coverage/change policy, trusted CCA path, relevant certificate validity at established signing time, trusted timestamp where required, and fresh verified revocation evidence all pass.
- **Invalid**: a required cryptographic or policy check fails, or a certificate is demonstrably revoked at the relevant time.
- **Indeterminate**: essential evidence is missing, stale, unreachable, unsupported or cannot be interpreted safely.
- **Valid with warnings**: required checks pass but non-fatal limitations exist and are explicitly named. Do not use this state to hide a failed mandatory check.
- **No embedded signatures**: separate document-level state, not “valid”.

## CCA IOG source observations
- §Annexure IV (PDF pages 96–97): establish trust anchor after thumbprint verification; know acceptable certificate policy OIDs; determine prospective path; verify certificate signatures, validity, revocation and issuer/subject relationship; enforce policy intersection, CA basicConstraints/path length and key usage.
- §CRL Distribution Point (PDF page 38): extension contains a distribution-point URI to a DER-encoded full CRL.
- §AIA (PDF pages 42 onward): issuer and OCSP access information is carried in certificate extensions; the existence of a URL is not permission to fetch it without SSRF controls.
- §TSA profile (PDF pages 84–85): timestamping certificates have timestamping EKU and their own certificate profile.
- CCA signature verification FAQ: signer certificate and complete issuer chain to root are required; historical verification after DSC expiry needs issuer certificates and CRLs retained from signing time; long-term archival format is recommended.
- CCA services page: RCAI publishes CRLs and provides OCSP for RCAI-issued CA certificates. This does not automatically prove all end-entity CA OCSP/CRL endpoints are identical.

## User test plan — only after internal gates pass
User should not upload Aadhaar, PAN, bank, medical or other sensitive PDFs for early testing. First use synthetic or lawfully supplied redacted sample PDFs. Ask the user only for:
1. One non-sensitive, already digitally signed PDF from a supported Indian CCA CA (optional; redact unrelated personal details if possible).
2. Permission to test it in the pre-production environment, with clear notice of where it is processed and deletion behavior.
3. Confirmation of the expected signer/source if they know it (not required for a first parser smoke test).

Do not ask for a real sensitive document unless there is a compelling reason and the production privacy/security controls have been reviewed.

## Engineering review finding — multipart temporary storage
FastAPI/Starlette `UploadFile` uses a spooled temporary file internally; it may spill from memory to the operating system temporary directory before the route reads it. Therefore the current implementation must not be described as strictly memory-only. Before production, mount a dedicated size-limited tmpfs for `/tmp` (or use a deliberately designed streaming parser), set restrictive permissions, verify cleanup on success/error/timeout/process termination, and confirm the reverse proxy and container do not persist request bodies. The application currently does not deliberately save uploaded PDFs to an application data directory, but that alone is not proof of zero disk writes.

## Current blockers
1. CCA out-of-band root fingerprint confirmation not yet received.
2. No curated official CA/sub-CA chain bundle.
3. No signed-PDF test corpus; current CI fixture is unsigned only.
4. CRL/OCSP retrieval and SSRF-safe network policy not implemented.
5. Timestamp, historical validity, policy OID and incremental-revision policy not implemented/verified.
6. No browser QA, runtime hardening, load test, hosting decision or production approval.

## Sources
- CCA IOG v4.1: https://www.cca.gov.in/sites/files/pdf/guidelines/CCA-IOG.pdf
- CCA guidelines index: https://www.cca.gov.in/guidelines.html
- CCA signature verification: https://cca.gov.in/index.php/signature_verification.html
- CCA root certificates: https://www.cca.gov.in/root_certificate.html
- CCA CRL/OCSP services: https://cca.gov.in/services.html
- pyHanko validation: https://docs.pyhanko.eu/en/latest/cli-guide/validation.html
- pyHanko validation API: https://docs.pyhanko.eu/en/latest/api-docs/pyhanko.sign.validation.html
- pyHanko difference analysis: https://docs.pyhanko.eu/en/latest/api-docs/pyhanko.sign.diff_analysis.html
