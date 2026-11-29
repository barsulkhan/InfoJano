# InfoJano — কাজের লগ ও পরবর্তী করণীয়
**তারিখ:** 2026-11-29  
**রিপোজিটরি:** https://github.com/barsulkhan/InfoJano  
**লাইভ সাইট:** https://infojano.com

## অপরিবর্তনীয় ডিজাইন নির্দেশনা
ব্যবহারকারীর স্পষ্ট নির্দেশ: হোমপেজসহ সাইটের প্রতিটি পেজের **হিরো ব্যানার, হেডার এবং নেভিগেশন** কোনোভাবেই পরিবর্তন করা যাবে না।

এই অংশগুলোকে protected / no-touch scope হিসেবে ধরতে হবে:
- হোমপেজের hero banner
- সব পেজের header
- সব পেজের navigation / menu
- এগুলোর লেখা, রং, spacing, layout, responsive আচরণ, markup ও styling

কোনো ভবিষ্যৎ কাজের জন্য এই অংশে পরিবর্তন অপরিহার্য মনে হলে:
1. আগে পরিবর্তনের কারণ ও প্রভাব লিখে রিপোর্ট করতে হবে।
2. বিকল্প সমাধান খুঁজতে হবে যাতে protected অংশ অপরিবর্তিত থাকে।
3. ব্যবহারকারীর আলাদা, নির্দিষ্ট অনুমোদন ছাড়া protected অংশে কোনো পরিবর্তন করা যাবে না।

## বর্তমান যাচাইয়ের ফল

### 1. Crawl ও পেজ স্বাস্থ্য
- সর্বশেষ crawl-এ ৫০টি পেজ পরীক্ষা হয়েছে; সব ৫০টি HTTP 200, indexable এবং sitemap-এ পাওয়া গেছে।
- Missing title, missing image alt, broken link, duplicate metadata, canonical conflict বা thin-content issue crawl report-এ পাওয়া যায়নি।
- Crawl page cap পূর্ণ হয়েছে; আরও ৭৭টি discovered URL তখনও crawl হয়নি।
- `currency-converter.html` এবং `url-toolkit.html`-এ মাত্র একটি করে internal link দেখা গেছে; internal discovery উন্নত করার সুযোগ আছে, তবে এটি নিশ্চিত ত্রুটি নয়।
- আগের Image Resizer title-length warning সর্বশেষ crawl-এ আর দেখা যায়নি।

### 2. Google Search Console / canonical সমস্যা
- ১০টি URL-এ Google এখনও `barsulkhan.github.io/InfoJano/` host-কে canonical হিসেবে বেছে নিচ্ছে, যেখানে পেজের declared canonical `https://infojano.com/`।
- প্রভাবিত URL:
  - qr-choice.html
  - savings.html
  - resize-image-to-pixels.html
  - resize-image-by-percentage.html
  - passport-id-photo-resizer.html
  - social-media-image-resizer.html
  - print-document-image-resizer.html
  - days-between-dates-calculator.html
  - business-days-calculator.html
  - date-duration-calculator.html
- Homepage, Contact, Privacy Policy, discount-pt-br, percentage, number-to-words এবং qr-maker indexed/Submitted and indexed অবস্থায় দেখা গেছে।
- About URL Google-এর কাছে unknown; Image Compressor ও Image Resizer crawled but currently not indexed।

### 3. Search performance
- Search Console-এর সর্বশেষ সম্পূর্ণ দৈনিক ডেটা ২৬ নভেম্বর পর্যন্ত পাওয়া গেছে।
- ১৯ নভেম্বরের পর impressions ও average position-এ উল্লেখযোগ্য অবনতি দেখা গেছে; কারণ এখনও নিশ্চিত নয়।
- ২৮ দিনের country report-এ Brazil: 3,796 impressions / 1 click; India: 1,070 impressions / 5 clicks। Brazil-এর impression বেশি হলেও CTR খুব কম।
- শেষ কয়েক দিনের ডেটা অসম্পূর্ণ হতে পারে; তাই trend-কে সতর্কতার সঙ্গে ব্যাখ্যা করতে হবে।

