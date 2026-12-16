# PDF Signature Validator — India PKI Source Research

Research date: 16 December 2026  
Repository: InfoJano  
Scope: PDF Signature Validator trust, certificate-chain and revocation readiness.

## Executive finding

Public primary-source material is available for the India PKI trust workflow. In particular, the Controller of Certifying Authorities (CCA) publishes current root-certificate information, PKI guidelines and CA service information; licensed CA (n)Code Solutions publishes a repository listing its 2022 CCA, CA and Sub-CA certificates and CRLs.

This research does **not** authorize installing a trust anchor or enabling a final `Valid` verdict. The certificate/CRL binary files have not yet been downloaded and cryptographically verified in this execution environment. Their exact file bytes, SHA-256 fingerprints, signatures, issuer scope and freshness therefore remain unverified. A third-party fingerprint, search result, TLS trust-store presence or repository filename is not a substitute for an authenticated trust decision.

## Primary sources reviewed

### 1. CCA root certificates and out-of-band verification

- Official root certificate page: https://cca.gov.in/root_certificate.html
- Official Root CA FAQ: https://cca.gov.in/root_ca_faq.html

The CCA page lists:
- CCA India 2022 — validity shown as 02 February 2022 to 02 February 2042.
- CCA India 2022 SPL — validity shown as 20 September 2022 to 20 September 2042.

The same page identifies older roots as expired, including CCA India 2014 and CCA India 2015 SPL. They must not be added as current trust anchors merely because a legacy document chains to them. Any historical validation needs an explicit historical trust policy and reliable signing-time evidence.

CCA explicitly describes out-of-band verification of root certificate thumbprints via `verifyroot@cca.gov.in`. The downloaded root bytes must be compared with the fingerprint received through that official channel before installation.

### 2. Licensed CA certificate and CRL repository

- (n)Code Solutions repository: https://www.ncodesolutions.com/repository.php
- Alternate domain: https://ncode.in/repository.php
- CCA-published nCode CPS: https://cca.gov.in/sites/files/pdf/Licensed-CA/nCode_CA_CPS_Ver4.0.0.pdf

The public repository listing includes:
- CCA India Certificate 2022
- CCA India CRL 2022
- (n)Code CA Certificate 2022
- (n)Code CA CRL 2022
- (n)Code Sub-CA Certificate 2022
- (n)Code Sub-CA CRL 2022
- Separate eSign Sub-CA certificate/CRL entries and legacy CA material.

The existence of these entries is evidence that the repository publishes relevant material; it is not proof that a particular file is current, correctly signed, or applicable to a specific end-entity signer. Each file must be downloaded from the CA's official repository, parsed, signature-verified against its issuer, and checked for issuer DN, AKI/SKI, CRL number, thisUpdate/nextUpdate and scope.

### 3. CCA services and monitoring

- CCA services: https://cca.gov.in/services.html
- CCA CA Monitoring Portal: https://camonitor.ocvs.gov.in/
- Active licensed CA listing: https://www.cca.gov.in/CAServicesPublic.html

CCA describes publication of CRLs for certificates issued to licensed CAs, updates after valid revocation requests and a minimum monthly publication cadence. CCA also describes its OCSP service at `ocvs.gov.in`. The monitoring portal exposes OCSP, CRL and TSA summaries/logs.

Monitoring summaries are operational evidence only. The validator still needs to verify the actual signed CRL/OCSP response, responder authorization, certificate identifier, status, and freshness for the certificate under evaluation.

### 4. CCA technical policy and implementation guidelines

- CCA guidelines index: https://www.cca.gov.in/guidelines.html
- CCA-IOG Interoperability Guidelines for DSC v4.1 — 16 June 2026.
- CCA-CP X.509 Certificate Policy for India PKI v1.10 — 01 July 2025.
- CCA-IVG Identity Verification Guidelines v2.6 — 16 June 2026.
- CCA-SP PKCS#7 and CMS Signature Profile v1.0.
- CCA-OCSP OCSP Service Guidelines v1.1.
- CCA-TSG Time Stamping Services Guidelines v2.0.
- CCA-CADSCSUB Submission of certificates and CRLs.
- CCA-CAAC Audit Criteria for Certifying Authorities v1.7.

These are the policy sources to review before deciding acceptable certificate profiles, algorithms, policy OIDs, chain construction, revocation semantics and timestamp handling. The index confirms document titles/versions; implementation must be checked against the actual downloaded PDFs before claiming conformance.

### 5. pyHanko implementation and security references

