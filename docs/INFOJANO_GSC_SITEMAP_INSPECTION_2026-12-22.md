# InfoJano Google Search Console Sitemap Inspection — 2026-12-22

## Scope and method

- Search Console property: `sc-domain:infojano.com`
- Sitemap inspected: `https://infojano.com/sitemap.xml`
- Sitemap source contains 82 canonical-domain URLs.
- Each sitemap URL was checked with Google Search Console URL Inspection.
- This is an inspection snapshot, not a request-indexing action. URL Inspection does not submit indexing requests.

## Sitemap status

- One sitemap is registered.
- Last downloaded by Google: 2026-12-20.
- Sitemap errors: 0.
- Sitemap warnings: 0.

## URL Inspection summary

| Status | URLs | Count |
|---|---|---:|
| Submitted and indexed | 62 | 62 |
| Duplicate — Google chose a different canonical | 12 | 12 |
| Crawled — currently not indexed | 4 | 4 |
| URL unknown to Google | 4 | 4 |
| **Total** | | **82** |

### Duplicate canonical — 12

Google selected the old GitHub Pages URL instead of the custom-domain canonical for:

- `business-days-calculator.html`
- `date-duration-calculator.html`
- `days-between-dates-calculator.html`
- `passport-id-photo-resizer.html`
- `print-document-image-resizer.html`
- `qr-choice.html`
- `resize-image-by-percentage.html`
- `resize-image-to-pixels.html`
- `savings.html`
- `social-media-image-resizer.html`
- `url-toolkit.html`
- `word-converter.html`

PR #447 is merged. It adds a host-guarded JavaScript redirect from the GitHub Pages project path to the matching custom-domain URL for these 12 pages, preserving query strings and fragments. This is a client-side redirect, not a server-side HTTP 301/308. The Pages deployment for final production commit `d9becd68bfaaea5e97c9a0a2fcf93824eee09ea5` completed successfully (Actions run #51123325306). The web retrieval check could open the custom-domain savings page but could not retrieve the GitHub Pages URL, so the redirect itself still needs a real browser/HTTP verification. Search Console's old canonical selections will not update until Google recrawls the affected URLs.

### Crawled — currently not indexed — 4

- `age-in-days-calculator.html` — last crawl 2026-11-11.
- `image-compressor.html` — last crawl 2026-11-13.
- `image-resizer.html` — last crawl 2026-11-13.
- `time-calculator.html` — last crawl 2026-11-13.

All four are allowed by robots.txt and fetched successfully in their inspection records. Current repository source declares a custom-domain self-canonical for each. Their inspection records are old; avoid changing metadata solely to chase stale status.

Source-level review completed on the current repository files:
- `age-in-days-calculator.html` already has distinct sections for days/weeks/hours/minutes, calculation on another date, five FAQs, and related links to the main Age Calculator and birthday tools. No clear content gap justifies a text-only patch now.
- `image-compressor.html` already has dedicated target-size, quality/compression, Smart Compress, advanced controls, format comparisons, privacy notes and an extensive FAQ. The target-size wording should continue to avoid promising an exact output size; no obvious missing core section was found.
- `image-resizer.html` already links to separate exact-pixel, percentage, passport, social, print and website-resize pages, plus Photo Print Studio. It has a usage section, tips, example and FAQ. No new generic copy is justified.
- `time-calculator.html` already has an elapsed-time tool, an overnight-calculation explanation, a quick example, related free tools and a dedicated elapsed-time guide. Keep the guide link prominent; no metadata-only rewrite is justified.
- Decision: no content edits to these four pages in this pass. Their GSC crawl records are from November; wait for a fresh crawl and re-evaluate based on new evidence. No calculator logic change is authorized by this audit.

### URL unknown to Google — 4

- `pdf-to-jpg.html`
- `photo-print-studio.html`
- `google-maps-location-qr-code-generator.html`
- `bmi-health-guide.html`

All four exist in the repository and are present in the sitemap. Source inspection found links from the homepage or relevant tool hubs. The Google inspection API reports that these URLs have never been crawled; this does not establish that they return HTTP 404.

Search discovery / source review update:
- `pdf-to-jpg.html` was returned as a live page result by web search, with its tool UI, conversion steps and FAQ visible. This indicates a search crawler can discover the page, but it does not override the 2026-12-22 Search Console URL Inspection snapshot or prove the current HTTP status.
- `photo-print-studio.html` is linked from the homepage source and from `image-resizer.html`; it is also in the sitemap and service-worker precache list. Its current HTML has a compact tool interface and a short how-to section, but no visible FAQ or substantial explanatory sections in the source review. This is the strongest content/discovery follow-up candidate among the four; add genuinely useful print-workflow guidance only after checking the deployed page and its exact UI behavior.
- `google-maps-location-qr-code-generator.html` is linked from the QR Maker using `qr-maker.html?type=location`, and has a dedicated explanation, use cases, tips and FAQs. The general QR Maker also exposes a Location type.
- `bmi-health-guide.html` is linked from the BMI Calculator and BMI guide cluster; it contains practical nutrition, movement, sleep and professional-guidance sections, FAQs and external health references. No obvious content-thinness issue was found.

A direct web retrieval attempt returned an inaccessible/internal retrieval error for the four direct URLs other than the PDF page's search result. These failures are inconclusive and are not HTTP status-code tests. A live browser/HTTP test is still required before labeling any page broken. Do not remove these URLs from the sitemap based on the current evidence.

### Additional source-level findings

- `bengali-number-to-words.html` is not in the sitemap and currently has `noindex,follow`. Leave it unchanged until the intended language/duplicate-content strategy is confirmed.
- Several indexed pages still show an old GitHub Pages user-canonical value in Search Console even though the current repository file declares the custom-domain canonical. Treat these as stale inspection records unless a new crawl reproduces the mismatch.
- The registered sitemap has 0 errors and 0 warnings. No sitemap rewrite is justified by the current evidence.

## Search performance snapshot — last 28 days

Search Console page rows show very low overall demand and zero clicks for most landing pages. Highest impression rows included:

| Page | Impressions | Clicks | Average position |
|---|---:|---:|---:|
| `discount-pt-br.html` | 43 | 0 | 9.98 |
| `bmi-calculation-guide.html` | 41 | 0 | 66.98 |
| `bmi-weight-categories.html` | 20 | 0 | 65.70 |
| `number-to-words.html?lang=bn` | 11 | 0 | 37.82 |
| `upi-payment-qr-code-generator.html` | 11 | 0 | 45.18 |
| Homepage | 10 | 5 | 17.20 |

The sample is small. Prioritize page-specific usefulness and search-snippet clarity rather than adding keyword repetitions. The Portuguese discount page has the clearest near-term snippet opportunity; BMI guide pages need stronger search visibility, not just more text.

## Actions and guardrails

1. PR #447 is merged and the final GitHub Pages deployment completed successfully. Complete real-browser redirect verification; do not describe the JavaScript redirect as a server-side 301.
2. Complete a real HTTP/browser response check for all four URLs previously marked unknown by GSC. Search discovery surfaced `pdf-to-jpg.html`; the other retrieval failures remain inconclusive.
3. The four crawled-not-indexed pages were source-reviewed. No code or calculator changes are justified from the current evidence; wait for fresh Google crawls.
4. Prioritize a deployed-page review of Photo Print Studio's explanatory content and its user workflow, without changing its studio logic or layout unless specifically needed.
5. Keep the Bengali noindex decision separate from the sitemap audit. Do not resubmit AdSense review without explicit approval.

No AdSense review was submitted. The sitemap and robots.txt were not changed by this audit.