### 4. AdSense ও প্রযুক্তিগত যাচাই
- Source-এর `ads.txt`-এ publisher record পাওয়া গেছে: `google.com, pub-2908196513377151, DIRECT, f08c47fec0942fa0`।
- `robots.txt` সব crawler allow করে এবং sitemap নির্দেশ করে; sitemap-এ ৭৫টি HTTPS `infojano.com` URL রয়েছে।
- AdSense account approval, Policy Center, CMP/consent এবং Google-side ads.txt status এই audit থেকে নিশ্চিত করা যায়নি।
- Cloudflare redirect rule এবং www/non-www redirect-এর বর্তমান live HTTP status/Location header সরাসরি যাচাই করা যায়নি।
- Lighthouse run credit limitation-এর কারণে সম্পন্ন হয়নি; তাই performance/accessibility/Core Web Vitals score সম্পর্কে কোনো দাবি করা হচ্ছে না।

## পরবর্তী করণীয় — অগ্রাধিকার অনুযায়ী

### P0 — Canonical / indexing
1. দশটি canonical mismatch URL-এর Google-selected canonical পুনরায় পর্যবেক্ষণ।
2. Search Console-এ পুরোনো GitHub Pages property এবং domain property-র URL inspection data মিলিয়ে দেখা।
3. Internal links, sitemap, canonical tags ও redirect chain-এ পুরোনো host reference আছে কি না—শুধু read-only audit করা।
4. সমাধানের প্রস্তাব ও ঝুঁকি লিখে তারপরই পরিবর্তনের অনুমোদন চাওয়া।

### P1 — Crawl coverage ও discovery
1. বাকি ৭৭টি discovered URL ধাপে ধাপে crawl করা।
2. Currency Converter ও URL Toolkit-এ প্রাসঙ্গিক internal linking opportunity পরীক্ষা করা।
3. About, Image Compressor ও Image Resizer-এর indexing status পর্যবেক্ষণ করা।

### P1 — AdSense readiness
1. Owner account থেকে AdSense approval/Policy Center status যাচাই।
2. AdSense-এর authorized sites ও ads.txt status যাচাই।
3. CMP/consent requirements এবং target audience/দেশ অনুযায়ী consent implementation যাচাই।
4. কোনো approval বা compliance status প্রমাণ ছাড়া confirmed বলা যাবে না।

### P2 — Performance ও live infrastructure
1. Lighthouse/PageSpeed audit credit বা বিকল্প browser environment পাওয়া গেলে চালানো।
2. Cloudflare dashboard থেকে redirect rule read-only যাচাই এবং public HTTP response headers পরীক্ষা।
3. desktop-app ও Android configuration-এ থাকা পুরোনো GitHub Pages URL-গুলো আলাদা করে inventory করা; অনুমোদন ছাড়া bulk replace নয়।

## কাজের নিরাপত্তা সীমা
- Hero banner, header ও navigation অপরিবর্তিত থাকবে।
- এই রিপোর্টের commit ছাড়া বর্তমান কাজের পরিধিতে কোনো live code, asset, DNS, Cloudflare, hosting, redirect বা AdSense setting পরিবর্তন করা হয়নি।
- পরবর্তী implementation-এর আগে affected file list, exact diff, risk এবং rollback plan প্রস্তুত করতে হবে।
- Protected design area ছুঁয়ে যায় এমন diff বাদ দিতে হবে; প্রয়োজন হলে কাজ থামিয়ে ব্যবহারকারীর নির্দিষ্ট অনুমোদন নিতে হবে।

## পরিবর্তন লগ
- 2026-11-29: এই কাজের লগ তৈরি; বিদ্যমান audit ফলাফল ও পরবর্তী করণীয় একত্রিত করা হয়েছে।


