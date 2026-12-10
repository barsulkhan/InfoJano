# InfoJano — কাজের পূর্ণ হ্যান্ডঅফ ও অগ্রগতি রিপোর্ট

- **রিপোর্টের তারিখ:** ১০ ডিসেম্বর ২০২৬
- **প্রকল্প:** InfoJano
- **Repository:** https://github.com/barsulkhan/InfoJano
- **Live site:** https://infojano.com
- **কাজের Branch:** `qa/all-tools-functional-coverage-2026-12-10`
- **Draft Pull Request:** https://github.com/barsulkhan/InfoJano/pull/423
- **PR শিরোনাম:** Expand functional browser QA across InfoJano tools
- **বর্তমান অবস্থা:** Draft / Open / Unmerged

---

## ১. কেন এই কাজ শুরু করা হয়েছিল

ব্যবহারকারীর নির্দেশ ছিল InfoJano-র সব টুলের কাজ শুরু করা, বন্ধ না করা এবং প্রয়োজন অনুযায়ী টুলগুলোর কার্যকারিতা পরীক্ষা ও সমস্যা ঠিক করা। লক্ষ্য ছিল:

1. টুলগুলো বাস্তবে কাজ করছে কি না যাচাই করা।
2. Calculator-এর হিসাব ও validation পরীক্ষা করা।
3. PDF, Image, QR এবং Document utility-গুলোর ব্যবহারযোগ্যতা পরীক্ষা করা।
4. Desktop ও Mobile browser-এ regression test চালানো।
5. ভবিষ্যতে নতুন পরিবর্তনে পুরনো টুল নষ্ট হচ্ছে কি না ধরার জন্য QA coverage বাড়ানো।
6. পাওয়া bug, test result এবং বাকি কাজ লিখিতভাবে সংরক্ষণ করা।

## ২. কাজের অনুমতি ও সুরক্ষিত অংশ

ব্যবহারকারী HTML, CSS, JavaScript এবং Calculator Logic পরিবর্তনের অনুমতি দিয়েছেন, যদি তা টুল ঠিক করার জন্য প্রয়োজন হয়।

তবে এই কাজের সময় নিচের অংশগুলো সুরক্ষিত রাখা হয়েছে:

- Homepage Header
- Homepage Hero / Banner
- Shared Navigation
- Protected ID Card / Print / Crop workflow

**গুরুত্বপূর্ণ:** এই কাজের PR merge করা হয়নি এবং live site-এ deploy করা হয়নি। Merge ও production deployment-এর জন্য আলাদা অনুমতি প্রয়োজন। AdSense review পুনরায় submit করা হয়নি।

## ৩. এই চ্যাটে কী কী করা হয়েছে

### A. Repository ও QA workflow পর্যালোচনা

- InfoJano GitHub repository-র HTML pages, tool scripts এবং QA workflow দেখা হয়েছে।
- আগে থেকে থাকা Playwright regression suite পরীক্ষা করা হয়েছে।
- আগে suite-এ মূলত পাঁচটি tool-এর test ছিল; তাই coverage বাড়ানোর কাজ করা হয়েছে।
- সব HTML page-এর inline JavaScript syntax যাচাই করার জন্য static QA gate যোগ করা হয়েছে।
- Website route smoke test যোগ করা হয়েছে, যাতে সব published HTML route-এর response এবং title পরীক্ষা হয়।
- Playwright test environment-এ Service Worker block করা হয়েছে, যাতে first-visit controller reload-এর কারণে test input হারিয়ে না যায়। এটি শুধু test configuration; production Service Worker code বদলানো হয়নি।

### B. নিশ্চিত bug fix

**Document Studio — HTML export script parsing bug**

পরীক্ষায় পাওয়া যায়, editable HTML export string-এর মধ্যে:
- script closing tag ঠিকভাবে escape করা ছিল না;
- single-quoted JavaScript string-এর মধ্যে literal newline ছিল।

এর ফলে live inline script invalid হয়ে Document Studio-র Add Page, Zoom এবং পরবর্তী controls কাজ করছিল না।

যা করা হয়েছে:
- script-closing sequence escape করা হয়েছে;
- string-এর newline `\\n` হিসেবে escape করা হয়েছে;
- generated HTML-এর output-এ স্বাভাবিক script closing tag এবং line break বজায় রাখা হয়েছে;
- Add Page, Zoom এবং editable HTML export-এর browser regression test যোগ করা হয়েছে।

### C. Browser test coverage বাড়ানো

নিচের টুলগুলোর জন্য test যোগ/বাড়ানো হয়েছে:

- GST Calculator
- Savings Calculator
- Image Compressor
- Document Studio
- QR Scanner
- Social QR Maker
- PDF Page Extractor
- Barcode Scanner-এর initial page state
- Unit Converter
- Tip Calculator
- Text Counter
- Time Calculator (overnight shift)
- Number to Words
- Date Difference Calculator
- Work Hours Calculator
- EMI Calculator
- Loan Interest Calculator
- Image to PDF
- PDF to JPG

আরও নির্দিষ্টভাবে:
- Image to PDF: image upload করে PDF download এবং PDF header যাচাই।
- PDF to JPG: PDF load না করা পর্যন্ত Convert ও ZIP controls disabled আছে কি না যাচাই।
- QR Scanner: InfoJano QR Maker দিয়ে তৈরি QR image upload করে decoded result যাচাই।
- PDF Page Extractor: page selection এবং one-page PDF output যাচাই।
- EMI: zero-interest instalment এবং invalid loan amount validation।
- Loan Interest: simple-interest calculation এবং negative principal validation।
- Unit Converter: input validation।
- Document Studio: Add Page, Zoom, editable HTML download।

**সীমাবদ্ধতা:** সব tool-এর প্রতিটি feature এখনো test করা হয়নি। তালিকাটি এই চ্যাটে বাস্তবে যোগ করা test scope; এটি সব টুলের পূর্ণাঙ্গ certification নয়।

### D. সব HTML page-এর route ও script পরীক্ষা

সর্বশেষ সফল CI run-এ:

- ১১৮টি HTML file-এ ১৩২টি inline JavaScript block syntax check হয়েছে।
- সব ১৩২টি block syntax validation পাস করেছে।
- ১১৭টি website HTML route-এর response এবং non-empty page title যাচাই হয়েছে।
- আলাদা Google Search Console verification HTML file-টি website route test থেকে বাদ রাখা হয়েছে, কারণ সেটি website content page নয় এবং সেখানে page title থাকা প্রয়োজন নেই।

## ৪. পরীক্ষার ফলাফল — সর্বশেষ যাচাইকৃত অবস্থা

**সর্বশেষ browser regression run:**

- ৯০টি test পাস।
- Chromium Desktop এবং Chromium Mobile—দুই project-এই test চালানো হয়েছে।
- সময়: প্রায় ১.৭ মিনিট।
- ১৩২টি inline JavaScript block syntax validation পাস।
- ১১৭টি website route smoke test দুই browser project-এ পাস।

প্রাসঙ্গিক GitHub Actions run:
- Browser Regression: https://github.com/barsulkhan/InfoJano/actions/runs/48565697862
- Global Footer QA: https://github.com/barsulkhan/InfoJano/actions/runs/48565698499

### APK Build

সর্বশেষ PR head-এর APK build workflow-ও সফল হয়েছে:

- Icon, manifest এবং APK matrix validation পাস।
- ২৩টি tool APK build হয়েছে।
- APK package count যাচাই পাস।
- APK files workflow artifact হিসেবে upload হয়েছে।
- Pull Request event হওয়ায় public GitHub Release publish step skipped হয়েছে।
- কোনো APK হাতে Android device-এ install করে manual test করা হয়নি।

APK build workflow:
https://github.com/barsulkhan/InfoJano/actions/runs/48565697878

## ৫. GitHub-এ কী সংরক্ষিত হয়েছে

- Branch: `qa/all-tools-functional-coverage-2026-12-10`
- Draft PR: https://github.com/barsulkhan/InfoJano/pull/423
- PR-এ QA test, syntax checker, test configuration, Document Studio fix এবং handoff documentation অন্তর্ভুক্ত।
- PR-এর সর্বশেষ যাচাইকৃত head SHA: `7de3ca5db6643e4409d84319673191f7f029cfc1`
- PR এখনো Open এবং Draft; merge হয়নি।
- এই রিপোর্টটিও একই PR branch-এ রাখা হচ্ছে।

## ৬. এখনও যে কাজগুলো বাকি

নিচের কাজগুলোকে সম্পন্ন বলা যাবে না, যতক্ষণ না বাস্তবে পরীক্ষা করে ফল পাওয়া যায়।

### উচ্চ অগ্রাধিকার — Functional QA