- pyHanko signing/validation guide: https://github.com/MatthiasValvekens/pyHanko/blob/master/docs/lib-guide/signing.rst
- pyHanko validation API: https://docs.pyhanko.eu/en/stable/api-docs/pyhanko.sign.validation.html
- pyHanko validation security guidance: https://docs.pyhanko.eu/en/latest/lib-guide/validation/general-api.html
- pyHanko CLI validation configuration: https://github.com/MatthiasValvekens/pyHanko/blob/master/docs/cli-guide/config.rst

Implementation implications:
- Configure explicit document-signing trust roots; do not silently fall back to the host OS/TLS trust store.
- Treat PDF parsing and certificate validation as untrusted-input processing; enforce CPU, memory, time, file-size and concurrency budgets.
- Do not fetch arbitrary AIA, CRL or OCSP URLs supplied by an uploaded PDF. Keep network fetching disabled until a reviewed allowlist/egress design exists.
- CRL/OCSP evidence has validity windows. Historical signatures require an explicit retroactive-evidence policy; evidence retrieved today must not automatically prove a certificate was good at an earlier signing time.
- Separate PDF byte-range digest integrity, CMS signature verification, chain trust, revocation, timestamp trust and PDF revision/modification analysis.

## Required verification inventory before enabling trust

For each downloaded certificate:
1. Record source URL, retrieval date and original filename.
2. Record DER SHA-256 fingerprint, subject, issuer, serial, validity, basic constraints, key usage, SKI/AKI, certificate policies, EKU and AIA/CRL distribution points.
3. Verify self-signature for root candidates.
4. Obtain the CCA out-of-band thumbprint and compare exact bytes/fingerprint.
5. Verify issuer chain and ensure the root is approved for the intended document-signing use, not merely TLS.

For each CRL:
1. Verify DER/PEM parsing and CRL signature with the correct issuer key.
2. Check issuer DN, AKI, CRL number/delta indicators, issuing distribution point and certificate scope.
3. Enforce thisUpdate/nextUpdate and clock-skew rules.
4. Confirm the certificate serial is not revoked.
5. Store provenance and freshness metadata; reject stale, malformed, unsigned, wrong-issuer or out-of-scope CRLs.

For each OCSP response:
1. Use only issuer-advertised endpoints after issuer-chain validation and a strict egress allowlist.
2. Verify response signature, responder certificate authorization/delegation, CertID match, status and thisUpdate/nextUpdate/producedAt.
3. Reject unknown, malformed, stale or mismatched responses.
4. Never infer GOOD from an HTTP 200 response or a portal uptime summary.

## UIDAI e-Aadhaar signer chain investigation

A locally inspected user-provided e-Aadhaar PDF previously showed a signer identity resembling a UIDAI document signer and Poppler reported a valid signature while reporting that the issuer was not trusted. This is diagnostic context only, not proof of a trusted chain.

Before accepting this signer:
- Extract its actual embedded signer certificate and all embedded intermediates from a controlled, consented sample.
- Read the exact issuer DN, serial, SKI/AKI, policies, EKU and AIA/CRL URLs from that certificate.
- Determine which licensed CA issued that exact signer certificate. Do not assume the generic nCode 2022 Sub-CA listed in the repository is the issuer unless the DNs and signatures prove it.
- Retrieve the matching issuer certificates and revocation material from that CA's official repository.
- Verify every chain link cryptographically and apply the CCA policy profile.
- Do not commit the user's personal Aadhaar PDF or publish extracted identity data as a fixture.

## Current InfoJano implementation state (reviewed)

- pyHanko is used for PDF signature parsing and preliminary validation.
- `allow_fetching=False` is configured; this is the safe default until SSRF-safe fetching is implemented.
- Explicit CCA trust bundle and local CRL/OCSP directories are supported.
- Revocation evidence is supplied to pyHanko in hard-fail mode, but the API currently does not expose a verified per-certificate GOOD result.
- Trust bundle is not configured.
- Final verdict remains deliberately `indeterminate`; final-valid verdict is disabled.
- Render blueprint has `autoDeploy: false`; merging code does not deploy the backend.
- Current automated tests are mainly synthetic/mocked. They are not a real signed-PDF regression corpus.

## Release gates