## 2026-11-29 — কাজ শুরুর পর অতিরিক্ত read-only তদন্ত

### Canonical source বনাম Google-এর পছন্দ
- Search Console-এর ১০টি canonical mismatch URL আবার inspect করা হয়েছে। সব ১০টির fetch successful, robots allowed এবং indexing allowed।
- একই ১০টি repository HTML file-এ self-referencing canonical `https://infojano.com/<নিজস্ব-পথ>` পাওয়া গেছে; ওই ১০টি ফাইলে পুরোনো `barsulkhan.github.io` host string নেই।
- তবু Google-এর stored inspection result-এ সব ১০টির Google-selected canonical এখনও `https://barsulkhan.github.io/InfoJano/<পথ>`। অর্থাৎ শুধু canonical tag ভুল—এমন প্রমাণ নেই; Google পুরোনো host-এর duplicate/legacy signals এখনও ধরে রেখেছে।
- পুরোনো GitHub Pages URL থেকে শুরু করা একটি ১০-পেজ crawl-এর returned startUrl `https://infojano.com/qr-choice.html` হয়েছে এবং crawl করা সব ১০টি পেজ custom domain-এ HTTP 200। এটি পুরোনো host থেকে custom domain-এ redirect/normalization হওয়ার ইঙ্গিত দেয়, কিন্তু audit output-এ source HTTP status বা Location header প্রকাশিত হয়নি। তাই 301/308 status এখনও নিশ্চিত বলা যাচ্ছে না।
- Search Console account-এ `https://barsulkhan.github.io/InfoJano/` আলাদা verified URL-prefix property হিসেবে আছে; বর্তমান প্রকল্প `sc-domain:infojano.com`-এ যুক্ত। এই প্রকল্পের property binding না বদলানোয় পুরোনো property-র index status আলাদাভাবে পরীক্ষা করা হয়নি।

### পুরোনো host reference inventory
- Exact old-host source search-এ বর্তমান app/build files-এ reference পাওয়া গেছে: `desktop-app/README.md`, `desktop-app/main.cjs`, `android/app/build.gradle`, এবং desktop/APK build workflow files।
- আরও কিছু historical project notes ও backup-এ পুরোনো host URL আছে। এগুলো সব live website-এর SEO source নয়।
- এই references-এ bulk replace করা হয়নি। Desktop/Android app release URL-এ পরিবর্তন করলে app navigation/build behavior প্রভাবিত হতে পারে; আলাদা scope ও owner approval প্রয়োজন।

### Brazil / Search Console recheck
- 2026-10-30 থেকে 2026-11-26 পর্যন্ত final GSC country data: Brazil 3,796 impressions / 1 click; India 1,070 / 5 clicks।
- Brazil-filtered page rows-এ `percentage-pt-br.html` 74 impressions (average position 31.3) এবং `discount-pt-br.html` 20 impressions (average position 55.5) দেখা গেছে। এই দুই PT-BR landing page-এর Brazil ranking দুর্বল; শুধু অনুবাদ থাকলেই যথেষ্ট নয়—query-to-page relevance, content usefulness ও SERP intent পরীক্ষা দরকার।
- একই সময় Brazil query list-এ Portuguese এবং English—দুই ধরনের query-ই আছে। এটি থেকে একা কোনো algorithm update বা technical failure-এর কারণ প্রমাণ হয় না।
- আগের সময়সীমা 2026-10-02 থেকে 2026-10-29-এর জন্য একই Search Console connector কোনো row ফেরত দেয়নি; তাই এই সংযোগের মাধ্যমে আগের ২৮ দিনের সঙ্গে নির্ভরযোগ্য সংখ্যাগত তুলনা করা যায়নি।

