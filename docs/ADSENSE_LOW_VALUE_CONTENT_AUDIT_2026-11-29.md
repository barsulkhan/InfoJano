# InfoJano — AdSense Low Value Content Source Audit

**Audit date:** 29 November 2026  
**Repository:** https://github.com/barsulkhan/InfoJano  
**Branch inspected:** `main`  
**Live site:** https://infojano.com/  
**Scope:** Read-only review of repository instructions, sitemap, homepage, shared footer, contact/privacy pages, and representative tool-page source across the main content clusters. No website source, design, navigation, hosting, DNS, or AdSense settings were changed.

## Executive summary

The repository contains 108 sitemap URLs (the homepage plus 107 named URLs). The sample source review found a few particularly strong candidates for the site's Low value content issue:

1. **Number-to-words satellite pages are very thin and highly templated.** Fifteen sampled pages in this cluster contain roughly 141–186 visible words each and share almost the same four-section structure. This is the clearest content-quality risk found.
2. **Percentage mini-calculator pages share a repeated template and are short.** Seventeen sampled pages contain roughly 274–344 visible words, usually with the same five headings (calculator, formula, worked example, how to use, common questions). The individual calculation intent may be distinct, but the visible explanations need more page-specific substance.
3. **The homepage's seven guides are brief.** The homepage's About section is a short generic description rather than a fuller explanation of who operates the site, how tools are built/tested, or how information is maintained.
4. **Text Counter has keyword-repetitive copy.** The heading “Online Text Count, Character and Sentence Counter” and associated paragraph should be rewritten for users, not search phrase repetition.
5. **Privacy Policy has a material disclosure gap to investigate.** Homepage source contains an AI Assistant that sends the user's message to a DeepSeek endpoint at `deepseek-api.bank8420.workers.dev`; the current Privacy Policy's third-party list does not mention DeepSeek or this AI Assistant. The “ChatGPT (OpenAI)” option currently displays a message that an API key/proxy is required rather than providing a working ChatGPT connection.
6. **Some tool pages need runtime verification.** Currency Converter initializes in “Fetching…” / “Loading…” states and depends on external rate services; source review cannot establish whether the data loads successfully for visitors.
7. **Essential-page coverage:** `contact.html` and `privacy-policy.html` exist. There is an About InfoJano section on the homepage, but no standalone `about.html` or `about-us.html` in the inspected repository paths. No Terms page was found at the common paths checked. A separate Terms page is not automatically an AdSense requirement; do not create one merely to increase page count.

These findings identify improvement priorities, not Google's confirmed reason for rejection. Google does not publish a fixed word-count threshold, and adding words alone will not solve Low value content. The key is original, accurate, useful content and genuinely working tools.

## Repository and project rules

- README identifies this as a GitHub Pages website, with custom domain `infojano.com`, default branch `main`, and root `CNAME` containing `infojano.com`.
- `PROJECT_RULES.md` and `docs/APPROVED_SITE_BASELINE.md` require specific owner approval before changing any tracked website file, design, feature, navigation, shared component, or deployment.
- `docs/PROJECT_HANDOFF.md` says documentation-only updates are permitted when explicitly requested and that every completed task should be logged.
- Therefore this audit is read-only with respect to website code. This report is documentation only.

## Findings by priority

### P1 — Number-to-words satellite page cluster

Fifteen sampled satellite pages contain approximately 141–186 visible words each and use nearly identical section patterns such as “Try…”, “About…”, “How to use”, and “Frequently asked questions”.

Files sampled:
- `number-to-words-indian.html` — 185 words
- `number-to-words-international.html` — 173
- `rupees-in-words.html` — 170
- `dollars-in-words.html` — 165
- `cheque-amount-in-words.html` — 176
- `decimal-number-to-words.html` — 153
- `bulk-number-to-words.html` — 152
- `words-to-number-converter.html` — 160
- `hindi-number-to-words.html` — 176
- `bengali-number-to-words.html` — 186
- `ordinal-number-converter.html` — 146
- `million-billion-converter.html` — 141
- `lakh-crore-converter.html` — 142
- `number-to-words-uppercase.html` — 147
- `number-to-words-for-cheque.html` — 152

**Why it matters:** many pages target closely related tasks but currently provide very little page-specific explanation. This can make the cluster appear like many near-duplicate search landing pages rather than distinct, independently useful tools.

**Recommended treatment:** compare actual functionality and user intent for every URL. Keep a page only where the tool provides a meaningfully distinct task or output. For retained pages, add accurate page-specific examples, supported number ranges, Indian vs international grouping, decimal/currency rules, cheque wording conventions, language/script limitations, rounding behavior, and edge cases that have been verified against the actual implementation. Consider consolidating overlapping pages only after a specific URL/redirect plan is approved. Do not delete or redirect pages automatically.