Do not enable a final `Valid` verdict until all are true:
- Official root fingerprints are verified out-of-band and documented.
- Exact signer-to-CA chain is established and validated.
- CRL/OCSP verification, freshness, issuer matching and GOOD/REVOKED/UNKNOWN mapping are tested.
- Current-time and historical-time validation policies are explicit.
- Trusted timestamp validation and signer-reported time are kept distinct.
- PDF ByteRange, CMS signature, coverage, DocMDP and later incremental revisions are tested.
- Real signed PDF fixtures cover good, revoked, expired, unknown, stale evidence, altered bytes, bad chain, timestamps, multiple signatures, encryption and incremental updates.
- Resource limits, upload buffering/temp-file handling, rate limits, TLS, logging privacy, monitoring and deployment controls are reviewed.
- Production deployment is separately verified after the Render deployment is actually performed.

## Immediate next implementation tasks

1. Obtain CCA root files and their current CRLs from the official CCA root page; complete out-of-band thumbprint verification.
2. Obtain the exact nCode CA/Sub-CA certificates and CRLs from the nCode repository; match them to the signer certificate rather than relying on filenames.
3. Review and extract applicable requirements from CCA-IOG v4.1, CCA-CP v1.10, CCA-SP, CCA-OCSP and relevant CA CPS documents.
4. Implement a reviewed trust-material manifest and offline validation script that verifies fingerprints, certificate chain, CRL signatures and freshness before a bundle can be mounted.
5. Add per-certificate revocation-result reporting and deterministic tests using controlled test PKI fixtures.
6. Add real signed-PDF regression fixtures that contain no personal user documents.
7. Perform security and deployment review before changing the API from preliminary-only.

## Evidence limitation

During this research session, official pages and indexed repository/document listings were accessible, but direct network retrieval of certificate/CRL binary files was unavailable in the execution environment. No binary fingerprint, CRL signature, OCSP response or live certificate status is claimed as verified here. This is an explicit blocker, not a reason to fabricate or bypass trust verification.


## Additional primary-source findings (second research pass)

### Current RCAI CPS and policy index

CCA's CPS index currently identifies RCAI CPS version 4.6 and RCAI SSL CPS version 4.6, released 21 January 2026. This matters because the trust policy must be based on the current RCAI practice statement, not only on older CA chain-installation instructions.

Source: https://cca.gov.in/cps.html

### Certificate and CRL profile requirements

CCA's compliance page explicitly identifies certificate-profile and CRL-profile elements that a licensed CA CPS must describe, including certificate extensions and criticality, algorithm OIDs, name constraints, certificate policy OIDs, CRL versions and CRL entry extensions.

Source: https://cca.gov.in/compliance_to_relevant.html

### CA and Sub-CA hierarchy

The CCA-published nCode CPS describes the 2022 chain as (n)Code Solutions CA 2022 certified by CCA India 2022. It also describes Sub-CAs issuing end-entity certificates and states that the issuing CA signs its CRLs. Therefore, a document-signing certificate must be matched to the exact Sub-CA/CA path in its own issuer DN and cryptographic signatures; the mere presence of a similarly named 2022 certificate is insufficient.

Source: https://www.cca.gov.in/sites/files/pdf/Licensed-CA/nCode%20_4.1.1_signed.pdf

### OCSP responder certificate profile

The CCA interoperability profile describes the OCSP responder certificate as a distinct certificate purpose, including the OCSP Signing EKU (1.3.6.1.5.5.7.3.9) and OCSP no-check extension where applicable. The validator must verify responder authorization and must not treat any certificate or HTTP response as a trusted OCSP responder response.

Source: https://cca.gov.in/sites/files/pdf/guidelines/CCA-IOG.pdf

### Long-term signature verification

CCA FAQ guidance says a verifier needs the signer certificate and complete issuer chain up to the root. It also explains that long-term verification requires issuer certificates and CRLs to be retained, and recommends archival signature formats (PAdES/CAdES/XAdES) for long-term preservation. OCSP responses captured at signing time may be an alternative to embedding large CRLs.

Sources:
- https://www.cca.gov.in/faq.html
- https://cca.gov.in/faq.html

### Statutory signature-verification context

The Digital Signature (End Entity) Rules, 2015 describe verification of the signature by recomputing the hash and checking the public-key signature, and set out long-term validation concepts involving timestamps and the signed data, certificates and revocation information. This reinforces the need to keep signature integrity, certificate trust, revocation and timestamp validation as separate report dimensions.

Source: https://indiacode.ecourtsindia.com/rules/digital-signature-end-entity-rules-2015-1069ca1c/

## Second-pass status

This pass adds authoritative policy and hierarchy detail, but it does not change the binary-evidence limitation: certificate/CRL bytes could not be fetched in this execution environment, and no certificate fingerprint, CRL signature, OCSP response or signer-specific chain has been verified. The implementation remains fail-closed.