### Crawl coverage / নতুন audit
- আগের ৫০-পেজ audit-এর issue report-এ একমাত্র warning ছিল crawl page limit: ৫০টি crawl, আরও ৭৭টি URL বাদ।
- ৫০-পেজ crawl summary পুনরায় বিশ্লেষণে সব ৫০টি পেজ HTTP 200, fetchClass ok, indexable; missing title, missing image alt বা non-indexable page পাওয়া যায়নি। `currency-converter.html` ও `url-toolkit.html`-এ internalLinkCount 1।
- আরও coverage পাওয়ার জন্য `tools.html` থেকে audit শুরু করা হয়েছিল, কিন্তু crawler startUrl-কে `index.html` হিসেবে resolve করেছে। Audit ID: `4db37347-2bf3-4f0c-95e1-6b098c6c0c6b`; সর্বশেষ status check-এ ৩০/৫০ পেজ crawl এবং running ছিল। ফল সম্পূর্ণ না হওয়া পর্যন্ত কোনো অতিরিক্ত issue ঘোষণা করা হচ্ছে না।
- Lighthouse এখনও চালানো হয়নি; তাই Core Web Vitals বা performance score নেই।

### এই ধাপের নিরাপত্তা যাচাই
- `PROJECT_RULES.md` পুনরায় পড়া হয়েছে: মালিকের নির্দিষ্ট অনুমতি ছাড়া HTML/CSS/JS/assets/configuration বা feature পরিবর্তন নিষিদ্ধ।
- ব্যবহারকারীর অতিরিক্ত নির্দেশ অনুযায়ী homepage hero banner, সব পেজের hero/banner, header ও navigation-কে আরও বিস্তৃত protected no-touch scope হিসেবে মানা হবে।
- এই ধাপে কোনো website source, design, app build config, DNS, Cloudflare, hosting, redirect, Search Console property binding বা AdSense setting পরিবর্তন করা হয়নি। শুধু read-only inspection এবং এই কাজের লগ নথিভুক্ত করা হচ্ছে।

### পরবর্তী নিরাপদ করণীয়
1. Running ৫০-পেজ audit শেষ হলে তার issue ও page list পড়ে প্রথম crawl-এর সঙ্গে overlap বাদ দিয়ে নতুন URL coverage গণনা।
2. পুরোনো GitHub Pages URL-এর redirect status/Location header independent HTTP client বা owner-এর Cloudflare/GitHub Pages dashboard থেকে যাচাই; বর্তমান crawler normalization-কে 301/308-এর প্রমাণ হিসেবে ব্যবহার নয়।
3. Google-selected পুরোনো canonical থাকা ১০টি URL-এর referring URLs এবং internal link source audit; legacy-host property আলাদাভাবে inspect করতে হলে আলাদা project/property access প্রয়োজন—বর্তমান binding বদলানো হবে না।
4. PT-BR percentage ও discount পেজের query intent, content uniqueness, language targeting এবং internal links বিশ্লেষণ; কোনো copy/metadata/layout পরিবর্তনের আগে অনুমতি নিতে হবে।
5. Desktop/Android old-host URL references-কে website SEO canonical issue থেকে আলাদা backlog হিসেবে রাখা।
6. Hero/banner/header/navigation-এ কোনো diff তৈরি করা যাবে না; কোনো সমাধানে এগুলো ছোঁয়া লাগলে কাজ থামিয়ে আগে রিপোর্ট করতে হবে।


## 2026-11-29 — দ্বিতীয় ৫০-পেজ crawl-এর ফল

- Audit ID: `4db37347-2bf3-4f0c-95e1-6b098c6c0c6b`; crawl সম্পন্ন হয়েছে: ৫০/৫০ পেজ।
- নতুন crawl-এর issue report:
  - Critical crawler finding: `qr-choice.html` থেকে `social-qr-maker.html` internal link-কে 503 দেখিয়েছে।
  - একই URL-এর জন্য server-error 503 রিপোর্ট হয়েছে।
  - Warning: page limit-এর কারণে আরও ৭৬টি URL crawl হয়নি।
  - Info: `index.html`-এর canonical root `/`; এটি প্রত্যাশিত consolidation, আলাদা সমস্যা নয়।