### P1 — Percentage calculator satellite cluster

Seventeen sampled pages contain approximately 274–344 visible words and repeatedly use the same heading sequence: “Calculate Now”, “... Formula”, “Worked example”, “How to use this calculator”, and “Common questions”.

Files sampled:
- `percent-of-number-calculator.html`
- `what-percent-calculator.html`
- `reverse-percentage-calculator.html`
- `percentage-increase-calculator.html`
- `percentage-decrease-calculator.html`
- `percentage-difference-calculator.html`
- `increase-decrease-by-percentage-calculator.html`
- `original-price-before-discount-calculator.html`
- `profit-loss-percentage-calculator.html`
- `exam-marks-percentage-calculator.html`
- `target-marks-calculator.html`
- `percentage-of-percentage-calculator.html`
- `repeated-percentage-change-calculator.html`
- `successive-percentage-change-calculator.html`
- `percentage-to-decimal-converter.html`
- `percentage-to-fraction-converter.html`
- `remove-gst-from-total-calculator.html`

**Why it matters:** these are related but not identical intents. The repeated template and short explanatory copy may fail to demonstrate why each separate page is independently useful.

**Recommended treatment:** give each retained calculator its own correct formula, worked example with actual numbers, interpretation of the result, common input mistakes, rounding/zero/negative-value behavior, and a short comparison with the closest related calculator. Verify each formula in source before publishing examples. Avoid simply expanding every page with identical generic paragraphs.

### P1 — Privacy Policy: AI Assistant disclosure

Homepage `index.html` includes an “AI Assistant”. Its DeepSeek branch posts the visitor's typed message as JSON to:

`https://deepseek-api.bank8420.workers.dev`

The same homepage offers a “ChatGPT (OpenAI)” selector option, but the code currently responds that an OpenAI API key and proxy link are required.

The current `privacy-policy.html` (about 1,991 visible words) discusses Google Analytics, AdSense, Google Privacy & Messaging, YouTube, exchange-rate services, and document-conversion providers, but the source search did not find “DeepSeek”, “ChatGPT”, or “AI Assistant” in the policy's third-party disclosure text.

**Recommended treatment:** determine whether the AI Assistant is intentionally available to public visitors. If it remains, disclose what is sent, the destination/provider, the purpose, whether prompts are retained by the Worker/provider, and any limits/choices only after verifying the Worker configuration and provider terms. If it is not meant to be live, the owner should decide whether to disable or remove the feature. Do not claim prompt retention or non-retention without checking the Worker. This is a privacy transparency issue, not a confirmed AdSense Low value cause.

### P1 — Text Counter editorial quality

File: `text-counter.html` — approximately 304 visible words.

The page has a short body and a section titled “Online Text Count, Character and Sentence Counter”. The wording is repetitive and awkward, and the page does not currently expose a visible FAQ section.

**Recommended treatment:** replace search-phrase repetition with useful, implementation-accurate guidance: what counts as a word, treatment of whitespace and line breaks, punctuation, contractions/hyphens, emoji and Unicode characters, character counts with/without spaces, sentence detection limitations, and a tested example. Explain exactly what the tool calculates. Do not add claims that the code does not support.

### P1 — Homepage guides and About section

File: `index.html` — approximately 875 visible words in the extracted page text.

The homepage includes seven short “Useful Guides” and an “About InfoJano” section. The About section currently says that InfoJano brings online tools, calculators, converters and practical guides together, but provides little detail about editorial ownership, how tools are tested, content review, update practices, or how users can report errors.

**Recommended treatment:** make the guides genuinely instructional with worked examples, assumptions and links to the relevant tool. Expand the About information with verifiable facts about the operator, purpose, content/tool review process, correction contact and update policy. A standalone About page could be considered, but is not automatically mandatory; do not create a thin page just for AdSense.

### P2 — Other short or tool-centric pages

Sampled source word counts (navigation and scripts excluded approximately):
- `bmr-calculator.html`: 278
- `savings.html`: 352
- `qr-choice.html`: 177 (a tool-selection page; shortness alone does not establish a defect)
- `document-studio.html`: 373
- `image-to-pdf.html`: 380
- `extract-pdf-pages.html`: 388
- `qr-scanner.html`: 371
- `social-qr-maker.html`: 422
- `contact.html`: 118 (contact-purpose page; evaluate by task completion, not article length)

