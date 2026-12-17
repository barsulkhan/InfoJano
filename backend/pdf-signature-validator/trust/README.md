# India CCA Trust Store — Development Configuration

**Current state (17 December 2026):** the CCA India 2022 standard document-signing root is bundled as `cca-trust-bundle.pem`. Its DER SHA-256 fingerprint is:

`9A3FD3176798E842DDCB12C262F11CFACCA70A8B84C6EA6FDA30842A95A94CD8`

This fingerprint was confirmed by the project owner against the CCA email. The separate CCA India 2022 SPL root is intentionally excluded from this generic nCode document-signing chain. The API remains **preliminary_only** and must never issue a final `Valid` verdict.

## CCA root handling

| Root | Validity shown by CCA | Handling |
|---|---|---|
| CCA India 2022 | 02 February 2022 – 02 February 2042 | Bundled standard document-signing root; fingerprint confirmed |
| CCA India 2022 SPL | 20 September 2022 – 20 September 2042 | Excluded from this generic nCode chain |

CCA also lists older expired roots. Do not automatically trust expired roots. Historical signature-time validation requires a separately reviewed policy and trustworthy signing-time evidence.

Official references:
- https://www.cca.gov.in/root_certificate.html
- https://cca.gov.in/index.php/root_ca_faq.html
- https://cca.gov.in/index.php/signature_verification.html
- https://cca.gov.in/services.html
- https://cca.gov.in/guidelines.html

## Render runtime files still requiring live verification

The application is configured to read the following Render Secret Files:

- `/etc/secrets/cca-intermediates.pem` — chain-building certificates only; passed as `other_certs`, never trust anchors.
- `/etc/secrets/cca-india-2022.crl`
- `/etc/secrets/ncode-ca-2022.crl`
- `/etc/secrets/ncode-dsc-subca-2022.crl`
- `/etc/secrets/ncode-esign-subca-2024.crl`

The three NCode CRLs previously inspected have nextUpdate dates on 22 December 2026 and must be refreshed before expiry. The CCA CRL nextUpdate recorded in the prior review is 15 January 2027. These dates are not proof that the files currently mounted in Render are the same files; check the live health counts and verify each CRL's issuer scope, signature and freshness.

The bundled root is copied into the Docker image at `/app/trust/cca-trust-bundle.pem`; it is not expected as a Render Secret File.

## Remaining release gates

1. Verify live `/health` on Render and confirm the intermediate and four CRL files are actually loaded.
2. Verify each CRL signature, issuer scope and nextUpdate against the relevant issuing CA; refresh the three NCode CRLs before 22 December 2026.
3. Test real signed-PDF fixtures covering valid, revoked, expired, wrong-issuer, stale/missing CRL, timestamp and multiple-signature cases.
4. Review CCA-IOG v4.1 (16 June 2026), CCA Certificate Policy v1.10 (01 July 2025), relevant CA CPS documents, signing-time policy, PDF revision coverage and long-term archival evidence.
5. Keep network fetching disabled until an SSRF-safe allowlisted retrieval design is reviewed. Never fetch arbitrary AIA/CRL/OCSP URLs from uploaded PDFs.

## Fail-closed rule

- Health status stays `preliminary_only`.
- `final_valid_verdict_enabled` stays `false`.
- Revocation status is not promoted to `good` merely because CRL files exist or parse.
- Missing, stale, unrelated or insufficient revocation evidence must not be treated as good.
- Do not connect the public frontend, submit sensitive citizen PDFs, or present any result as an official/legal statement until the release gates and independent review are complete.