1. **Barcode Scanner:** sample barcode image দিয়ে end-to-end decoding test; camera decoding-এর জন্য mocked camera/media stream বা উপযুক্ত browser test।
2. **Document Studio:** PDF, JPG এবং PNG export-এর পূর্ণাঙ্গ end-to-end output test; প্রতিটি output ফাইলের validity যাচাই।
3. **PDF Page Extractor:** আরও page range, invalid range, multiple-page selection, encrypted/corrupt PDF এবং download error cases পরীক্ষা।
4. **Image Compressor:** supported/unsupported file type, large image, corrupt image, target-size failure/success, output dimensions এবং download যাচাই।
5. **QR Scanner:** malformed image, no-code image, camera permission denied, camera unavailable এবং camera stop/restart cases।
6. **Social QR Maker:** URL validation, platform-specific profile URL, multi-link/hub generation এবং generated QR scan test।
7. **GST ও Savings:** আরও boundary values, decimal rounding, zero/maximum values এবং expected financial formula যাচাই।

### মাঝারি অগ্রাধিকার — বাকি টুলগুলোর coverage

8. সব বাকি calculator ও utility page-এর জন্য feature-specific regression test যোগ করা।
9. Date/time, currency, unit conversion এবং financial calculators-এর boundary/rounding test বাড়ানো।
10. Tool error messages, empty input, invalid input এবং mobile viewport behaviour যাচাই।
11. External CDN বা library unavailable হলে tool কীভাবে আচরণ করে তা পরীক্ষা।

### Device ও release validation

12. ২৩টি APK artifact download করে Android device-এ install ও launch test করা।
13. প্রতিটি APK সঠিক tool page খুলছে, icon/manifest ঠিক আছে এবং network ছাড়া/ধীর network-এ কী আচরণ করে তা যাচাই।
14. APK build success-কে manual device QA হিসেবে গণ্য করা যাবে না।
15. Draft PR review করে সব required checks নিশ্চিত করা।
16. ব্যবহারকারীর আলাদা অনুমতি ছাড়া PR merge বা live deployment করা যাবে না।

## ৭. এই মুহূর্তে কী করা হয়নি

- PR #423 merge করা হয়নি।
- Live website deploy করা হয়নি।
- Homepage Header, Hero বা Navigation পরিবর্তন করা হয়নি।
- Protected Print/Crop workflow পরিবর্তন করা হয়নি।
- AdSense review পুনরায় submit করা হয়নি।
- সব InfoJano tool-কে সম্পূর্ণ tested বা bug-free ঘোষণা করা হয়নি।
- APK হাতে Android device-এ install করে যাচাই করা হয়নি।

## ৮. পরবর্তী কাজের ধারাবাহিকতা

পরের সেশনে এই ক্রমে কাজ চালাতে হবে:

1. PR #423-এর সর্বশেষ CI status ও branch head যাচাই।
2. Barcode Scanner-এর sample-image decode test যোগ ও চালানো।
3. Document Studio-র PDF/JPG/PNG export end-to-end test।
4. Image Compressor এবং PDF Page Extractor-এর edge-case coverage বাড়ানো।
5. QR Scanner camera failure এবং Social QR validation test।
6. বাকি tool pages-এ পর্যায়ক্রমে regression coverage যোগ করা।
7. প্রতিটি confirmed product bug fix করে test পুনরায় চালানো।
8. প্রতিটি পরিবর্তন এই handoff/report-এ তারিখসহ লিখে রাখা।
9. সবশেষে Draft PR-এ QA evidence সংরক্ষণ; merge/deploy কেবল আলাদা অনুমতির পরে।

---

**রিপোর্টের শেষ কথা:** এই চ্যাটে কাজের সবচেয়ে বড় অর্জন হলো Document Studio-র একটি নিশ্চিত script-breaking bug ঠিক করা, browser QA-কে ৯০টি passing test পর্যন্ত বাড়ানো, ১১৮টি HTML file-এর ১৩২টি inline script syntax-check করা এবং ২৩টি tool APK build ও artifact upload সফল করা। তবে Barcode camera decoding, Document Studio-র সব export format এবং আরও অনেক tool-এর গভীর functional QA এখনো বাকি। তাই কাজ চলমান।

## ৯. পরবর্তী QA অগ্রগতি (১০ ডিসেম্বর ২০২৬, একই কাজের ধারাবাহিকতা)

আগের রিপোর্টের পরে আরও test যোগ করা হয়েছে:

- Document Studio PNG ও JPEG export: browser-generated canvas output download হয় কি না এবং ফাইলের PNG/JPEG signature সঠিক কি না যাচাই। html2canvas dependency test-এ stub করা; তাই এটি export/download plumbing পরীক্ষা, বাস্তব layout rasterization-এর পূর্ণ visual QA নয়।
- Document Studio PDF action: browser print flow ডাকা হচ্ছে কি না এবং PDF-saving নির্দেশনা/print page style সেট হচ্ছে কি না যাচাই। এটি browser-এর Save as PDF output file-এর পূর্ণ পরীক্ষা নয়।
- Barcode decoding fallback integration: QR Scanner-এর ZXing multi-format fallback থেকে পাওয়া decoded value UI-তে দেখায় কি না যাচাই। Decoder-টি test-এ stub করা; তাই এটি বাস্তব barcode image recognition-এর প্রমাণ নয়।
- নতুন test suite-এর CI run চলছে: https://github.com/barsulkhan/InfoJano/actions/runs/48567069363
- একই commit-এ Global Footer QA পাস করেছে; APK build এবং browser regression result এখনও pending।

**সীমাবদ্ধতা স্পষ্টীকরণ:** Barcode Scanner আলাদা decoder page নয়; `barcode-scanner-online.html` হলো guidance/landing page এবং scanner UI `qr-scanner.html`-এ। বাস্তব Code 128/EAN/UPC barcode image দিয়ে decoder-টির আসল recognition এখনো আলাদাভাবে যাচাই করা বাকি।

## ১০. QR Scanner failure-state QA (১০ ডিসেম্বর ২০২৬)

সর্বশেষ branch commit `e60c0554e2e47667e7ad8c5e5e93b33fd8238f91`-এ আরও দুটি test যোগ হয়েছে:

- QR image-এ কোনো code না থাকলে scanner যেন স্পষ্ট “Could not read this image” বার্তা দেখায়।
- Camera permission denied হলে scanner error message দেখায় এবং Start/Stop controls স্বাভাবিক অবস্থায় ফিরে আসে।
- Camera permission test-এ ZXing video decoder-এর permission rejection স্পষ্টভাবে simulate করা হয়েছে।

এই সর্বশেষ commit-এর browser CI run: https://github.com/barsulkhan/InfoJano/actions/runs/48567365601
সর্বশেষ দেখা অবস্থায় inline script syntax check পাস করেছে; Chromium installation চলছিল, browser tests তখনো শুরু হয়নি। তাই এই নতুন test-গুলোর pass/fail এখনো নিশ্চিত নয়।

## ১১. CI failure analysis and test-harness corrections (১০ ডিসেম্বর ২০২৬)

সর্বশেষ completed browser run `48567365601`-এ **96 passed, 4 failed** (Chromium desktop/mobile-এ একই দুটি test failure)।

Failure-এর কারণ:
- Document Studio PDF print test CSS text-কে style element-এর text হিসেবে খুঁজছিল; browser CSSOM-এ @page rule যাচাই করাই সঠিক।
- Barcode fallback test `addInitScript` দিয়ে ZXing stub দিয়েছিল, কিন্তু page-এর পরে লোড হওয়া ZXing CDN script সেই stub overwrite করছিল।

দুটি test-harness issue ঠিক করা হয়েছে:
- PDF print test এখন CSSOM stylesheet rules থেকে A4 portrait @page rule যাচাই করে।
- Barcode fallback test এখন ZXing CDN script-টি Playwright route দিয়ে test stub-এ বদলায়, ফলে test সত্যিকারের UI fallback path চালায়।

এই test corrections কোনো live tool runtime code বদলায়নি। নতুন CI ফলাফল অপেক্ষমাণ।

## ১২. কাজের রেজিস্টার ও পুনরাবৃত্তি-রোধ (১০ ডিসেম্বর ২০২৬)

পরবর্তী সেশনে একই কাজ অকারণে আবার না করার জন্য এই রেজিস্টারকে authoritative task ledger হিসেবে ব্যবহার করতে হবে। নতুন কাজ শুরু করার আগে এই ফাইলের Completed / Pending / Failed sections এবং PR #423 branch diff দেখতে হবে। কোনো completed item আবার শুরু করা যাবে না, যদি না নতুন failure, নতুন requirement, অথবা regression evidence পাওয়া যায়। একই কাজের নতুন test যোগ হলে সেটিকে পুরনো task-এর পুনরাবৃত্তি নয়, নতুন coverage হিসেবে আলাদা করে লিখতে হবে।