- এই 503-কে এখনই confirmed live outage বলা যাচ্ছে না: একই সময়ে public page fetch-এ `https://infojano.com/social-qr-maker.html`-এর page content সফলভাবে পাওয়া গেছে; GitHub source file-ও আছে, এবং `qr-choice.html`-এ link target সঠিক। তাই এটি crawler-এর transient 503 / rate-limit false positive হতে পারে। তবে independent HTTP status/header check না হওয়া পর্যন্ত পুরোপুরি resolved বলা যাবে না।
- `social-qr-maker.html` source-এ একটি old-host reference পাওয়া গেছে; এটি runtime compatibility code, যা hostname `barsulkhan.github.io` হলে `/InfoJano/` asset root ব্যবহার করে। এটি self-canonical নয় এবং অনুমতি ছাড়া সরানো/পরিবর্তন করা হবে না।
- এই দ্বিতীয় crawl-এও কোনো hero/banner/header/navigation পরিবর্তন করা হয়নি; কোনো application source/config edit করা হয়নি।

### নতুন অগ্রাধিকার
1. `social-qr-maker.html`-এর live HTTP status তিনবার আলাদা সময়ে পরীক্ষা; 200 থাকলে crawler transient finding হিসেবে close, 5xx থাকলে hosting/server-side diagnosis।
2. `qr-choice.html` থেকে social QR link-এর browser click test desktop/mobile-এ করা।
3. বাকি ৭৬টি URL-কে sitemap অনুযায়ী batch-এ crawl করা; crawl cap পাশ কাটাতে robots.txt পরিবর্তন করা হবে না।
4. পুরোনো host canonical সমস্যা সমাধানের আগে actual redirect status এবং old-host Google property-এর index data সংগ্রহ।


### `social-qr-maker.html` 503 finding — targeted recheck completed
- Dedicated ১০-পেজ audit ID: `22817d00-bb9b-4a16-ba35-c4c28d76defa`।
- Targeted audit-এ `social-qr-maker.html` HTTP 200, fetchClass ok, indexable পাওয়া গেছে; audit issue list-এ কোনো server error বা broken link নেই (শুধু ১০-পেজ crawl limit warning)।
- Search Console URL Inspection-এ একই URL **Submitted and indexed**, fetch successful, Google canonical ও declared canonical উভয়ই `https://infojano.com/social-qr-maker.html`।
- Public page fetch-এ page content-ও পাওয়া গেছে।
- সিদ্ধান্ত: আগের ৫০-পেজ crawl-এর 503 রিপোর্টটি এই মুহূর্তে **transient crawler finding / false positive হিসেবে ধরা হচ্ছে**, live outage হিসেবে নয়। ভবিষ্যৎ crawl-এ আবার 5xx দেখা গেলে পুনরায় তদন্ত করতে হবে।


## 2026-11-29 — একসঙ্গে বর্ধিত SEO / indexing / monetization investigation

