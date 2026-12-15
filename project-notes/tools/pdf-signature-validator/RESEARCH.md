# PDF Digital Signature Validator — Research Dossier

Research status: **Desk research complete; quantitative SEO and full standards review incomplete**
Last researched: 2026-12-15
Proposed tool page: `https://infojano.com/pdf-signature-validator.html` (not created)
Work tracker: [README.md](README.md)

## 1. Executive summary
- Problem: Indian users receive digitally signed government PDFs that show “Validity Unknown” or a yellow question mark in some PDF viewers. They need to distinguish a mathematically intact signature, a trusted issuer chain, revocation state, signing-time evidence and later document changes.
- Primary audience: India, especially citizens submitting e-Aadhaar/e-PAN, DigiLocker, e-District certificates, tax/GST and other CCA-hierarchy signed PDFs; secondary audience includes offices and small organisations receiving signed documents.
- Market opportunity: clear task intent and practical relevance, but several direct competitors already target India and claim CCA validation. This is not an uncontested niche.
- Recommendation: **Conditional GO** for a reliable India CCA-focused validator only if InfoJano can demonstrate accurate trust validation, transparent inconclusive states, strong privacy and a useful user experience. Do not proceed with a generic thin upload page or an unverified green tick.
- Confidence: high for technical/official CCA facts observed; medium for competitor feature claims (provider-published); low/unavailable for quantitative keyword demand, revenue and publisher RPM.

## 2. Scope and user intent
- Core job: upload an existing PDF and understand each embedded digital signature's integrity, certificate trust and status.
- Main intents: informational + task completion. Users want to know why Adobe reports unknown validity and whether the signed file was changed.
- First release market: India CCA trust hierarchy only. Do not imply that CCA trust proves every legal fact in a document or that a cryptographically valid signature guarantees the document's contents are true.
- Locale: English and Bengali UI are useful for West Bengal; Hindi may be evaluated after usage evidence. No separate state-specific validator pages until real document/signature formats and search demand justify them.
- File workflow: PDF upload, optional password in memory, detect every embedded signature, return a per-signature report. No permanent file retention.
- Do not claim support for QR-only seals, scanned images, detached .p7s/.p7m signatures or non-CCA national trust systems in the first release.

## 3. Country and language opportunity matrix

| Priority | Country | Code | Language/script | Local keyword ideas | Demand evidence | CPC/KD | Decision |
|---|---|---|---|---|---|---|---|
| P1 | India | IN | English, Hindi/Devanagari, Bengali/Bengali script | verify digital signature PDF, PDF signature validation, government PDF signature check, e-Aadhaar signature valid, DigiLocker PDF verify, digitally signed certificate check | Clear live competitor SERPs and official CCA guidance; numeric volumes not retrieved | N/A — not measured | First market |
| P2 | India | IN | Bengali | PDF digital signature যাচাই, সরকারি PDF signature check, e-Aadhaar PDF যাচাই | Local-language query demand not measured | N/A | Bengali UI/help text, not a separate doorway page |
| P3 | International | varies | Country-specific | validate signed PDF, verify PDF certificate | International trust models differ; no complete country-level research | N/A | Out of first release |

Metrics limitation: no Ahrefs/Google Ads/Keyword Planner numeric export was obtained in this research session. Search volume, KD, CPC, trend and traffic potential are **N/A, not zero**. Do not use CPC as publisher RPM.

## 4. Keyword clusters
| Cluster | Example terms | Intent | Volume | KD | CPC | Status |
|---|---|---|---:|---:|---:|---|
| Core tool | PDF digital signature validator; verify PDF signature online | Task completion | N/A | N/A | N/A | High relevance; quantify before SEO targeting |
| Indian government docs | e-Aadhaar signature check; DigiLocker PDF signature; government certificate signature verify | Task completion | N/A | N/A | N/A | Strong product relevance |
| Error explanation | Adobe validity unknown PDF; yellow question mark digital signature | Informational/problem-solving | N/A | N/A | N/A | Useful supporting guide/FAQ |
| Technical trust | CCA India root certificate; CRL OCSP DSC verification | Technical/informational | N/A | N/A | N/A | Supporting documentation |
| Bengali | ডিজিটাল সিগনেচার PDF যাচাই; সরকারি PDF সিগনেচার পরীক্ষা | Task completion | N/A | N/A | N/A | Localisation candidate |

## 5. SERP and competitor landscape

Observed on 2026-12-15. Feature descriptions below are based on publicly visible provider pages, not independent security audits.

