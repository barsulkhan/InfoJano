# InfoJano tool regression browser QA

This suite is isolated from `qa/browser/`, which remains dedicated to Social QR only. It does not modify website runtime code.

## Run locally

```sh
cd qa/tool-regression
npm install
npx playwright install chromium
npm test
```

The suite serves the repository root on port 4174 and runs on Chromium desktop and Pixel 7 mobile emulation.

## Current coverage

- Normal QR: generate a link QR, decode the downloaded PNG pixels, and verify the exact payload; exercise blank-input validation, selected content modes and a structured UPI payment payload.
- UPI landing page: verify the primary CTA opens Normal QR with the UPI mode selected. This is a routing/entry-flow test, not a payment transaction or bank-app test.
- Image Resizer: upload a generated local PNG, resize to exact dimensions, download the output and verify PNG dimensions.
- Percentage Calculator: verify percentage-of, percentage-change and decimal conversion calculations plus invalid zero-denominator handling.
- Discount Calculator: verify discount amount/sale price, reverse sale-price mode, invalid input and Smart Shopping offer comparison output.
- GST Calculator: verify inclusive/exclusive tax breakdown and negative-price validation.
- Savings Calculator: verify zero-return contributions and duration validation.
- Image Compressor: verify upload, advanced pixel resizing, compressed output and download dimensions.
- Document Studio: verify page creation, page count, preview, page settings and zoom.
- QR Scanner: pass a downloaded PNG from the Normal QR Maker into the image scanner, verify the exact decoded URL and confirm copy / QR-generator actions enable; also verify the empty-result state.
- Social QR Maker: verify profile URL normalization, cross-platform URL rejection, required-input validation, multi-platform Social Link Hub payload and Link-in-Bio page data.
- PDF Page Extractor: verify selected-page extraction, output page count, invalid out-of-range selection, and disabled export state.
- PDF to JPG: create a two-page PDF fixture, convert only the selected page, validate the JPG signature and pixel dimensions, and reject out-of-range selections.
- Barcode Scanner landing page: verify core routes and user-facing limitations.

## Boundaries

- Normal QR and Social QR are separate tools; this suite tests only `qr-maker.html` and its UPI landing-page entry.
- No payment is initiated, UPI IDs are not verified, and no bank/UPI app is connected.
- Image processing is tested with small synthetic images; Image Compressor also checks non-image and corrupt-image rejection. This does not cover every browser codec, large file or physical device.
- Desktop/mobile emulation is not a physical phone camera test or a full screen-reader audit.
- CI results must be reported from actual workflow runs. Do not infer test counts from run status alone.


## Verified CI result

- GitHub Actions run #3: https://github.com/barsulkhan/InfoJano/actions/runs/44146546297
- Result: **20 passed, 0 failed** across Chromium desktop and Pixel 7 mobile emulation.
- The earlier failures were test-harness issues: the QR preview selector did not match its actual alt text, the Image Resizer test needed to disable the default aspect-ratio lock for exact dimensions, and the QR download locator needed to target the PNG link specifically.
- These fixes are confined to this QA test suite. No website runtime files were changed.
- This result verifies the current PR branch in CI; it does not mean the PR is merged or deployed.


### All-page route smoke check
- The browser suite requests all 117 website HTML pages at the time this suite was added, excluding the Google Search Console ownership-verification file and verifies a successful HTTP response and non-empty document title without loading each page's external resources.
- This route smoke check is not a substitute for feature-level tests; tool-specific calculations, uploads, exports, camera behavior and print/crop workflows need dedicated tests where appropriate.

### Additional calculator coverage
- Unit Converter: length conversion and invalid numeric input.
- Tip Calculator: basic tip split, tax-inclusive tip basis, custom weighted shares and per-person rounding difference.
- Text Counter: words, characters and paragraphs.
- Time Calculator: overnight time difference with a break.
- Number to Words: numeric input conversion, Indian/International grouping, INR cheque decimals, Roman numeral bounds and bulk error handling.
- Words to Number: reverse English phrase parsing, Indian digit grouping, negative/decimal input, INR cheque formatting and unsupported-word feedback; the satellite page's noindex directive is asserted.
- Date Difference: known date-pair calculation.
- Work Hours: default shift and unpaid-break summary.

- CI now syntax-checks inline JavaScript blocks across all root HTML pages before running browser tests. This is intended to catch parser-breaking script-tag mistakes, including accidental `</script>` termination.

- EMI Calculator: zero-interest monthly instalment and invalid loan amount validation.

- Loan Interest Calculator: simple-interest result and negative-principal validation.

- Image to PDF: single-image PDF signature check plus two-image upload, downloadable PDF and parsed two-page output validation.
- PDF to JPG: conversion and ZIP actions remain disabled until a PDF is loaded.

- QR Scanner: decode a real QR PNG generated by the InfoJano QR Maker and verify result actions enable.
- PDF Page Extractor: create a two-page PDF fixture, extract page 2 and verify the downloaded PDF contains exactly one page.
- PDF to JPG: create a two-page PDF fixture, convert page 2 at 72 DPI, verify the JPG file signature and 200 × 200 pixel dimensions; invalid page selection is rejected.
- Image Compressor: verify unsupported non-image and corrupt image files are rejected with clear feedback, preview/download stay hidden.

- Document Studio: PNG/JPEG image export downloads are checked for file signatures; PDF action is checked for opening the browser print-to-PDF flow.
- Barcode decoding fallback: verifies the scanner UI displays a value returned by its ZXing multi-format decoder integration (decoder itself is stubbed in this integration test).
