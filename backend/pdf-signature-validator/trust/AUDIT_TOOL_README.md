# Offline trust-material audit

This utility performs a limited, offline preflight on operator-supplied certificate
and CRL files. It never downloads material and never trusts a root merely because
it appears in a repository listing.

## Run

```bash
python trust/audit_trust_material.py \
  --manifest trust/trust-manifest.example.json \
  --certs-dir trust/certs \
  --crls-dir trust/crls
```

The manifest must contain SHA-256 fingerprints authenticated out-of-band with
CCA. An empty pin list intentionally fails. Place the complete set of issuer
certificates needed to verify the CRL signatures in `--certs-dir`; for each CRL,
the tool requires exactly one matching issuer subject, verifies the CRL signature,
and checks `thisUpdate` / `nextUpdate`.

A passing result is **not** a production trust approval. This first version does
not implement full RFC 5280 path building, CRL distribution-point scope, delta or
indirect CRLs, OCSP, certificate policy processing, signer-specific chain
validation, or PDF signature validation. Review the limitations in the JSON
output and the main validator release gates before deployment.