## Third research pass — India Trust Anchor portal

### Official CCA-operated public trust repository surfaced

The CCA's public India Trust Anchor portal is indexed at:

- https://indiapki.cca.gov.in/

Its public landing page describes itself as a repository for root certificates, approved CAs, CRLs, CPS documents, policy OIDs, audit status and certificate problem reporting, and identifies itself as operated under the Controller of Certifying Authorities, MeitY, Government of India.

**Important access limitation:** the portal's landing page was visible in the search index, but direct page retrieval failed in this execution environment. No repository download endpoint, certificate file, CRL file, API contract, or cryptographic bytes could be inspected. Therefore this portal is now a priority official source for operator-side retrieval, but it is not yet a verified trust-material source for this build.

The existing CCA root-certificate page remains the directly readable primary source for the current root names and validity periods. It explicitly provides the official out-of-band thumbprint process through `verifyroot@cca.gov.in`. The CCA service page separately states that RCAI CRLs are published and describes the OCSP service at `ocvs.gov.in`.

### Updated acquisition order

1. Inspect the India Trust Anchor portal manually in a normal browser and identify its repository download links/API and published metadata.
2. Download CCA India 2022 and CCA India 2022 SPL root certificates only from an official CCA-controlled endpoint; obtain their thumbprints through the CCA out-of-band channel and compare exact DER bytes.
3. Obtain the matching RCAI CRLs and verify issuer, signature, AKI, CRL number, scope and freshness.
4. Obtain the exact issuer CA/Sub-CA chain and revocation evidence for each signer from the issuing CA's official repository; do not assume nCode solely from a display name.
5. Record source URL, retrieval time, byte SHA-256, certificate/CRL metadata and validation results in a reviewed manifest before mounting any trust bundle.

Sources:
- https://indiapki.cca.gov.in/
- https://cca.gov.in/root_certificate.html
- https://cca.gov.in/root_ca_faq.html
- https://cca.gov.in/services.html

## Third-pass status

The official portal discovery improves the source-acquisition path, but does not change the release gate. No root or issuer certificate bytes, CRL signatures, OCSP responses, or signer-specific chain have been verified in this session. Keep final-valid verdict disabled and deployment unchanged.


## Fourth research pass — current CCA CA directory and IOG 4.1

The current CCA-controlled directory page at https://cca.gov.in/display_cert2022.php lists valid RCAI 2022 CA certificates, including (n)Code Solutions CA 2022, alongside SafeScrypt, e-Mudhra, RajComp, Verasys, XtraTrust, IDRBT, IDSign, PantaSign, Capricorn, ProDigiSign, SignX, C-DAC and others. This is the authoritative CA-issued certificate directory to use when building broad India PKI coverage; do not install only the nCode chain and claim support for every Indian DSC.

The CCA page exposes an explicit download link for the nCode Solutions CA 2022 certificate. The current IOG 4.1 PDF (16 June 2026) confirms the hierarchy model, permits a CA/Sub-CA structure with one Sub-CA level, requires CA key usage for keyCertSign and cRLSign, and requires path validation to consider issuer/subject matching, certificate signatures, validity, revocation and certificate-policy intersection. The current guideline also contains dedicated profiles for OCSP responders, document signers, timestamp authorities and CRLs.

Sources:
- https://cca.gov.in/display_cert2022.php
- https://cca.gov.in/sites/files/pdf/guidelines/CCA-IOG.pdf
- https://cca.gov.in/root_certificate.html
- https://www.ncodesolutions.com/repository.php

Acquisition caveat remains: the CCA listing exposes a downloadable CA certificate URL, but the execution environment cannot resolve external DNS to retrieve binary objects. The CCA root page's certificate/CRL icons are image links in the parsed page rather than exposed binary download links. The nCode repository listing is readable in search indexing, but direct repository and CRL binary downloads also fail in this environment. Therefore the exact current CA/root/CRL bytes and fingerprints are not yet verified.

The CCA-IOG 4.1 path validation text is the normative implementation reference; the earlier IOG 2.1 excerpt in search results must not be treated as the current policy. No code should promote CRL or OCSP evidence to GOOD until issuer identity, signature, responder authorization, CertID/serial match, scope and freshness have been validated.



## Fifth research and QA pass — 16 December 2026

### Exact official CA download route recovered

The CCA's current RCAI 2022 directory exposes the nCode CA certificate download link. The exact URL returned by the CCA page's Download link is:

`https://cca.gov.in/cca/sites/default/files/files/nCode%20Solutions%20CA%202022.cer`