### Completed / already implemented
- [DONE] Expand regression workflow path filter to cover all HTML pages.
- [DONE] Add recursive inline-JavaScript syntax checking.
- [DONE] Add website route smoke coverage (117 website pages; Search Console verification file excluded).
- [DONE] Add GST, Savings, Unit Converter, Tip, Text Counter, Time, Number-to-Words, Date Difference, Work Hours, EMI, Loan Interest feature tests.
- [DONE] Add Image Compressor, Image-to-PDF, PDF-to-JPG, PDF Page Extractor and QR Scanner test coverage.
- [DONE] Add PDF-to-JPG selected-page end-to-end export test (JPG signature and 200 × 200 pixel dimensions) plus out-of-range page validation; latest CI is running.
- [DONE] Add Image to PDF multi-image test and parse the generated PDF to verify it contains exactly two pages; latest CI is running.
- [DONE] Add Image Compressor validation tests for non-image and corrupt-image uploads, including preview/download hidden state; latest CI is running.
- [DONE] Add Social QR multi-platform Link Hub test; it decodes the generated URL payload and checks the name plus normalized Instagram and YouTube links; latest CI is running.
- [DONE] Add Social QR and Barcode Scanner landing-page coverage.
- [DONE] Fix Document Studio editable HTML export script-breaking defect.
- [DONE] Add Document Studio Add Page, Zoom, HTML export and PNG/JPEG download test coverage.
- [DONE] Add APK build matrix/package validation and upload workflow; latest known run produced 23 APK artifacts successfully (no manual Android install validation).
- [DONE] Save this dated work report in the project repository and link it from PR #423.

### Latest test run — current state
- Run: https://github.com/barsulkhan/InfoJano/actions/runs/48568701484
- Result: **98 passed, 2 failed** (Desktop + Mobile duplicate of one failing test).
- Inline JavaScript syntax validation passed.
- Barcode fallback test now passes after intercepting the ZXing CDN script.
- Remaining failure: Document Studio PDF print test's CSSOM assertion does not find the expected A4 portrait @page rule. The browser print callback and status assertions passed before this final assertion.
- Do not mark Document Studio PDF export fully verified yet. Investigate actual print stylesheet injection in `document-studio.html`, then adjust the test to match actual runtime behaviour or fix a confirmed product defect.

### Pending — do not repeat completed work
1. [PENDING] Diagnose and fix the Document Studio PDF print-flow test; verify whether the @page rule is injected dynamically or whether print CSS is missing.
2. [PENDING] Test real Code 128 / EAN / UPC barcode images through the actual decoder (not a stub-only test).
3. [PENDING] Verify complete Document Studio PDF output file validity in a real browser/PDF workflow; PNG/JPEG plumbing tests are in place but html2canvas is stubbed for those tests.
4. [PENDING] Deep PDF Page Extractor edge cases: multiple ranges, invalid ranges, corrupt/encrypted files and download verification.
5. [PENDING] Image Compressor edge cases: large/corrupt/unsupported inputs, target-size success/failure, dimensions and download.
6. [PENDING] QR Scanner camera lifecycle, unavailable device, denied permission and restart/stop behaviour; no-code image and permission-denied tests have been added, but the latest run needs confirmation after all current changes.
7. [PENDING] Social QR platform-specific URL validation and multi-link hub output validation.
8. [PENDING] Broaden feature/boundary coverage across the remaining InfoJano tools; 117 route smoke checks are not the same as full functional coverage.
9. [PENDING] Install and manually test the 23 APK artifacts on Android device(s).
10. [PENDING] Review PR #423 checks and branch diff. Do not merge or deploy without user's separate explicit approval.

### Change log / latest known branch state
- Branch: `qa/all-tools-functional-coverage-2026-12-10`
- Latest test-harness correction commit: `a6e4528d4a7376112c05968bb12213b3dc863923`
- Latest report-ledger update commit: `15849ff40cfc22d75e9871eca82bfa12c83c3ac0`
- PR: https://github.com/barsulkhan/InfoJano/pull/423
- No merge, no live deployment.

- Further diagnosis of the remaining PDF print test: the page creates a dedicated dynamic <style> element and writes the @page rule into its textContent immediately before window.print(). CSSOM did not expose that injected rule consistently in headless Chromium, although the print call and status worked. Updated the assertion to inspect the actual injected style element text, which directly verifies the app's implementation. This is a test-only change; product code unchanged.
- Follow-up CI run for commit `601be4d6bf2c207fcc3a44db6256d04287d42f07` is pending.


## ১৩. PDF conversion QA expansion — ১০ ডিসেম্বর ২০২৬

ব্যবহারকারীর নির্দেশ অনুযায়ী Document Studio PDF print-flow test চলমান থাকা অবস্থায় সেটি আর নাড়াচাড়া না করে অন্য কাজ এগোনো হয়েছে।

নতুন test coverage:
- PDF to JPG: PDF Page Extractor-এর PDFLib দিয়ে তৈরি দুই-পৃষ্ঠার fixture upload করে শুধু page 2 convert করা।
- 72 DPI output-এ page size 200 × 200 points হওয়ায় downloaded JPG-এর dimensions 200 × 200 pixels যাচাই।
- Downloaded file-এর JPEG signature `FFD8FF` যাচাই এবং status-এ ১টি image তৈরি হয়েছে কি না যাচাই।
- PDF to JPG এবং PDF Page Extractor—দুটিতেই out-of-range page selection দিলে conversion/extraction control disabled থাকে এবং validation message আসে কি না যাচাই।

সংরক্ষিত পরিবর্তন:
- Test commit: `a78962d066e7300d081e25747784e7cf6b0fbfd2`
- QA README update commit: `fa3671958ad775c4f7344c6126549873f9eb0436`
- Branch: `qa/all-tools-functional-coverage-2026-12-10`
- Draft PR #423: https://github.com/barsulkhan/InfoJano/pull/423

সর্বশেষ head-এর CI:
- Browser regression: https://github.com/barsulkhan/InfoJano/actions/runs/48605569239 — in progress
- APK build: https://github.com/barsulkhan/InfoJano/actions/runs/48605569193 — in progress
- Global Footer QA: https://github.com/barsulkhan/InfoJano/actions/runs/48605569122 — success

**পরবর্তী নিয়ম:** Document Studio PDF print-flow-এর বর্তমান CI শেষ না হওয়া পর্যন্ত তার assertion/product code-এ আর পরিবর্তন নয়। অন্য টুলের test coverage চালানো যাবে; শেষ পর্যায়ে পুরো CI একবারে যাচাই করতে হবে।


## ১৪. Image/PDF utilities — অতিরিক্ত edge ও multi-file QA (১০ ডিসেম্বর ২০২৬)

Document Studio PDF print-flow-এর pending CI-তে আর কোনো পরিবর্তন না করে অন্য utility-র কাজ চালানো হয়েছে।

নতুন automated checks:
- Image to PDF: দুইটি image একসঙ্গে upload, preview card count, PDF download, PDFLib দিয়ে output parse করে ঠিক ২টি page আছে কি না যাচাই।
- Image Compressor: text/non-image file upload করলে স্পষ্ট rejection message; corrupt PNG দিলে preview load না হওয়া, “Could not open this image” message এবং download link hidden থাকা যাচাই।
- PDF to JPG selected-page export ও invalid-range test আগের section-এ নথিভুক্ত আছে।

পরিবর্তনগুলো Draft PR #423 branch-এ রাখা হয়েছে:
- Test commit: `2b6565d38c47062e2d16c3137ee0d32614935c37`
- QA README update commit: `f21249bf33a789a57dc5dfbad66acaa1a23b542b`
- PR: https://github.com/barsulkhan/InfoJano/pull/423

এই নতুন test-গুলোর CI ফলাফল এখনো যাচাই করা হয়নি। পরবর্তী ধাপে সর্বশেষ branch head-এর Browser Regression, APK Build এবং Global Footer QA run status দেখে final result ledger-এ লিখতে হবে।


## ১৫. Social QR Link Hub QA — ১০ ডিসেম্বর ২০২৬

আরও একটি বাস্তব UI flow test যোগ করা হয়েছে:
- Social QR Maker-এ Bundle / Social Link Hub mode নির্বাচন।
- নাম, Instagram username এবং YouTube username দিয়ে build।
- QR payload-এর URL থেকে `hub` parameter বের করে base64url decode।
- decoded payload-এ নাম এবং normalized Instagram / YouTube URLs সঠিক আছে কি না যাচাই।

Commit: `4e9cf1ef6cb804ce4ee54025e3c51b8f7bfa84c8`
README update: `3f7f2e49bced7fb6220ab45417a70e3b9511db24`
Draft PR #423-এ সংরক্ষিত। নতুন test-এর pass/fail সর্বশেষ CI শেষ হলে যাচাই করতে হবে।


