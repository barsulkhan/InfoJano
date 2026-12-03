# InfoJano Photo Print Studio browser QA

This isolated Playwright suite tests only `photo-print-studio.html`. It does not modify or exercise the protected ID Card Print Studio, Voter ID, Digital Ration Card, Aadhaar, Ayushman or existing Studio workflows.

## Run locally

From this directory:

```sh
npm install
npx playwright install chromium
npm test
```

The Playwright web server starts Python's static server at the repository root on port 4175.

## Coverage

- Initial workspace and disabled export state
- Local image upload and per-photo copy count
- Photo size, zoom/crop, brightness, contrast and rotation controls
- Paper presets and custom dimensions
- JPEG download and 300 DPI JFIF density metadata
- Desktop and Pixel 7 Chromium viewport checks
- No remote non-GET request while importing/editing a customer photo
- Empty-sheet export state after removing the photo

## Limits

Browser automation does not establish physical printer scale accuracy, color fidelity, driver behavior, real-world paper margins or production printer compatibility. Verify PDF output dimensions and print at Actual Size / 100% on a real studio printer before release. This suite also does not certify every PDF reader or printer driver.

## Scope guard

- Keep dependencies and Playwright configuration isolated under `qa/photo-print-studio/`.
- Do not add a production website dependency.
- Do not modify other studio tools or workflows.