This is an official CCA-controlled URL, not an inferred filename. The CCA page lists nCode Solutions CA 2022 among current RCAI 2022 licensed CA certificates. The direct binary request could not be completed from this execution environment because external DNS resolution fails; the certificate bytes and DER SHA-256 therefore remain unverified.

The nCode official repository lists the corresponding CA Services 2022 set: CCA India certificate and CRL, nCode CA certificate and CRL, and nCode Sub-CA certificate and CRL. Its CA installation manual explicitly identifies the three-certificate chain as CCA India 2022 → nCode CA 2022 → nCode Sub-CA 2022. This is a candidate chain only: it must be matched to each PDF signer's actual issuer DN and signature, not assumed for all Indian DSCs.

Official nCode FAQ publishes the Sub-CA CRL endpoint:
`https://www.ncodesolutions.com/repository/ncodeca22subca1.crl`
The endpoint is documented by the CA, but the CRL bytes could not be fetched here, so issuer signature, CRL number, AKI, thisUpdate/nextUpdate and revocation entries have not been checked.

### CCA operational monitoring source

The CCA CA Monitoring Portal is available at `https://camonitor.ocvs.gov.in/`. It publishes OCSP and CRL summary/log views, including CA name, check time, status, response time, CRL validity interval, size and revoked-entry count. The portal is an operational monitoring aid; its status labels do not replace local cryptographic verification of the signed CRL or OCSP response and exact certificate serial/CertID.

CCA's services page states that RCAI publishes CRLs for certificates issued to licensed CAs, updates after valid revocation requests and at least monthly, and provides its OCSP service through `ocvs.gov.in`. This RCAI OCSP service is for CA certificates issued by RCAI; it must not be mistaken for an OCSP responder for every end-entity signer certificate. End-entity revocation must use the actual issuing CA's AIA/OCSP or CRL information.

### pyHanko validation and security reference

The pyHanko validation documentation confirms that a `ValidationContext` supplies trust roots and revocation evidence, and that contexts are stateful. It also warns that certificate validation can cause outbound requests to certificate-controlled endpoints; live fetching is disabled by default. The implementation's current `allow_fetching=False` posture is retained. The same documentation describes resource-exhaustion risks when parsing untrusted PDFs and recommends CPU/memory isolation.

Reference: https://docs.pyhanko.eu/en/v0.37.0/lib-guide/validation/general-api.html

### Local real-PDF smoke-test observations (private files, not committed)

A local-only smoke test was run with Poppler `pdfsig` against already available signed PDF samples. No sample PDF, signer identity, personal details or certificate data were copied into the repository.

- Sample A: one embedded signature; Poppler reported the cryptographic signature as valid but the signing certificate as expired. Expected policy outcome: signature integrity may pass, but current trust/finality must not pass solely on that result.
- Sample B: one embedded signature; Poppler reported the signature as invalid. Expected policy outcome: cryptographic failure.
- The encrypted e-Aadhaar sample could not be inspected by `pdfsig` without its password and was not password-guessed or modified.

These are independent Poppler smoke-test observations, not pyHanko backend regression tests and not official trust determinations. They do not satisfy the full real-PDF regression gate. A dedicated privacy-safe, independently licensed test corpus is still required to exercise pyHanko's result fields and all trust/revocation/timestamp cases.

### Fifth-pass outcome and remaining blockers

Research has recovered the exact official nCode CA certificate URL, the official nCode Sub-CA CRL endpoint, the official CA chain listing/manual, and the CCA monitoring portal. Local real-PDF smoke testing confirmed both a valid-signature/expired-certificate case and an invalid-signature case using Poppler.

Still not completed:
1. Download and inspect actual CCA root, nCode CA/Sub-CA certificates and matching CRLs; obtain CCA out-of-band root thumbprints and compare exact DER SHA-256 fingerprints.
2. Validate complete RFC 5280 paths, certificate policy/EKU/key usage, CRL distribution-point scope and delta/indirect CRLs, and authorized OCSP responses with serial/CertID and freshness checks.
3. Run the real-PDF corpus through the actual pyHanko backend and assert its structured results.
4. Complete the production security review (including multipart spool cleanup, tmpfs, proxy buffering/body limits, rate limiting, parser resource limits, TLS, logging and monitoring) and only then approve Render deployment.

The environment still cannot resolve external DNS for binary retrieval. No actual trust material has been installed, no root pin has been accepted from third-party fingerprint listings, no CRL/OCSP status has been promoted to GOOD, and final Valid remains disabled.