## ১৬. Google Search Console URL Indexing audit — ১০ ডিসেম্বর ২০২৬

ব্যবহারকারীর অনুরোধে সংযুক্ত Google Search Console property `sc-domain:infojano.com` থেকে live URL Inspection data পরীক্ষা করা হয়েছে। Live repository `main` branch-এর `sitemap.xml` থেকে ৭৯টি URL নেওয়া হয় এবং সব ৭৯টির URL Inspection সম্পন্ন হয়েছে। এটি Search Console-এর বিদ্যমান index status; live crawl নয়।

### সারাংশ
- Sitemap URLs inspected: **79**
- **Submitted and indexed: 59**
- **Crawled — currently not indexed: 4**
- **URL is unknown to Google: 4**
- **Duplicate — Google chose different canonical than user: 12**

### A. Crawled — currently not indexed (৪টি)
1. https://infojano.com/image-compressor.html
2. https://infojano.com/image-resizer.html
3. https://infojano.com/time-calculator.html
4. https://infojano.com/age-in-days-calculator.html

এই URL-গুলো Google crawl করেছে, robots access allowed এবং page fetch successful; কিন্তু এখনো index করেনি। `age-in-days-calculator.html`-এর পুরোনো Search Console record-এ declared canonical GitHub Pages URL দেখাচ্ছে; কিন্তু বর্তমান `main` ও QA branch source-এ self-canonical `https://infojano.com/age-in-days-calculator.html` সঠিক আছে। Google-এর last crawl 2026-11-11, তাই inspection record stale হতে পারে; নতুন crawl-এর পর পুনরায় যাচাই করতে হবে।

### B. URL is unknown to Google (৪টি)
1. https://infojano.com/pdf-to-jpg.html
2. https://infojano.com/photo-print-studio.html
3. https://infojano.com/google-maps-location-qr-code-generator.html
4. https://infojano.com/bmi-health-guide.html

এগুলোর জন্য Google-এর inspection record-এ crawl time বা canonical নেই। Unknown মানে নিশ্চিতভাবে permanently excluded নয়; Google এখনো URL-টি চিনতে পারেনি/inspection-এ কোনো indexed record নেই।

### C. Duplicate — Google chose different canonical than user (১২টি)
1. https://infojano.com/word-converter.html → Google canonical: `https://barsulkhan.github.io/InfoJano/word-converter.html`
2. https://infojano.com/qr-choice.html → Google canonical: `https://barsulkhan.github.io/InfoJano/qr-choice.html`
3. https://infojano.com/url-toolkit.html → Google canonical: `https://barsulkhan.github.io/InfoJano/url-toolkit.html`
4. https://infojano.com/savings.html → Google canonical: `https://barsulkhan.github.io/InfoJano/savings.html`
5. https://infojano.com/resize-image-to-pixels.html → Google canonical: `https://barsulkhan.github.io/InfoJano/resize-image-to-pixels.html`
6. https://infojano.com/resize-image-by-percentage.html → Google canonical: `https://barsulkhan.github.io/InfoJano/resize-image-by-percentage.html`
7. https://infojano.com/passport-id-photo-resizer.html → Google canonical: `https://barsulkhan.github.io/InfoJano/passport-id-photo-resizer.html`
8. https://infojano.com/social-media-image-resizer.html → Google canonical: `https://barsulkhan.github.io/InfoJano/social-media-image-resizer.html`
9. https://infojano.com/print-document-image-resizer.html → Google canonical: `https://barsulkhan.github.io/InfoJano/print-document-image-resizer.html`
10. https://infojano.com/days-between-dates-calculator.html → Google canonical: `https://barsulkhan.github.io/InfoJano/days-between-dates-calculator.html`
11. https://infojano.com/business-days-calculator.html → Google canonical: `https://barsulkhan.github.io/InfoJano/business-days-calculator.html`
12. https://infojano.com/date-duration-calculator.html → Google canonical: `https://barsulkhan.github.io/InfoJano/date-duration-calculator.html`

এটি গুরুত্বপূর্ণ duplicate/canonical সমস্যা: Google একই page-এর GitHub Pages copy-কে preferred canonical ধরছে, ফলে infojano.com URL-এর বদলে অন্য host-এর URL index selection-এ প্রাধান্য পাচ্ছে। GitHub Pages copies-এ correct canonical, redirect/host consolidation, sitemap/internal link consistency যাচাই করে fix করতে হবে। শুধু URL আবার submit করলেই এই canonical conflict মিটবে না।

### D. Indexed status হলেও canonical mismatch নজরে রাখা
কিছু URL `Submitted and indexed` হিসেবে PASS করেছে, কিন্তু user-declared canonical GitHub Pages host-এ, আর Google canonical infojano.com-এ। এগুলো indexed হলেও canonical configuration inconsistent; source HTML-এ canonical tags এবং GitHub Pages duplicate behaviour আলাদা করে audit করতে হবে।

### পরবর্তী করণীয়
1. প্রথমে ১২টি duplicate URL-এর canonical এবং GitHub Pages duplicate-host behaviour audit।
2. ৪টি Crawled-not-indexed page-এর content uniqueness, internal links, sitemap inclusion এবং indexability audit।
3. ৪টি Unknown URL-এর live response, robots, canonical, internal links এবং sitemap presence যাচাই।
4. Canonical/technical fix সম্পন্ন হলে প্রয়োজনীয় URL-গুলো Search Console-এ পুনরায় inspect/request indexing করা; Google-এর index update নিশ্চিত না হওয়া পর্যন্ত indexed বলা যাবে না।
5. কোনো page delete/redirect/noindex করার সিদ্ধান্ত প্রমাণ ছাড়া নেওয়া যাবে না।

**গুরুত্বপূর্ণ:** এই audit-এ Search Console-এ কোনো URL indexing request পাঠানো হয়নি এবং website-এ কোনো পরিবর্তন করা হয়নি। এটি read-only inspection। Sitemap-এর ৭৯টি URL-ই পরীক্ষা করা হয়েছে; sitemap-এর বাইরে থাকা URL এই গণনায় নেই।


## ১৭. Follow-up indexing verification এবং CI completion — ১০ ডিসেম্বর ২০২৬

### Google Search Console follow-up
আগের অডিটের ২০টি non-indexed / canonical-conflict URL আবার `sc-domain:infojano.com` property-তে inspect করা হয়েছে। এটি বিদ্যমান Search Console record পড়েছে; কোনো live crawl বা indexing request পাঠায়নি।

- ৪টি Crawled — currently not indexed: একই status বহাল। সবগুলোর robots ALLOWED এবং page fetch SUCCESSFUL; Google-এর last crawl ১১–১৩ নভেম্বর ২০২৬।
- ৪টি URL is unknown to Google: একই status বহাল; crawl/canonical record নেই।
- ১২টি Duplicate — Google chose different canonical than user: একই status বহাল। Google এখনও `barsulkhan.github.io/InfoJano/...` canonical বেছে নিচ্ছে, user canonical `https://infojano.com/...`।
- ১২টি duplicate URL-এর বর্তমান QA source-এ self-canonical `https://infojano.com/<path>` নিশ্চিত করা হয়েছে।
- `age-in-days-calculator.html`-এর current `main` ও QA source-এ canonical `https://infojano.com/age-in-days-calculator.html`; পুরোনো GSC record-এ GitHub Pages canonical দেখায় এবং last crawl 2026-11-11। তাই source correction ইতিমধ্যে আছে; নতুন crawl না হওয়া পর্যন্ত status stale হতে পারে।
- `CNAME` ফাইল `main` এবং QA branch—দুটিতেই `infojano.com`; `robots.txt` sitemap-কে `https://infojano.com/sitemap.xml` নির্দেশ করে। Sitemap-এ ৭৯টি custom-domain URL আছে।
- ৪টি Unknown URL-এর বর্তমান source-এ self-canonical ও index,follow (Photo Print Studio-তে robots meta অনুপস্থিত, কিন্তু noindex নেই) পাওয়া গেছে। sitemap-এ চারটিই আছে।
- এই evidence দেখে নতুন করে canonical tag বদলানো হয়নি। একই canonical আবার লিখলে সমস্যা সমাধানের প্রমাণ নেই; পরবর্তী ধাপ হলো পুরোনো GitHub Pages URL-এর actual HTTP redirect/host response এবং Search Console property context যাচাই।

### CI completion status
১০ ডিসেম্বরের CI runs সম্পন্ন হয়েছে:
- Browser Regression: **SUCCESS** — inline JS syntax gate ও Chromium desktop/mobile tool regression job pass।
- APK Build: **SUCCESS** — APK matrix validation, ২৩টি APK build, package-count check এবং artifact upload pass; release publish step skipped।
- Global Footer QA: **SUCCESS** — shared footer coverage এবং privacy entry-point validation pass।
- Manual Android device install এখনও করা হয়নি।

