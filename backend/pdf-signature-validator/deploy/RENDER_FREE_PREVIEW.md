# Render Free Preview — PDF Signature Validator

**Purpose:** temporary development smoke-test only. This is not production hosting and must not be connected to the InfoJano frontend.

## Prepared configuration

The repository-root `render.yaml` defines one Docker web service:
- Name: `infojano-pdf-signature-validator-dev`
- Plan: Free
- Region: Singapore
- Dockerfile: `backend/pdf-signature-validator/Dockerfile`
- Health check: `/health`
- Auto deploy: disabled
- CORS: only `https://infojano.com`
- Upload limit: 20 MiB
- No CCA trust bundle is configured intentionally.

The service uses the Render-provided `PORT` variable. The API should report preliminary-only mode without a trust bundle. It must never issue a final Valid verdict in this configuration.

## Before creating the service

1. Create/sign in to a Render account and connect the GitHub account that can access `barsulkhan/InfoJano`.
2. In Render, choose **New → Blueprint** and select the InfoJano repository.
3. Select branch `planning/pdf-signature-validator` if the Blueprint flow permits choosing a branch; otherwise do not deploy from the default branch.
4. Review the detected `render.yaml`. Confirm the service is named `infojano-pdf-signature-validator-dev`, plan is **Free**, and no paid resources or payment method are requested.
5. Do not add a CCA bundle, secret, custom domain, or frontend API URL.
6. Because `autoDeploy: false`, create/review the service first. Do not trigger the first deployment until the owner explicitly approves it.

## Smoke-test checklist after an approved deployment

- Open `/health`; expected state is preliminary-only, certificate trust disabled, final-valid verdict disabled.
- Confirm HTTPS is active.
- Confirm `/docs` and `/openapi.json` are not exposed.
- Confirm CORS rejects unapproved origins.
- Test empty, malformed, oversized, unsigned and synthetic signed PDFs.
- Check logs do not contain PDF contents, filenames, signer identities or uploaded bytes.
- Confirm no persistent disk/database/storage is attached and no uploaded file is retained after request completion.
- Measure cold start, peak memory and parser time. Free Render has limited resources; an OOM or slow cold start means this preview is unsuitable even for the intended test.
- Remove the test service when testing is complete if it is no longer needed.

## Free-tier constraints

Render Free web services spin down after 15 minutes without inbound traffic, and waking can take about a minute. The filesystem is ephemeral; files are lost on restart, redeploy or spin-down. Free instances may restart at any time and are not intended for production. Free compute has limited memory/CPU and no persistent disk.

## Security/release blockers

Do not use real sensitive citizen documents on this public preview. Do not connect the InfoJano UI or announce the validator as available. The current backend uses Starlette's spooled upload handling; this hosting configuration does not provide the dedicated size-limited tmpfs demonstrated by the hardened Compose example. Confirm request-body buffering, temporary-file cleanup, memory use, timeouts, concurrency and abuse/rate controls before allowing public uploads.

A verified CCA trust bundle, CCA policy implementation, safe revocation retrieval, timestamp and historical validation, representative test corpus, security review and production-grade hosting remain mandatory before any final trust verdict or production release.