| Competitor | URL | Type/market | Observed features | Strengths | Gap/opportunity for InfoJano |
|---|---|---|---|---|---|
| SignValid | https://www.signvalid.in/ | Direct, India-first | CCA hierarchy, batch processing, password PDFs, per-signature report, CCA issuer/root details, memory-only processing claim, verified display copy | Deepest visible India-specific workflow and content; publishes issuer and document-type coverage | Compete only with independently tested trust/revocation behavior, clear Bengali help, honest unsupported/inconclusive states and transparent methodology; do not copy its content/design |
| PDFCraft | https://www.pdfcraft.in/tools/validate-signature | Direct, India | Browser-local cryptographic verification, CCA trust-store claim, ByteRange/CMS/X.509/timestamp checks | Client-side privacy positioning; detailed technical claims | Validate claims independently; possible differentiation via explicit CCA chain lifecycle and understandable report |
| pdfsignature.in | https://pdfsignature.in/ | Direct, India | Upload-based validation, Indian CA list, green/amber/red result and display-copy claim | Clear task-oriented landing page | Its public claims need independent validation; InfoJano can show exact test evidence and explain each check |
| kitkeeps | https://kitkeeps.com/tools/verify-pdf-signature/ | Direct/adjacent | No-upload browser-based signature checks; describes byte digest, later revisions and certificate chain | Privacy-first positioning and detailed change explanation | Potential gap: India CCA trust source provenance, revocation freshness and Bengali explanations |
| ToolNinja | https://toolninja.in/tools/pdf-signature-verification | Direct/adjacent | No-upload local checking; result categories include valid, changed-after-signing, no signature | Simple result explanation and local-processing claim | Need evidence-based CCA trust-store coverage and per-signature evidence |
| Adobe Acrobat Reader | https://helpx.adobe.com/acrobat/using/validating-digital-signatures.html | Adjacent/desktop | Local PDF signature validation and trust management | Established desktop reader and user familiarity | InfoJano convenience for users who cannot configure CCA roots; must not imply replacement for official/legal acceptance |

### Competitor feature matrix
| Capability | SignValid | PDFCraft | pdfsignature.in | kitkeeps / ToolNinja | InfoJano target |
|---|---|---|---|---|---|
| India CCA trust | Claimed/visible | Claimed | Claimed | Needs verification | Official CCA-rooted and evidenced |
| Cryptographic integrity | Yes, claimed | Yes, claimed | Yes, claimed | Yes, claimed | Required |
| Revocation | Reports unavailable if unresolved | Online CRL/OCSP described | Not fully established from landing page | Not fully established | Good/revoked/unknown/unavailable distinguished |
| Multi-signature | Supported; site documents recent fixes | Per signature claimed | Not established | Per signature claimed | Required |
| Privacy | Memory-only claim | Browser-local claim | Server wipe claim | No upload claim | Ephemeral API; independently tested |
| Bengali | Not assessed | Not assessed | Not assessed | Not assessed | Bengali help/results as differentiator |
| Report clarity | Detailed | Detailed | Green/amber/red | Detailed | Per-check evidence + clear next steps |

## 6. Audience segments
| Segment | Need | Device/context | Confidence |
|---|---|---|---|
| Citizens downloading government certificates | Confirm signed PDF and understand yellow question mark | Android/mobile, often low technical literacy | Medium |
| West Bengal residents using state/e-District land or certificate portals | Bengali guidance and PDF verification | Android/mobile and desktop | Medium; actual sample PDFs needed |
| Students/job applicants | Verify marksheets, certificates and application PDFs | Mobile-first | Medium |
| Office/admin staff | Batch-check incoming signed PDFs and retain audit report | Desktop | Medium |
| Small businesses/accountants | Verify GST/tax/DSC-signed PDFs | Desktop/mobile | Medium |

## 7. Official technical and policy requirements

### CCA India sources reviewed
- CCA guidelines index: https://cca.gov.in/guidelines.html
  - Lists CCA-IOG Interoperability Guidelines for DSC, version 4.1 dated 16 June 2026.
  - Also lists CCA-CP X.509 Certificate Policy for India PKI v1.10 dated 1 July 2025, CCA-IVG v2.6 dated 16 June 2026, PKCS#7/CMS profile and OCSP guidelines.
  - **Important:** the index was inspected; the complete IOG v4.1 PDF has not yet been reviewed clause-by-clause. CARD-006 remains open.