**Recommended treatment:** assess whether each tool works, whether its instructions are sufficient, and whether its outputs/limitations are clear. For BMR and Savings, provide transparent formula assumptions and a reproducible example only after verifying the JavaScript calculation. For document tools, explain supported formats, processing location, file limits, quality settings, and failure cases. Do not judge a tool-only page by article word count alone.

### P2 — Currency Converter runtime

File: `currency-converter.html` — approximately 442 visible words.

The source initializes status labels with “Fetching the latest available exchange rates…”, “Loading rate…”, and “Updating…”. The page includes a rate caveat and FAQ. The Privacy Policy identifies ExchangeRate-API and Frankfurter as external rate services.

**Recommended treatment:** test the live page in a real browser/network session. Confirm success and error states, provider timestamp, currency coverage, refresh behavior, historical chart behavior, and clear fallback if a provider is unavailable. A source snapshot cannot establish live success or failure.

### P2 — Contact, Privacy and Terms coverage

- `contact.html` exists (about 118 visible words), gives `infojanowebsite@gmail.com`, asks users to include the tool name, URL and issue details, and links Home and Privacy Policy.
- `privacy-policy.html` exists (about 1,991 visible words, last updated 18 November 2026). It explains analytics, advertising, storage, third-party services, tool data handling, retention uncertainty, security, children's privacy, rights and contact.
- Homepage has an About section, but no standalone `about.html` or `about-us.html` was found at the checked paths.
- No `terms-of-use.html` or `terms-and-conditions.html` was found at the checked paths. A Terms page is not automatically required for AdSense; create one only if it serves a real user/legal purpose and is reviewed appropriately.
- The Privacy Policy itself says some third-party services, live network behavior, advertising partners and retention periods have not all been independently verified. Update this only after completing those checks.

### P2 — Other sampled content clusters

- QR-specific pages sampled generally contained about 405–729 words, page-specific steps and FAQs. Their shared structure (“Where can you use it?”, “Tips for a reliable QR code”, FAQs) should be reviewed for genuine page-specific content, but the sample is stronger than the number-to-words cluster.
- Image-resizing pages sampled generally contained about 562–635 words and distinct guidance for pixels, percentage, passport/ID, social media, print and website images.
- Date calculator pages sampled generally contained about 404–644 words, with usage instructions, examples and FAQs.
- BMI guide pages sampled generally contained about 776–804 words, charts/formulas/examples and FAQs. The main BMI calculator contained about 1,124 visible words with caveats and examples.
- Countdown country pages sampled contained about 651–849 words and country-specific topics. These appear more differentiated than simple country-name swaps, but runtime and factual accuracy still need checking.

## Corrections to earlier preliminary observations

- The current `age.html` source includes an advanced selected-date control and an FAQ answer stating that past/future calculation dates are supported. The earlier suspicion that its FAQ only described calculation as of today is **not supported by the current source**; no age-page correction is proposed from that earlier observation.
- The currency converter's loading strings are initial UI states, not proof that the live API is failing. Runtime testing is still required.
- A short page is not automatically low value if it performs a distinct task well. Word count is only a triage signal.

## Files proposed for later review (not changed)

1. `number-to-words-indian.html`, `number-to-words-international.html`, `rupees-in-words.html`, `dollars-in-words.html`, `cheque-amount-in-words.html`, `decimal-number-to-words.html`, `bulk-number-to-words.html`, `words-to-number-converter.html`, `hindi-number-to-words.html`, `bengali-number-to-words.html`, `ordinal-number-converter.html`, `million-billion-converter.html`, `lakh-crore-converter.html`, `number-to-words-uppercase.html`, `number-to-words-for-cheque.html`
2. The 17 percentage files listed above.
3. `text-counter.html`
4. `index.html` (guide/About content only; homepage layout, Hero/Banner, Header and Navigation are protected)
5. `privacy-policy.html` (third-party AI disclosure, after Worker/provider verification)
6. `currency-converter.html`, `savings.html`, `bmr-calculator.html` (runtime/formula checks before any copy changes)
7. `contact.html` only if a concrete task-completion gap is found.

This list is a review proposal, **not authorization to edit these files**.

## Work not performed / evidence limits

- No source file, HTML, CSS, JavaScript, image, design, Hero/Banner, Header, Navigation, or footer was changed.
- No commit, merge, deployment, redirect, canonical, DNS, or hosting change was made.
- No AdSense re-review was requested.
- No browser automation or live interactive test was performed. Source code inspection does not prove that a tool works for visitors.
- The complete 108-URL sitemap was read; representative page sources across the main clusters were sampled, not all 108 pages individually reviewed line by line.
- The AdSense Dashboard and Google policy-center details were not accessed; the Low value content status is based on the owner's supplied screenshot summary.
- Google makes the final AdSense decision; no approval is guaranteed.

