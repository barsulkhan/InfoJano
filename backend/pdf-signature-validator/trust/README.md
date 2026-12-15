# CCA Trust Store — Not Yet Configured

This directory intentionally contains no certificates.

Before enabling validation:
1. Obtain the current RCAI root and relevant CA certificates directly from official CCA India sources.
2. Verify root fingerprints out-of-band using an independently published official source.
3. Document certificate subject, issuer, serial, SHA-256 fingerprint, validity, source URL, retrieval date and trust-policy decision.
4. Review historic roots and signing-time validation policy separately; do not trust expired roots automatically.
5. Build a PEM bundle outside the public repository and mount it read-only into the API container at the configured path.
6. Never download arbitrary certificate URLs supplied by an uploaded PDF.
7. Keep trust-bundle provenance and update logs, but never put private keys in this directory.

Until a reviewed bundle is installed, the API must return HTTP 503 and must not issue a validity verdict.