- CCA root certificate page: https://www.cca.gov.in/root_certificate.html
  - Lists active CCA India 2022 (valid 02-02-2022 to 02-02-2042) and CCA India 2022 SPL (20-09-2022 to 20-09-2042).
  - Also lists older expired roots. Historical signature validation therefore needs careful time-aware trust policy; do not blindly reject or trust based only on current root expiry.
  - CCA asks for out-of-band root verification and publishes latest CRLs.
- CCA FAQ: https://cca.gov.in/faq.html
  - States signer certificate and complete issuer chain up to root are required.
  - Notes issuer certificates and CRLs are needed for validation after signer DSC expiry; long-term archival formats are recommended for long-term verification.
- CCA services: https://cca.gov.in/services.html
  - Describes RCAI CRL publication and OCSP service at https://ocvs.gov.in.
- Licensed CAs: https://www.cca.gov.in/CAServicesPublic.html
  - Lists active CAs; trust-store refresh must follow official publication and provenance rather than names hard-coded from competitor examples.

### Engine candidate
- pyHanko docs: https://docs.pyhanko.eu/en/latest/api-docs/pyhanko.sign.validation.html
  - Supports PDF signature extraction/validation, explicit signer and timestamp validation contexts, validation paths, revocation details and difference analysis.
  - Must always supply an explicit trust configuration; do not rely on ambient operating-system trust as a substitute for India CCA policy.
  - pyHanko documentation warns that parts of seed-value recognition are incomplete. Its documentation also describes post-signature difference analysis; validate limitations against the exact pinned release before relying on it.
  - Development scaffold now pins pyHanko 0.38.0 and targets Python 3.12. Before production, re-check the pinned release, licence, transitive dependencies and vulnerability status.
- Candidate runtime: Python 3.11+ container with FastAPI and pyHanko; separate service from GitHub Pages. Final version and hosting vendor TBD.

## 8. Proposed InfoJano differentiation
1. Trust roots sourced only from official CCA repository, fingerprint verification out-of-band, provenance/date/checksum tracked.
2. Separate checks: byte integrity, signature coverage, certificate chain, certificate validity at relevant time, CRL/OCSP, trusted timestamp and later PDF revisions.
3. Never turn missing/unreachable revocation service into “Valid”; report **Indeterminate / Revocation not confirmed**.
4. Every signature in a multi-signature PDF gets its own report.
5. Bengali and plain-English explanations, especially “signature mathematically intact” versus “issuer trusted” versus “revocation unknown”.
6. Privacy-first ephemeral processing, no permanent PDF or PII retention; publish tested retention statement, not an unverified promise.
7. Keep original signed PDF unchanged; optional display copy only after separate approval and clear warning that it is not the original digitally signed record.

## 9. Architecture recommendation
- Frontend: isolated static page and JS; no global header/hero/navigation redesign.
- Backend: separate container-hosted FastAPI API. GitHub Pages cannot host Python validation code. A Worker may be considered only as an optional gateway, not the cryptographic engine.
- Engine: pyHanko candidate, explicit validation context.
- Trust store: official CCA roots + licensed CA chain material; include historic anchors only with a documented time-based policy. Verify fingerprints out-of-band.
- Revocation: CRL/OCSP with strict timeouts, freshness and signed-response validation. Network retrieval must be constrained to prevent SSRF through certificate AIA/CDP/OCSP URLs.
- File lifecycle: in-memory/ephemeral temporary storage, strict upload/page/resource/time limits, cleanup on all exits, no persistent PDF or extracted identity data.
- API: HTTPS, strict origin allowlist, request size limits, rate limiting, abuse controls, parser sandbox/container isolation, no sensitive request-body logging.
- Output schema: per signature — integrity, coverage, certificate path, issuer, signer certificate validity, signing-time basis, timestamp, revocation, modifications, warnings and final status.
- Final status must be multi-state: Valid, Invalid, Indeterminate, Valid with warnings. Avoid one green check if any mandatory check is unknown or failed.
- Phase 1: validation report and original file remains original. Phase 2: optional flattened display copy after fidelity/legal review.

## 10. Security and privacy risks
- Malicious/malformed PDF, parser exploit, decompression bombs, huge page/object counts and CPU/memory exhaustion.
- SSRF via certificate AIA, CRL distribution points and OCSP responder URLs; never fetch arbitrary document-provided endpoints without policy enforcement.
- Stale/expired/revoked trust material; network timeout; missing historic revocation evidence.
- Clock manipulation and signer-supplied signing time; only a trusted timestamp provides stronger time evidence.
- PII exposure in logs, temporary files, error reporting, analytics or support uploads.
- CORS is not authentication. Rate limiting and abuse controls must be server-side.
- Do not state “government approved”, “official government service”, or legal acceptance. InfoJano is independent and reports technical validation evidence only.
- Never display a verified green tick when cryptographic integrity, trust path or mandatory policy checks fail or remain unknown.