### Crawl coverage: ৯টি audit মিলিয়ে
- মোট ৯টি audit result একত্রে deduplicate করে ৫৬টি distinct URL পাওয়া গেছে; এর মধ্যে ৫৫টি sitemap-এর ৭৫ URL-এর সঙ্গে মেলে এবং `index.html` sitemap-এর বাইরে অতিরিক্ত একটি canonicalized page।
- ফলে sitemap-এর ২০টি URL এখনও crawler দ্বারা সরাসরি audited হয়নি। Audit-গুলোতে crawl budget ১০/৫০ পেজ হওয়ায় common homepage navigation-এ বেশি overlap হয়েছে; শুধু audit সংখ্যা যোগ করে ৯০টি আলাদা page দাবি করা হচ্ছে না।
- ৫৬টি crawled unique page-এর মধ্যে কোনো missing title, missing image alt, non-indexable page বা final crawl output-এ HTTP 200 ছাড়া অন্য status পাওয়া যায়নি। `social-qr-maker.html`-এর আগের transient 503 dedicated audit-এ HTTP 200 দিয়ে resolve হয়েছে।
- `currency-converter.html` এবং `url-toolkit.html`-এ মাত্র ১টি internal link পাওয়া গেছে; discovery/internal linking review দরকার।
- নতুন metadata warnings:
  - `days-between-dates-calculator.html`: title 69 characters (crawler target max 60)।
  - `bmi-calculation-guide.html`: title 63 characters এবং meta description 169 characters (crawler target max 160)।
  - `ayushman-card-print.html`: title 63 characters।
- এগুলো low-severity metadata recommendations; কোনো title/description পরিবর্তন করা হয়নি।

### Sitemap-এর অবশিষ্ট URL-এ Google index inspection
- ২৫টি sitemap URL-কে ১০+১০+৫ batch-এ URL Inspection করা হয়েছে।
- ফল: ১৮টি **Submitted and indexed**, ৫টি **Duplicate — Google chose different canonical** (`social-media-image-resizer.html`, `print-document-image-resizer.html`, `days-between-dates-calculator.html`, `business-days-calculator.html`, `date-duration-calculator.html`), ১টি **Crawled — currently not indexed** (`age-in-days-calculator.html`), ১টি **URL unknown to Google** (`bmi-health-guide.html`)।
- ৫টি duplicate page-এর repository source-এ self-canonical `https://infojano.com/<page>`; কোনো পুরোনো host string পাওয়া যায়নি। Google এখনও old GitHub Pages URL বেছে নিচ্ছে—এটি stale/legacy Google signals-এর সঙ্গে সামঞ্জস্যপূর্ণ, কিন্তু exact redirect status ও external backlinks পরীক্ষা ছাড়া কারণ নিশ্চিত নয়।
- আরও ৩টি indexed page (`birthday-countdown-calculator.html`, `day-of-week-born-calculator.html`, `what-happened-on-my-birthday.html`)-এর inspection-এ Google canonical infojano.com হলেও stored userCanonical পুরোনো GitHub Pages URL দেখিয়েছে। বর্তমান repository source-এ তিনটিরই self-canonical infojano.com এবং old-host string নেই; এই ক্ষেত্রগুলোতে Search Console inspection metadata সম্ভবত source-এর তুলনায় পুরোনো।
- `age-in-days-calculator.html`-এর ক্ষেত্রেও source self-canonical infojano.com, কিন্তু inspection result-এ stored userCanonical পুরোনো host; পেজটি crawled but not indexed। Google recrawl না করা পর্যন্ত source এবং stored inspection-এর পার্থক্য রয়ে গেছে।

### Brazil / Portuguese landing page findings
- 2026-10-30—2026-11-26 GSC final data-তে `percentage-pt-br.html`: 2,076 impressions, 0 clicks, average position 9.3; `discount-pt-br.html`: 1,720 impressions, 1 click, average position 8.3 (সব দেশ মিলিয়ে)।
- Brazil-only breakdown: percentage page 74 impressions, 0 clicks, average position 31.3; discount page 20 impressions, 0 clicks, average position 55.5।
- Brazil query/page rows-এ Portuguese intent স্পষ্ট: `porcentagem online`, `calculadora de porcentagem online`, `calculadora de desconto`, `calcular desconto`, `quanto é 10% de 865` ইত্যাদি। অর্থাৎ Portuguese landing page-গুলো সঠিক query theme পাচ্ছে, কিন্তু Brazil-এ rank দুর্বল; country-wide page data-তে overall rank ভালো হলেও Brazil-specific rank আলাদা।
- Source review: উভয় পেজের `lang="pt-BR"`, Portuguese title/description, মূল calculator heading, how-to section এবং FAQ রয়েছে। তাই এখনই language-tag বা content-absence সমস্যা বলা যায় না। পরবর্তী উন্নয়নে Brazil-specific intent/examples, unique helpful explanations, trust/context এবং internal linking-এর gap manual review করা দরকার।
- বর্তমান GSC ডেটা থেকে title rewrite করলেই CTR বাড়বে—এমন সিদ্ধান্ত নেওয়া যাচ্ছে না; percentage page-এর overall average position 9.3 হলেও click 0, কিন্তু Brazil-only average position 31.3। অবস্থান ও country segmentation আগে বিবেচনা করতে হবে।