## Next work sequence

1. Complete the remaining source-level inventory and inspect tool JavaScript/formulas for the highest-risk page clusters.
2. Verify the AI Assistant/Worker behavior and compare all external requests against the Privacy Policy.
3. Perform real browser tests for Currency Converter and selected high-use tools.
4. Prepare a precise file-by-file change proposal with the exact content/functional scope and expected effects.
5. Obtain specific approval for each tracked website file/scope before any code edit, consistent with `PROJECT_RULES.md` and `docs/APPROVED_SITE_BASELINE.md`.
6. Implement only approved changes, test them, and record evidence in the project handoff.
7. Perform a separate AdSense readiness review. Request re-review only after the owner's approval.

---
**Audit status:** Source review findings recorded; remediation not started.  
**Change status:** Documentation only; website unchanged.


## 16. Targeted formula and tool-source inspection — 29 November 2026

A second read-only pass inspected the relevant JavaScript for selected tools:

### Text Counter — exact counting behavior
- Words: trimmed input split on one-or-more whitespace characters (`/\\s+/u`).
- Characters: JavaScript string `.length` (UTF-16 code units; some emoji/supplementary Unicode symbols may count as two).
- Characters without spaces: whitespace removed with `/\\s/g`.
- Sentences: counts runs of `.`, `!`, or `?` only when followed by whitespace or end-of-input.
- Paragraphs: splits on blank-line sequences.
- Reading time: estimates 200 words per minute, rounded up, minimum one minute for non-empty input.

This gives the page a clear opportunity to explain its actual counting rules and limitations rather than repeat the target phrase.

### Savings Calculator — formula assumption
The source computes a monthly effective rate as `(1 + annual/100)^(1/12) - 1`, then applies:
`balance = balance × (1 + monthlyRate) + monthlyContribution`
for each month. This means the displayed result assumes each monthly contribution is added at the end of that month's growth period (end-of-month contribution convention). The page should state this explicitly, explain that the entered annual return is treated as an effective annual rate, and say that real returns are not guaranteed. The source accepts 0–100% annual return and 1–1,200 whole months.

### BMR Calculator — formula and limitations
The page shows the Mifflin–St Jeor equations:
- Male reference: (10 × weight_{kg} + 6.25 × height_{cm} - 5 × age + 5)
- Female reference: (10 × weight_{kg} + 6.25 × height_{cm} - 5 × age - 161)

It distinguishes BMR from activity-adjusted TDEE and says the equation is an adult estimate, not a laboratory measurement, diet prescription or medical advice. Although the extracted page is short (about 278 words), its formula and caveat are meaningful; do not classify it as thin solely by word count. Verify that the live calculator's inputs and output match the guide.

### Currency Converter — source-level behavior
The code requests latest rates from `https://open.er-api.com/v6/latest/{base}`, checks the HTTP response and `result === "success"`, and displays a clear failure message if rates cannot load. The historical-rate section identifies Frankfurter as its source. This is better than the initial loading labels alone suggested. A real browser test is still needed to verify current provider availability, rate timestamp, refresh and historical chart.

### Number-to-Words — input constraints
The sampled Indian Number-to-Words source accepts an optional negative sign and up to two decimal places, selects Indian or international grouping, and supports plain/currency/cheque output modes. The short satellite pages should explain their own supported grouping, currency, decimal and cheque behavior rather than rely on repeated generic copy.

No application files were changed during this source pass.


## 17. Public-page text verification — 29 November 2026

A fresh public-page text fetch was also performed for the homepage, Text Counter and Currency Converter:

- Homepage: the rendered text confirms seven short “Useful Guides”, each mostly a definition/formula plus one short practical note. The About section contains a generic platform description and a short three-step “See it / Tap it / Get it done” explanation. The page lists 24 popular tools and a larger “Explore All Tools” list.
- Text Counter: the public page confirms the repetitive “Online Text Count, Character and Sentence Counter” section and the phrase “character sentence”. The public text contains no visible FAQ section.
- Currency Converter: the public text snapshot still shows “Fetching…”, “Loading rate…”, “Updating…” and “Loading comparison…”. This is a crawler-rendered snapshot and does not execute/verify the browser's asynchronous JavaScript network requests; it is not proof that the live API is broken.

The public Privacy Policy URL could not be fetched by the page-text viewer in this pass; repository source was inspected instead. No live browser/device interaction test was available.
