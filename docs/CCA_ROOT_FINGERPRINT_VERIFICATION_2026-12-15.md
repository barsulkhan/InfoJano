# CCA Root Fingerprint Verification — Research Record

Date checked: 15 December 2026
Repository status: research note only; no trust anchor has been activated.

## Official CCA findings

The CCA Root Certificate page lists:
- CCA India 2022 — valid 02 February 2022 to 02 February 2042.
- CCA India 2022 SPL — valid 20 September 2022 to 20 September 2042.

The same CCA page explicitly directs relying parties to obtain root-certificate thumbprints through out-of-band verification by emailing verifyroot@cca.gov.in. CCA's Root CA FAQ explains that the response provides the thumbprint automatically.

CCA's FAQ on signature verification says that verification requires the signer certificate and the complete issuer chain up to the root. It also states that issuer certificates and CRLs are required for verification, including long-term verification considerations.

Official sources:
- https://www.cca.gov.in/root_certificate.html
- https://cca.gov.in/index.php/root_ca_faq.html
- https://www.cca.gov.in/faq.html
- https://cca.gov.in/index.php/signature_verification.html
- https://cca.gov.in/services.html
- https://indiapki.cca.gov.in/

## Third-party fingerprint leads — NOT approved trust data

Public certificate-transparency/reference sites currently report these SHA-256 certificate fingerprints:
- CCA India 2022: 9A3FD3176798E842DDCB12C262F11CFACCA70A8B84C6EA6FDA30842A95A94CD8
- CCA India 2022 SPL: B724689B79B2EF9421EF8F5CC733EB093851B170EE715177005A09F226D8C91A

These values are recorded only as comparison leads. They are not CCA out-of-band confirmation, have not been independently computed from the official downloaded DER/PEM files in this task, and MUST NOT be copied into an allowlist or used to activate trust. Obtain the thumbprints directly from CCA and compare them byte-for-byte against the official downloaded certificates.

Reference leads:
- https://radar.cloudflare.com/certificate-transparency/ca/9A3FD3176798E842DDCB12C262F11CFACCA70A8B84C6EA6FDA30842A95A94CD8
- https://radar.cloudflare.com/certificate-transparency/ca/B724689B79B2EF9421EF8F5CC733EB093851B170EE715177005A09F226D8C91A

## CCA confirmation request

To: verifyroot@cca.gov.in
Subject: Request for Out-of-Band SHA-256 Thumbprints — CCA India 2022 Root Certificates

Dear CCA Root Certificate Verification Team,

Please provide the official out-of-band thumbprints (preferably SHA-256, and SHA-1 if available) for the following currently listed root certificates:

1. CCA India 2022
2. CCA India 2022 SPL

Please also confirm the authoritative download locations and the latest applicable Root CA CRL locations for these roots.

The thumbprints will be compared against certificate files downloaded directly from the official CCA website before any trust configuration is enabled.

Regards,
InfoJano PDF Signature Validator Team

## Implementation decision

- Do not add either root certificate to the repository or production trust bundle yet.
- Do not enable final-valid verdicts.
- Do not mark revocation GOOD merely because a CRL/OCSP file exists.
- Keep remote fetching disabled; never follow arbitrary certificate URLs embedded in user PDFs.
- After CCA replies: download the official certificates, compute SHA-256 locally, compare exact fingerprints, inspect subject/issuer/serial/validity/basic constraints/key usage, record provenance and approval scope, then separately validate issuer-chain and CRL/OCSP signatures/freshness.
- Only after independent review and real signed-PDF tests should a reviewed, read-only trust bundle be provisioned outside Git.

## Current result

Official root names and validity periods are confirmed from CCA's public page. The authoritative out-of-band thumbprints and actual root/issuer revocation evidence remain pending. The validator must remain preliminary-only and fail closed.