### AdSense / Cloudflare / redirect status
- Repository source recheck: `ads.txt`-এ `google.com, pub-2908196513377151, DIRECT, f08c47fec0942fa0`; `robots.txt`-এ Allow all এবং sitemap directive; root `CNAME` = `infojano.com`।
- এগুলো repository source-এর উপস্থিতি নিশ্চিত করে; live delivery, AdSense account authorization/Policy Center approval, CMP consent configuration বা payment/ads serving status নিশ্চিত করে না।
- Web reader দিয়ে `/ads.txt`, `/robots.txt`, `/sitemap.xml`, `www.infojano.com` এবং পুরোনো GitHub Pages URL-এর HTTP headers পড়া যায়নি। তাই 301/308, live file status, Cloudflare redirect rule active—কোনোটিই নতুন করে নিশ্চিত করা যায়নি।
- Connected tools-এ Cloudflare বা AdSense owner dashboard action পাওয়া যায়নি। Search Console-এ old GitHub Pages property verified হিসেবে তালিকাভুক্ত, কিন্তু বর্তমান প্রকল্প `sc-domain:infojano.com`-এ bound; পুরোনো property inspect করতে project binding বদলানো হয়নি।
- Lighthouse এখনও চালানো হয়নি; ফলে CWV, performance, accessibility বা SEO score নেই।

### সুপারিশকৃত পরিবর্তনের তালিকা — এখনো প্রয়োগ করা হয়নি
1. Canonical duplicate ১০টি URL-এ old-host discovery/referring links, old property index data এবং real HTTP redirect headers যাচাই; তারপর প্রয়োজন হলে domain consolidation-এর একক পরিকল্পনা।
2. `bmi-calculation-guide.html`, `days-between-dates-calculator.html`, `ayushman-card-print.html`-এর title/description ছোট করার প্রস্তাব; exact copy পরিবর্তনের আগে অনুমতি।
3. `currency-converter.html`, `url-toolkit.html`-এর contextual internal links পর্যালোচনা।
4. Brazil-specific Portuguese query coverage, examples ও internal links উন্নত করার editorial plan।
5. `bmi-health-guide.html`-এর discovery/internal link এবং sitemap/Google recrawl path পরীক্ষা।
6. বাকি ২০টি sitemap URL-এ targeted crawl; current crawler-এর ৫০-page cap এবং overlap মাথায় রেখে।
7. Owner dashboard-এ AdSense Sites/Policy Center, ads.txt authorization, CMP/consent এবং Cloudflare redirect rules যাচাই।

### অনুমোদন ও নিরাপত্তা
- `PROJECT_RULES.md`-এর মালিক-অনুমোদন শর্ত বহাল। এই ধাপে কোনো HTML/CSS/JS, asset, metadata, feature, app config, DNS, Cloudflare, hosting, redirect, AdSense setting বা Search Console property binding পরিবর্তন/commit/deploy করা হয়নি।
- Homepage hero, সব পেজের hero/banner, header ও navigation সম্পূর্ণ no-touch scope-এ রাখা হয়েছে।
- শুধু read-only audit, source inspection, Search Console inspection এবং এই কাজের লগ নথিভুক্ত করা হয়েছে।