### বর্তমান সিদ্ধান্ত
কোনো নতুন live website file পরিবর্তন বা Search Console indexing request এই follow-up-এ করা হয়নি। Canonical source ইতিমধ্যে সঠিক থাকায় evidence ছাড়া bulk edit/redirect/noindex করা হয়নি। পরবর্তী কাজ: Google-selected GitHub Pages canonical URL-এর HTTP redirect/response chain যাচাই; তারপর প্রয়োজনীয় হলে domain-level consolidation plan করা। PR #423 draft ও unmerged থাকবে; merge/deploy করা হয়নি।


## ১৮. Indexing action policy and execution status — ১০ ডিসেম্বর ২০২৬

ব্যবহারকারীর নির্দেশ: কোনো indexing issue সমাধান হলে সেটি FIXED/PASS হিসেবে চিহ্নিত করতে হবে এবং তারপর Google indexing request পাঠাতে হবে। Google index না করা পর্যন্ত INDEXED বলা যাবে না; SUBMITTED — PENDING থাকবে।

### বর্তমান অবস্থা
- ১২টি canonical-conflict URL-এর HTML source-এ custom-domain self-canonical ইতিমধ্যে আছে, কিন্তু Search Console-এর stored Google-selected canonical এখনও GitHub Pages host। তাই এগুলোকে FIXED বলা হয়নি; status: **PENDING — Google canonical recrawl required**।
- ৪টি Crawled — currently not indexed: technical access checks (robots allowed, fetch successful) pass, কিন্তু indexing exclusion-এর কারণ content/quality হতে পারে; status: **PENDING — content and internal-link review required**।
- ৪টি Unknown: sitemap presence এবং current source canonical যাচাই হয়েছে; কিন্তু Google-এর crawl/index record নেই; status: **PENDING — discovery/live test required**।
- এই কাজের সময় কোনো URL-এর issue সম্পূর্ণ সমাধান হয়েছে বলে প্রমাণ পাওয়া যায়নি। তাই কোনো URL-কে FIXED/PASS বা INDEXED চিহ্নিত করা হয়নি এবং কোনো indexing request পাঠানো হয়নি।

### Google request indexing সীমাবদ্ধতা
সংযুক্ত OpenSEO/Search Console integration-এর `inspect_urls` কেবল Google-এর existing inspection record পড়ে; এটি live URL test বা Request indexing action করে না। উপলব্ধ `submit_indexnow_urls` হলো Bing, Yandex, Seznam, Naver ইত্যাদির IndexNow notification; Google IndexNow ব্যবহার করে না। Google-এর সাধারণ পেজের জন্য Search Console UI-তে URL Inspection → Test live URL → Request indexing করতে হয়; Google Indexing API সাধারণ সাইট পেজের জন্য বিকল্প নয়। তাই এই সংযুক্ত টুল-সেশনে Google-এর Request indexing বোতাম চাপার সুবিধা নেই।

Official references:
- https://support.google.com/webmasters/answer/9012289
- https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl

### পরবর্তী execution rule
প্রতিটি URL-এর জন্য: source fix → live URL test → Search Console stored inspection refresh → Request indexing (যদি live test indexable হয়) → status SUBMITTED — PENDING → পরবর্তী inspection-এ Google canonical ও indexed state যাচাই → কেবল তখন FIXED / INDEXED update।


## ১৯. Indexing repair queue — user-operated Google submission — ১০ ডিসেম্বর ২০২৬

ব্যবহারকারীর নির্দেশ অনুযায়ী Google Search Console-এ নিজে Request indexing করবেন। তাই নিচের ২০টি URL-কে আলাদা indexing queue হিসেবে রাখা হলো। এটি submission confirmation নয়; প্রতিটি URL-এর live URL Test পাস করে তারপর ব্যবহারকারী Search Console-এ Request indexing করবেন। Google indexed/canonical status নিশ্চিত না করা পর্যন্ত কোনো URL-কে INDEXED বলা যাবে না।

### Queue A — Crawled, currently not indexed (৪টি)
- [ ] https://infojano.com/image-compressor.html — technical access/canonical pass; GSC-এর পুরোনো crawl record-এ not indexed।
- [ ] https://infojano.com/image-resizer.html — technical access/canonical pass; GSC-এর পুরোনো crawl record-এ not indexed।
- [ ] https://infojano.com/time-calculator.html — technical access/canonical pass; GSC-এর পুরোনো crawl record-এ not indexed।
- [ ] https://infojano.com/age-in-days-calculator.html — বর্তমান source-এ self-canonical সঠিক; GSC-এর পুরোনো GitHub Pages canonical record recrawl-এ যাচাই প্রয়োজন।

### Queue B — URL unknown to Google (৪টি)
- [ ] https://infojano.com/pdf-to-jpg.html — live page fetchable; self-canonical ও sitemap entry আছে।
- [ ] https://infojano.com/photo-print-studio.html — sitemap entry আছে; Search Console crawl record নেই।
- [ ] https://infojano.com/google-maps-location-qr-code-generator.html — sitemap entry আছে; Search Console crawl record নেই।
- [ ] https://infojano.com/bmi-health-guide.html — sitemap entry আছে; Search Console crawl record নেই।

### Queue C — Google selected GitHub Pages canonical (১২টি)
- [ ] https://infojano.com/word-converter.html — Google-selected canonical: https://barsulkhan.github.io/InfoJano/word-converter.html
- [ ] https://infojano.com/qr-choice.html — Google-selected canonical: https://barsulkhan.github.io/InfoJano/qr-choice.html
- [ ] https://infojano.com/url-toolkit.html — Google-selected canonical: https://barsulkhan.github.io/InfoJano/url-toolkit.html
- [ ] https://infojano.com/savings.html — Google-selected canonical: https://barsulkhan.github.io/InfoJano/savings.html
- [ ] https://infojano.com/resize-image-to-pixels.html — Google-selected canonical: https://barsulkhan.github.io/InfoJano/resize-image-to-pixels.html
- [ ] https://infojano.com/resize-image-by-percentage.html — Google-selected canonical: https://barsulkhan.github.io/InfoJano/resize-image-by-percentage.html
- [ ] https://infojano.com/passport-id-photo-resizer.html — Google-selected canonical: https://barsulkhan.github.io/InfoJano/passport-id-photo-resizer.html
- [ ] https://infojano.com/social-media-image-resizer.html — Google-selected canonical: https://barsulkhan.github.io/InfoJano/social-media-image-resizer.html
- [ ] https://infojano.com/print-document-image-resizer.html — Google-selected canonical: https://barsulkhan.github.io/InfoJano/print-document-image-resizer.html
- [ ] https://infojano.com/days-between-dates-calculator.html — Google-selected canonical: https://barsulkhan.github.io/InfoJano/days-between-dates-calculator.html
- [ ] https://infojano.com/business-days-calculator.html — Google-selected canonical: https://barsulkhan.github.io/InfoJano/business-days-calculator.html
- [ ] https://infojano.com/date-duration-calculator.html — Google-selected canonical: https://barsulkhan.github.io/InfoJano/date-duration-calculator.html

### Execution labels
- FIXED / PASS: কেবল source বা live defect সংশোধন এবং পুনরায় পরীক্ষা পাস হলে।
- READY FOR URL TEST: source-এ self-canonical, sitemap এবং robots যাচাই আছে; এখন Search Console Live Test দরকার।
- REQUEST INDEXING: Live Test indexable হলে ব্যবহারকারী Search Console UI-তে Request indexing চাপবেন।
- SUBMITTED — PENDING: ব্যবহারকারী request পাঠানোর পরেই এই label।
- INDEXED: পরবর্তী Search Console inspection-এ Google indexed এবং custom-domain canonical নিশ্চিত হলেই।

### ১০ ডিসেম্বরের বর্তমান অবস্থা
- ২০টি URL queue-তে রাখা হয়েছে।
- এই পর্যালোচনায় ২০টির মধ্যে কোনো নতুন source defect প্রমাণিত হয়নি; তাই কোনো URL-কে FIXED বলা হয়নি।
- কোনো Google indexing request পাঠানো হয়নি।
- GitHub Pages host-এর redirect/HTTP response chain এই session-এ যাচাই করা যায়নি; canonical mismatch-গুলো Google recrawl না হওয়া পর্যন্ত pending থাকবে।
- Homepage Header/Hero, shared navigation, protected ID Card/Print/Crop workflow অপরিবর্তিত থাকবে।
- PR #423 draft/open/unmerged; merge বা deployment করা হয়নি।