## 11. Go / revise / no-go decision
**Decision: CONDITIONAL GO — India CCA-only MVP.**

Go conditions:
- Full CCA IOG v4.1 review and requirements-to-tests mapping.
- Independent verification of official root fingerprints and CA chain update process.
- Lawfully obtained representative sample corpus from multiple licensed CAs and real document types, including historic signatures.
- Demonstrated correct handling of revocation unknown/unavailable, timestamps, multi-signatures and post-signing revisions.
- Security architecture review, hosting budget/region and retention design approved.
- Quantitative keyword research completed before SEO landing page metadata/content is finalised.

No-go or pause if:
- No reliable official trust data/chain material can be maintained.
- Revocation state is routinely unknown and product cannot communicate it safely.
- Real sample corpus cannot be obtained to establish correctness.
- Hosting cost or secure file isolation cannot be approved.
- Product can only reproduce a generic competitor upload page without a clear differentiator.

## 12. Sources, methods and limitations
Observed/reviewed on 2026-12-15:
1. CCA Guidelines — https://cca.gov.in/guidelines.html
2. CCA Root Certificates — https://www.cca.gov.in/root_certificate.html
3. CCA FAQ — https://cca.gov.in/faq.html
4. CCA CRL/OCSP Services — https://cca.gov.in/services.html
5. CCA active CA services — https://www.cca.gov.in/CAServicesPublic.html
6. pyHanko validation docs — https://docs.pyhanko.eu/en/latest/api-docs/pyhanko.sign.validation.html
7. SignValid — https://www.signvalid.in/
8. PDFCraft — https://www.pdfcraft.in/tools/validate-signature
9. pdfsignature.in — https://pdfsignature.in/
10. kitkeeps — https://kitkeeps.com/tools/verify-pdf-signature/
11. ToolNinja — https://toolninja.in/tools/pdf-signature-verification
12. Adobe help — https://helpx.adobe.com/acrobat/using/validating-digital-signatures.html

Limitations:
- Competitor feature/privacy statements are publisher claims, not independent penetration tests.
- Numeric keyword volumes, trends, KD, CPC and publisher RPM were not collected. No numbers have been invented.
- No direct competitor upload was submitted and no competitor backend was reverse-engineered.
- The complete 122-page CCA IOG v4.1 PDF was opened and its initial relevant sections were reviewed: PKI hierarchy/sub-CA, certificate fields/extensions, Key Usage, certificate policies, CRL distribution points, AIA/OCSP, CRL profile and Annexure IV application developer guidance. A clause-by-clause implementation/test matrix and review of the version history remain pending. The cover/document-control page states v4.1 dated 16 June 2026, while many interior running footers still display Version 4.0; this discrepancy is recorded for confirmation.
- A development-only FastAPI/pyHanko scaffold and noindex frontend preview have since been committed on a non-main branch. No actual PDF signature validation, browser QA or deployment has been performed.


## 13. CCA IOG v4.1 version reconciliation — 2026-12-15
- The current official CCA Guidelines index identifies CCA-IOG **Version 4.1**, dated **16 June 2026**, and CCA-CP **Version 1.10**, dated **1 July 2025**: https://www.cca.gov.in/guidelines.html
- The official IOG PDF cover/document-control section identifies the same v4.1 release/date: https://www.cca.gov.in/sites/files/pdf/guidelines/CCA-IOG.pdf
- Some extracted interior running footers in the PDF still display “Version 4.0”. Treat this as an apparent stale footer/pagination inconsistency; do not silently treat those footer strings as a different current release. The official index and document-control section are the controlling release identifiers for this research note.
- CCA's signature-verification guidance says the signer certificate and complete issuer chain up to the root are required. For verification after signer DSC expiry, issuer certificates and CRLs from signing time are needed; long-term archival signature formats are recommended: https://cca.gov.in/index.php/signature_verification.html
- Release impact: the existing initial review is not a substitute for a clause-by-clause v4.1 requirements-to-tests matrix. Keep CARD-006's detailed matrix open and do not claim standards compliance until each applicable requirement is mapped to implementation and test evidence.
