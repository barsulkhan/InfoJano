# Runtime CRL mount

This directory is intentionally empty in source control. Mount only the reviewed, issuer-specific DER CRLs as read-only files ending in `.crl` or `.der`.

Required for the supplied nCode 2022 chain:
- CCA India 2022 standard-root CRL (issuer: CCA India 2022)
- nCode CA 2022 CRL (issuer: (n)Code Solutions CA 2022)
- DSC Sub-CA 2022 CRL (issuer: (n)Code Solutions Sub-CA for DSC 2022), for DSC signer paths
- eSign Sub-CA 2024 CRL (issuer: (n)Code Solutions sub-CA for eSign 2024), for eSign signer paths

Do not mix a CRL from a different issuer, do not include the SPL root CRL as a substitute, and do not treat an expired CRL as good. The validator fails closed when a path certificate has no unique current verified issuer CRL. Refresh these files through a controlled process and restart/reload the service after replacement.

The uploaded CRLs were inspected locally on 16 December 2026. The DSC Sub-CA CRL contains 4,870 revoked serials; do not replace it with a smaller or empty CRL. No user PDF or personal data belongs in this directory.