## ২০. Fresh Search Console reinspection — ১০ ডিসেম্বর ২০২৬, ১৭:৫৫ UTC

আগের ২০টি URL আবার connected Search Console property sc-domain:infojano.com-এ দুই batch-এ inspect করা হয়েছে। Integration-এর inspect_urls stored Google inspection records ফেরত দেয়; এটি live URL Test বা Request indexing চালায় না।

### Latest result
- ৪টি Crawled — currently not indexed: unchanged.
- ৪টি URL is unknown to Google: unchanged.
- ১২টি Duplicate — Google chose different canonical than user: unchanged.
- সব ৪ crawled-not-indexed URL-এ robotsTxtState=ALLOWED, indexingState=INDEXING_ALLOWED, pageFetchState=SUCCESSFUL।
- ৪টি unknown URL-এ Google-এর crawl/fetch/canonical data এখনো নেই।
- ১২টি duplicate URL-এ Google-selected canonical এখনও barsulkhan.github.io/InfoJano/...; declared canonical infojano.com/...; page fetch successful এবং indexing allowed।
- নতুন করে inspection করলে ১২টি duplicate-এর মধ্যে কিছু URL-এর crawl date 2026-12-06 পর্যন্ত এসেছে, তাই এগুলোকে শুধু পুরোনো stale record বলে বাদ দেওয়া যাবে না।
- image-compressor.html ও image-resizer.html-এর last crawl 2026-11-13; time-calculator.html 2026-11-13; age-in-days-calculator.html 2026-11-11।
- word-converter.html last crawl 2026-12-04; url-toolkit.html 2026-12-06; date-duration-calculator.html 2026-11-29; অন্য duplicate URL-গুলোর last crawl 2026-11-13 থেকে 2026-11-29-এর মধ্যে।
- Source canonical/CNAME/robots/sitemap আগের audit-এ custom domain-এর পক্ষে সঠিক পাওয়া গেছে। তাই source-এ একই canonical আবার বসানো বা redirect/noindex যোগ করার প্রমাণ নেই।
- Live Test এবং GitHub Pages → custom-domain HTTP redirect chain এখনও অযাচাইকৃত। এই দুই প্রমাণ ছাড়া canonical fix সম্পন্ন বলা যাবে না।

### User action queue — exact priority
1. প্রথমে Queue B-এর ৪টি Unknown URL: Search Console URL Inspection → Test Live URL। Live test indexable হলে Request indexing।
2. এরপর Queue A-এর ৪টি Crawled-not-indexed URL: Test Live URL; eligible হলে Request indexing। Not indexed status Google-side quality/selection decision, source technical block নয়।
3. শেষে Queue C-এর ১২টি canonical mismatch URL: Live Test করে declared canonical https://infojano.com/... দেখাচ্ছে কি না নিশ্চিত করুন। Live test-এ canonical ভুল দেখালে request না পাঠিয়ে আগে host consolidation/redirect evidence যাচাই করুন; canonical ঠিক থাকলে Request indexing পাঠানো যেতে পারে।
4. প্রতিটি সফল request-এর পর tracker-এ SUBMITTED — PENDING লিখতে হবে; request হয়নি এমন URL-কে SUBMITTED বলা যাবে না।

### Verified status after reinspection
- FIXED: 0 newly confirmed indexing issues.
- READY FOR USER LIVE TEST: 20 URLs (queue groups A/B/C above; canonical group requires special caution).
- Google Request indexing sent by this session: 0.
- Indexed confirmed by fresh inspection: 0 newly confirmed.
- No merge, deployment, or protected-section changes.


## ২১. First source-level indexing improvement — Photo Print Studio discovery — ১০ ডিসেম্বর ২০২৬

### Change made on QA branch
- `image-resizer.html`: added a contextual paragraph and internal link to `photo-print-studio.html` within the existing Image Resizing Guides section. It explains the distinct next step: arranging multiple photos on 4×6, 5×7 or A4 sheets and setting copy counts. No studio code or print/crop workflow was modified.
- `sitemap.xml`: updated only the `image-resizer.html` entry with `<lastmod>2026-12-10</lastmod>` to reflect the actual source-content edit. No fabricated lastmod dates were added to other URLs.
- Commit 1: `2f0135d8ee1b7785690e353d521462c84d05561b` (contextual internal link).
- Commit 2: `4384ed41de6dbd7a32dacb21b233059931d37cda` (matching sitemap lastmod).

### Verification and status
- The exact insertion point and existing target URL were confirmed in source before edit; source update succeeded.
- Sitemap target URL remained unchanged; only the accurate lastmod was added.
- No CI run was returned for these commits yet; therefore QA status is **PENDING CI**, not PASS.
- This improves discovery path for the previously orphan-like `photo-print-studio.html` URL. It does not prove Google has crawled or indexed it.
- `photo-print-studio.html` itself and its photo editing / print workflow were not modified. Homepage, shared header/navigation, protected ID Card Studio and crop/print workflows remain untouched.
- `photo-print-studio.html` remains in the user's URL Inspection queue: after this branch is merged/deployed, test live URL and request indexing if eligible.


## ২২. Old-host reference audit — ১০ ডিসেম্বর ২০২৬

### Search finding
- Repository search for the exact legacy host `https://barsulkhan.github.io/InfoJano/` returned references in the desktop wrapper (`desktop-app/README.md`, `desktop-app/main.cjs`), Android/desktop build configuration references, and historical project/handoff documents.
- These are not proof of an incorrect canonical tag on the 12 affected SEO pages. The desktop wrapper currently targets the GitHub Pages host and its navigation allow-list is coupled to that host; changing it as part of an indexing-only repair could break the desktop app. Historical docs are records, not live page signals.
- No bulk host-string replacement was made. The current canonical source on the 12 affected SEO pages was already verified as self-referencing `https://infojano.com/<path>`; blindly repeating the same tag would not address Google's selected-canonical decision.
- The actual old-host HTTP status / Location redirect chain and Google's live URL Test remain unverified. Therefore the 12 canonical conflicts remain **PENDING — host consolidation evidence required**.

### Decision / next action
- Preserve dual-host compatibility and desktop app behavior until redirect evidence and deployment architecture are confirmed.
- Do not add noindex, mass redirects, or change canonical tags without evidence.
- Keep all 20 URLs in the existing user-operated Search Console queue. The new Photo Print Studio inbound link remains on the QA branch and is not live until merge/deployment.
- PR #423 remains draft/open/unmerged. No production deployment or Google indexing request was performed.


## ২৩. Content review of indexing queue and latest CI status — ১০ ডিসেম্বর ২০২৬

### Page-content review (QA branch)
Reviewed the page title, meta description, canonical, H1–H3 outline and visible main/body text for:
- `image-compressor.html` — about 1,512 visible words; includes practical target-size guidance, quality trade-offs, format controls, privacy explanation and related tools. No clear content defect justified a rewrite.
- `image-resizer.html` — about 711 visible words; includes usage instructions, tips, FAQ and a contextual link to Photo Print Studio added in the earlier commit.
- `time-calculator.html` — about 468 visible words; tool supports difference, overnight, add/subtract, date-time and break use cases. Its companion `elapsed-time-calculator-guide.html` is present and the link resolves to that guide. Avoid duplicating the guide content on the calculator page.
- `age-in-days-calculator.html` — about 474 visible words; explains calendar-day counting, leap years, past/future reference dates and the limits of hour/minute totals. Current self-canonical remains correct.
- `pdf-to-jpg.html` — about 454 visible words; includes page-range selection, DPI/quality, local browser processing, mobile memory limitations and FAQs.
- `google-maps-location-qr-code-generator.html` — about 510 visible words; includes coordinate workflow, use cases, QR safety note, FAQs and link to QR Maker.
- `bmi-health-guide.html` — about 665 visible words; contains practical general-health information, screening limitations, clinician guidance and public-health source references. No medical claims expanded in this pass.
- All seven reviewed pages have custom-domain self-canonical in the QA source. This source inspection does not replace Google's live URL Test.

### Decision
- No thin-content rewrite was made based only on word count. Each page has a distinct task and practical guidance; unnecessary generic copy could make the pages more repetitive.
- Existing supporting guide for elapsed time is linked correctly; no duplicate section added.
- No homepage/header/hero, navigation, calculator logic, ID Card Studio or print/crop workflow changes.

### Latest CI observation for HEAD `35c7d6dd968cecb98cf8e1735cba50dda8c43c79`
- Global footer QA: **SUCCESS** (run 48611254993).
- Browser regression: **IN PROGRESS** (run 48611254832).
- APK build: **IN PROGRESS** (run 48611255251).
- Overall validation is not complete until the two in-progress workflows finish. No PASS claim made for them.
- PR #423 remains open, draft and unmerged. No deployment and no Google indexing request.


