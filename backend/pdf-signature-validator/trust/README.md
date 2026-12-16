# India CCA Trust Store — Reviewed Materials, Runtime Activation Pending

**Current state (16 December 2026):** the CCA India 2022 standard root certificate is bundled at `cca-trust-bundle.pem`. Its SHA-256 fingerprint is `9a3fd3176798e842ddcb12c262f11cfacca70a8b84c6ea6fda30842a95a94cd8`; the user confirmed that this exactly matches the thumbprint returned in the CCA email. The root self-signature and supplied standard-root CRL signature were verified locally.

The supplied nCode CA 2022, DSC Sub-CA 2022, eSign Sub-CA 2024 certificates and their issuer-specific CRLs were also parsed and their certificate/CRL signatures checked locally. Their exact chain mapping and fingerprints are recorded in the project handoff/roadmap. Runtime still requires the matching read-only intermediate bundle and fresh CRL files to be mounted at the configured paths. The API remains preliminary-only and no final Valid verdict is enabled.

The CCA India 2022 SPL root is intentionally **not** included in this generic document-signing trust bundle: it is a separate trust hierarchy and must only be enabled for a supported certificate purpose and signer chain. The nCode 2022 chain belongs under CCA India 2022 standard root, not SPL.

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
| CCA India 2022 SHA-256 | `9a3fd3176798e842ddcb12c262f11cfacca70a8b84c6ea6fda30842a95a94cd8` — user-confirmed CCA email match |
| CCA India 2022 SPL SHA-256 | `b724689b79b2ef9421ef8f5cc733eb093851b170ee715177005a09f226d8c91a` — user-confirmed CCA email match; not enabled for generic document signing |
| CCA verification response reference/date | User confirms matching email thumbprints; email body not archived in repository |
| Bundle version/reviewed by | Pending |
| Included issuing CA/sub-CA certificates | nCode CA 2022, nCode DSC Sub-CA 2022, nCode eSign Sub-CA 2024 inspected; runtime intermediate bundle mount pending |
| CRL/OCSP policy and freshness limits | Local CRL signature/freshness checks implemented; live refresh and policy review pending |
| Historical root policy | Pending legal/technical review |

## Fail-closed rule

Until the above process is complete:
- Do not activate trust unless the reviewed root, intermediate bundle and current issuer-specific CRLs are all mounted and pass startup validation.
- API health reports `preliminary_only` and explicitly disables final-valid verdicts.
- The current API may return preliminary signature-integrity details, but certificate trust is `not_configured`, revocation is `not_checked`, and final status remains `indeterminate`. It must never be presented as Valid.
- The frontend is connected to the preliminary API; its UI must continue to show unknown/indeterminate outcomes as not verified.
- No “Signature Valid” result may be issued.
