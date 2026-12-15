# India CCA Trust Store — Not Yet Configured

**Current state (15 December 2026): no certificate files are bundled. Preliminary cryptographic inspection may run without the CCA trust bundle, but certificate trust is reported as `not_configured` and the final verdict remains `indeterminate`. No final Valid result is possible.

## Official CCA repository facts checked on 15 December 2026

The official CCA Root Certificate page lists these as existing roots:

| Root | Validity shown by CCA | Handling |
|---|---|---|
| CCA India 2022 | 02 February 2022 – 02 February 2042 | Candidate trust anchor; fingerprint must be confirmed out-of-band |
| CCA India 2022 SPL | 20 September 2022 – 20 September 2042 | Separate candidate trust anchor; fingerprint must be confirmed out-of-band |

CCA also lists CCA India 2015 SPL (expired 29 January 2025), CCA India 2014 (expired 05 March 2024), and older roots as expired. Do not automatically trust expired roots. Historical signature-time validation requires a separately reviewed policy and trustworthy signing-time evidence.

Official references:
- https://www.cca.gov.in/root_certificate.html
- https://cca.gov.in/index.php/root_ca_faq.html
- https://cca.gov.in/index.php/signature_verification.html
- https://cca.gov.in/services.html
- https://cca.gov.in/guidelines.html

## Required verification and installation

1. Download candidate root certificate files only from the official CCA root certificate page.
2. Obtain the root thumbprints through the CCA out-of-band verification process (CCA publishes `verifyroot@cca.gov.in` for this purpose). Do not treat a fingerprint copied from a third-party website or a TLS trust store as authoritative.
3. Compare SHA-256 fingerprints exactly and record the CCA response, verification date, source URL, certificate subject, issuer, serial, validity dates and SHA-256 fingerprint.
4. Review CCA-IOG v4.1 (16 June 2026), CCA Certificate Policy v1.10 (01 July 2025), relevant CA CPS documents and the signature verification rules before deciding which CA/sub-CA chains and historical roots to trust.
5. Obtain issuer certificates and signed CRLs from authoritative CCA/issuing-CA repositories. CCA states that signer certificate and the complete issuer chain to the root are required. CCA also publishes CRL and OCSP services.
6. Design revocation checking with strict SSRF protections: allowlisted CCA/CA endpoints, HTTPS where available, redirect restrictions, DNS/IP validation, private/link-local IP blocking, response-size and timeout limits, caching, freshness enforcement, and audit metadata. Never fetch arbitrary AIA/CRL/OCSP URLs from an uploaded PDF directly.
7. Define how the verifier evaluates current-time validity versus signing-time validity, trusted timestamps, PDF revision coverage, later incremental updates, and long-term archival evidence.
8. Store the reviewed public certificate bundle and CRL cache outside the repository, mounted read-only. Never store private keys.
9. Maintain a versioned manifest with fingerprint, provenance, review date, expiry and approved policy scope. Review root/CA changes regularly.

## Manifest template

Create a reviewed manifest outside Git and fill it only after out-of-band verification:

| Field | Value |
|---|---|
| CCA India 2022 SHA-256 | Pending official out-of-band confirmation |
| CCA India 2022 SPL SHA-256 | Pending official out-of-band confirmation |
| CCA verification response reference/date | Pending |
| Bundle version/reviewed by | Pending |
| Included issuing CA/sub-CA certificates | Pending inventory |
| CRL/OCSP policy and freshness limits | Pending policy review |
| Historical root policy | Pending legal/technical review |

## Fail-closed rule

Until the above process is complete:
- Keep the trust bundle absent.
- API health reports `preliminary_only` and explicitly disables final-valid verdicts.
- The current API may return preliminary signature-integrity details, but certificate trust is `not_configured`, revocation is `not_checked`, and final status remains `indeterminate`. It must never be presented as Valid.
- The frontend API URL remains blank.
- No “Signature Valid” result may be issued.