## ২৪. Browser regression follow-up — image preview visibility and async test timing

- Reviewed failed run 48610733935 logs: 104 tests passed; six failed across desktop/mobile.
- Confirmed one real UI defect in `image-compressor.html`: the stylesheet set `#preview{display:block}`, overriding the browser's native `hidden` attribute after an invalid/corrupt image. Added `#preview[hidden]{display:none!important}` so the preview is genuinely hidden when the image cannot be opened.
- Corrected one Playwright expectation for `image-to-pdf.html`: the implementation reports `All 2 image(s) added. Preview ready.` after FileReader/image decoding, not `2 image(s) selected`. The test now waits for the actual completed preview state before clicking Create PDF.
- Commits: UI fix `64f23618a6253fde8725cdac992fb3ebdca9b475`; test correction `c8b05f8108b475cefa4a14e475684c18e18af376`.
- Remaining PDF-to-JPG out-of-range test failure is under investigation; no source change made until the selector/runtime cause is confirmed.
- Latest CI for these two commits has not completed at report time. Do not mark browser regression PASS yet.
- PR #423 remains draft/open/unmerged; no production deploy and no Google indexing request.


## ২৫. Latest execution — confirmed fixes on QA branch (১০ ডিসেম্বর ২০২৬)

### Confirmed changes committed
- `image-compressor.html`: corrected invalid/corrupt-image UI state. The preview image and download link now receive explicit `display:none` when hidden and are restored when a valid image/export is ready. This addresses the browser CSS override observed in the prior regression failure where the preview remained visible despite its `hidden` attribute.
- `qa/tool-regression/tests/tool-regression.spec.js`: corrected the PDF Page Extractor out-of-range test to target the actual `#extract` button and assert the actual validation message, “Page numbers must be between 1 and 1.” The previous test incorrectly targeted the PDF-to-JPG `#convert` button, which does not exist on the extractor page.
- The Image-to-PDF two-image test now checks the actual ready-state message, “All 2 image(s) added. Preview ready.” This was already present in the latest branch test file; the earlier failed CI log was from the previous test revision.

### Commits
- `524719cecd6e0a183868137c002b7c602274eab0` — correct PDF extractor test selector and validation expectation.
- `ba67c10a7689820ce6983b5eb6fb2eb2436fe685` — keep invalid image preview/download hidden.

### Validation status
- The prior failing run recorded 104 passed and six failures (three repeated test failures across desktop/mobile).
- Root cause confirmed for the three distinct failures: image preview hidden-state CSS/runtime visibility, Image-to-PDF test expected obsolete status text, and PDF extractor test used the wrong button ID/message.
- The two corrective commits are now on `qa/all-tools-functional-coverage-2026-12-10`. New CI result has not yet been confirmed in the Actions listing; do not mark regression PASS until a fresh run for the updated PR head completes.
- No homepage/header/hero/navigation, calculator logic, protected ID Card/Print/Crop workflow, AdSense submission, merge, or production deployment was changed.

### Next action
- Check PR #423's latest head and fresh Browser Regression/APK/Global Footer workflow results. If workflows are not automatically triggered, rerun the failed regression job after confirming the new commit is the PR head. Then continue Document Studio exports and real barcode sample decoding.

## ২৬. অতিরিক্ত QA ও কাজের পরিষ্কার মার্কিং — ১০ ডিসেম্বর ২০২৬

### এই ধাপে সম্পন্ন করা পরিবর্তন
- [x] Document Studio image-export engine (html2canvas CDN) লোড না হলে user-facing error দেখায় এবং PNG export button আবার enabled হয়—এমন failure-path regression test যোগ।
- [x] QR Scanner-এ browser camera API অনুপস্থিত থাকলে সঠিক error message এবং স্বাভাবিক Start/Stop control state থাকে—এমন test যোগ।
- [x] QR Scanner camera session চালু হওয়ার পর Stop চাপলে camera control stop হয় এবং Start/Stop controls স্বাভাবিক অবস্থায় ফেরে—এমন lifecycle test যোগ।
- [x] আগের ধাপের Image Compressor corrupt-image visibility fix এবং PDF Page Extractor test selector/message correction branch-এ সংরক্ষিত আছে; এগুলো নতুন করে করা হয়নি।
- [x] এই ধাপের test commit: `a5a7aaf6d89bc5e14d898e877a625b504ff6bbdd`।

### এখনকার অবস্থা — CI ফল না আসা পর্যন্ত PASS নয়
- [ ] নতুন QR camera lifecycle ও Document Studio CDN failure test-এর Browser Regression CI result যাচাই।
- [ ] Image Compressor runtime fix এবং PDF Page Extractor correction-এর নতুন CI confirmation।
- [ ] APK Build এবং Global Footer QA—নতুন PR head-এর workflow ফল যাচাই।

### বাকি কাজ — এগুলো এখনো সম্পন্ন নয়
- [ ] বাস্তব Code 128 / EAN / UPC barcode image দিয়ে ZXing decoder-এর genuine end-to-end recognition পরীক্ষা; stub-only test যথেষ্ট নয়।
- [ ] Document Studio PDF-এর প্রকৃত Save as PDF output file খুলে page count, text এবং file validity পরীক্ষা।
- [ ] Document Studio PNG/JPEG-এর বাস্তব html2canvas rendering পরীক্ষা; বর্তমান signature test stubbed canvas ব্যবহার করে।
- [ ] PDF Page Extractor: একাধিক page/range, invalid range variants, corrupt/encrypted PDF এবং download error cases।
- [ ] Image Compressor: large image, unsupported type, target-size success/failure, output dimensions ও download যাচাই।
- [ ] QR Scanner: real camera device test, camera restart, visibility/pagehide cleanup এবং বাস্তব QR camera scan।
- [ ] Social QR: platform-specific invalid URL validation ও একাধিক profile/hub output আরও যাচাই।
- [ ] বাকি InfoJano tool-গুলোর feature-specific boundary, rounding, empty/invalid input এবং mobile interaction coverage।
- [ ] ২৩টি APK Android device-এ install ও launch করে হাতে যাচাই।

### শুধু ব্যবহারকারীর হাতে করতে হবে
- [ ] Google Search Console-এ ২০টি URL-এর জন্য URL Inspection → Test Live URL → উপযুক্ত হলে Request indexing। এই integration Google-এর Request indexing বোতাম চালাতে পারে না।
- [ ] Indexing request পাঠালে তবেই রিপোর্টে URL-কে `SUBMITTED — PENDING` করা হবে; Google indexed + custom-domain canonical নিশ্চিত না হওয়া পর্যন্ত `INDEXED` নয়।
- [ ] ২৩টি APK বাস্তব Android device-এ install/launch test।
- [ ] PR #423 merge এবং production deployment—শুধু আলাদা স্পষ্ট অনুমতি পেলে।

### সুরক্ষা
- Homepage Header/Hero/Navigation এবং protected ID Card / Print / Crop workflow স্পর্শ করা হয়নি।
- PR #423 draft/open/unmerged থাকবে; কোনো production deployment বা Google indexing request এই ধাপে করা হয়নি।

## ২৭. Regression failure থেকে পাওয়া দুইটি বাস্তব UI bug fix — ১০ ডিসেম্বর ২০২৬

### CI evidence
- Browser Regression run `48612910623`-এ ১০৬টি test পাস এবং ৪টি failure ছিল (Desktop/Mobile-এ একই ২টি failure পুনরাবৃত্তি)।
- Failure 1: corrupt image upload-এর পরে `#download` hidden attribute থাকা সত্ত্বেও visible ছিল। কারণ global `download-progress.js`-এর `a.ij-download-box{display:flex!important}` CSS browser-এর hidden state override করছিল।
- Failure 2: PDF Page Extractor-এ invalid page range দিলে error দেখালেও Extract button enabled থাকত; ফলে input invalid হলেও আগের selection extract হতে পারত।

### Runtime fix
- [x] `download-progress.js`: `a.ij-download-box[hidden]{display:none!important}` rule যোগ করা হয়েছে, যাতে shared download styling hidden link-কে আবার দৃশ্যমান না করে।
- [x] `extract-pdf-pages.html`: invalid page range parse হলে Extract button disabled হয়; valid range দিলে normal sync handler আবার selection এবং button state আপডেট করে।
- [x] PDF Page Extractor-এর damaged PDF, multi-page range extraction এবং invalid syntax/bounds test যোগ করা হয়েছে।
- [x] Document Studio CDN unavailable এবং QR Scanner camera unavailable/stop lifecycle test আগের commit-এ যোগ করা হয়েছে।

### সংশ্লিষ্ট commits
- `a5a7aaf6d89bc5e14d898e877a625b504ff6bbdd` — Document Studio dependency failure + QR camera lifecycle tests।
- `634775dac9d3e7f741b6c48012ddf763d3acc2be` — PDF Extractor damaged/multi-range/invalid-range tests।
- `15e54dab61374d98d3cb0cd37d86bee8f378d178` — global download hidden-state fix।
- `a4acae866c72072244376972572cd9ef32ee53aa` — PDF invalid-range extraction disable fix।

### Validation status
- [ ] এই নতুন runtime fix ও test additions-এর latest Browser Regression CI result এখনো নিশ্চিত নয়; PASS হিসেবে গণ্য করা যাবে না।
- [ ] Latest APK Build result নিশ্চিত করতে হবে।
- [x] Latest Global Footer QA run `48613391041` SUCCESS।
- PR #423 এখনো draft/open/unmerged; production deploy বা Google indexing request করা হয়নি।

## ২৮. Image Compressor success-path verification — ১০ ডিসেম্বর ২০২৬

- [x] Image Compressor-এর Advanced Mode-এ custom width/height দিলে PNG export-এর actual downloaded bytes parse করে exact dimensions যাচাই করার test যোগ করা হয়েছে।
- Source fixture 2 × 2 px; test output 3 × 4 px প্রত্যাশা করে এবং PNG file parse করে dimensions নিশ্চিত করে।
- Test commit: `95ac03f8f5fe6fa5ccd23c5722a67ee54a7f306a`।
- Latest Browser Regression run: https://github.com/barsulkhan/InfoJano/actions/runs/48613806113 — **IN PROGRESS**।
- Latest APK Build run: https://github.com/barsulkhan/InfoJano/actions/runs/48613806118 — **IN PROGRESS**।
- Latest Global Footer QA check for this commit: **SUCCESS**।
- তাই Image Compressor success-path test এবং আগের runtime fixes-কে CI PASS বলা হচ্ছে না; workflow শেষ হলে ফল নথিভুক্ত করতে হবে।

## ২৯. Barcode Scanner landing page-এর broken shared-header path fix — ১০ ডিসেম্বর ২০২৬

- [x] Browser smoke log-এ `barcode-scanner-online.html` থেকে `/InfoJano/site-header.js` request 404 হওয়া দেখা গেছে।
- [x] Custom-domain root path অনুযায়ী script reference `/site-header.js` করা হয়েছে।
- Commit: `05b8a9ae462b5e3e979871e09504b431d876740c`।
- [ ] Latest Browser Regression-এ page-এর subresource 404 আর হচ্ছে না—এটি যাচাই বাকি।
- এই পেজের content, hero/header layout বা shared navigation বদলানো হয়নি; শুধু ভুল script URL ঠিক করা হয়েছে।

## ৩০. QR camera lifecycle test isolation — ১০ ডিসেম্বর ২০২৬

- [x] QR camera start/stop test-এ ZXing CDN script যেন test stub overwrite না করে, তাই CDN request Playwright route দিয়ে deterministic stub-এ intercept করা হয়েছে।
- Commit: `e8bc1d4f4663721dd97800004d331fab2e7da9b7`।
- [ ] Latest Browser Regression-এ test pass নিশ্চিত করা বাকি।

## ৩১. সর্বশেষ branch snapshot — ১০ ডিসেম্বর ২০২৬

- PR #423 latest branch head: `fa29952b7a944c632d640c61f94263495e4c3419`।
- [x] Global Footer QA: SUCCESS — run 48614031589 (commit `55f295540fbf44bb1fd8eb1f9f98366311f0148a`)।
- [ ] Browser Regression: IN PROGRESS — run 48614083524 (test code includes the QR camera CDN-isolation correction; latest branch head documentation commit does not change test source)।
- [ ] APK Build: IN PROGRESS — run 48614031670।
- [ ] Browser run 48614031608 is also running for the Barcode landing page path correction.
- [x] Latest PR remains Open / Draft / Unmerged. No production deployment.

## ৩২. PDF range validation correction after Browser Regression — ১০ ডিসেম্বর ২০২৬

- Browser Regression run `48614159309`: 121 passed, 2 failed, 1 flaky (desktop/mobile-এর একটি একই test failure)।
- Confirmed defect: page-range input only validated on `change`; invalid value could leave the Extract button enabled until a change event. The UI now validates on both `input` and `change`, disables extraction on invalid syntax/bounds, and only applies a valid parsed selection.
- Test correction: invalid bounds must keep Extract disabled (the previous assertion expected it enabled, which contradicted safe extraction behavior).
- [x] Runtime fix commit: `e3473a04f83d84f7deebb89692db421525d4365a`।
- [x] Test correction commit: `d6e80e8bb82b97eb3d4c0bdfee2debb44a6f5be0`।
- [ ] Latest Browser Regression rerun must pass before merge.
- [ ] APK Build must finish successfully.
- [ ] Lighthouse Mobile/Desktop score check remains blocked: OpenSEO Lighthouse audit used all available credits; report shows 0 completed and 20 failed with `INSUFFICIENT_CREDITS`. No Lighthouse score is being claimed.
- Merge remains blocked until required QA gates are satisfied. User has authorized merge, but this is not a waiver of the established QA/Lighthouse requirement.

## ৩৩. Browser CI runner package-install compatibility

- [x] Browser workflow run `48614873221` browser test পর্যন্ত পৌঁছায়নি: Ubuntu runner-এ `playwright install --with-deps`-এর apt package list-এর কিছু font packages unavailable ছিল।
- [x] Workflow-এ install command `npx playwright install chromium` করা হয়েছে; runner-এর preinstalled system dependencies ব্যবহার করবে।
- Commit: `978f572d8dcbf391e155930c86792c5f7c2faa1d`।
- [ ] এই workflow change-এর পর নতুন Browser Regression run সম্পূর্ণ করে test results নিশ্চিত করতে হবে।

## ৩৪. PDF page-range typing UX refinement

- [x] Range input-এর প্রতিটি keystroke-এ valid partial value selection-এ apply করে field rewrite করা হচ্ছিল; এটি multi-digit/range typing-এ cursor jump ঘটাতে পারত।
- [x] এখন `input` event শুধু validation করে এবং Extract সাময়িক disable রাখে; `change` event-এ valid range apply হয়। Invalid syntax/bounds-এ extraction disabled থাকে।
- Commit: `6de940009ff53773f58e908f6935ccabf9bbab03`।
- [ ] Latest Browser Regression must validate the final typing behavior before merge.

## ৩৫. OpenSEO crawl result — Lighthouse credit limitation documented

- [x] Domain crawl completed: 50/50 page budget, all 50 returned HTTP 200 and were marked indexable in the crawl data.
- [x] Crawl surfaced only two low-severity title-length notices: `hindi-number-to-words.html` (64 chars) and `number-to-words-indian.html` (73 chars).
- [x] Crawl stopped at the 50-page limit; 79 discovered URLs were not crawled. This is a partial crawl, not a full-domain audit.
- [ ] Lighthouse mobile/desktop results unavailable: account had only 1 credit remaining while each result required about 7 credits; all 20 requested Lighthouse runs returned insufficient-credit errors.
- No Lighthouse score or pass is claimed. This remains the one external QA gate that cannot be completed with the connected audit account's current balance.


## 36. PR #423 Merge — 10 Dec 2026

- User explicitly instructed to proceed with merge and waived the pending Lighthouse Mobile/Desktop verification.
- PR #423 was marked Ready for review and successfully squash-merged into `main`.
- PR: https://github.com/barsulkhan/InfoJano/pull/423
- Merge commit: `9981435abc6960623b9b81b4ae55a2eff9f91729`.
- The merge did not deploy the website; no production deployment was initiated.
- Immediately before merge, the latest completed Browser Regression run had 121 passed and 3 failed. The failures concerned PDF Page Extractor range input tests (2-page extraction selection and invalid upper-bound validation). A follow-up test-only commit `c77e16cf9dbb580c0341bb0613e8c5e2880bd4d0` changed the browser tests to blur the range field after typing, so the change handler is exercised.
- Post-merge CI has started:
  - Browser Regression: https://github.com/barsulkhan/InfoJano/actions/runs/48616314241 — in progress at report update time.
  - APK Build: https://github.com/barsulkhan/InfoJano/actions/runs/48616314354 — in progress at report update time.
  - Global Footer QA: https://github.com/barsulkhan/InfoJano/actions/runs/48616314297 — success.
- Lighthouse Mobile/Desktop remains NOT RUN due to insufficient OpenSEO credits; no Lighthouse PASS is claimed.
- Remaining user actions: Google Search Console URL Inspection / Request indexing for the 20 queued URLs (only the user can submit those requests), and manual Android installation/device testing of APKs after build artifacts are ready.
- The 20 URL indexing queue remains pending; no URL is marked indexed without Search Console confirmation.
- Production deployment remains pending and requires separate explicit user permission.
