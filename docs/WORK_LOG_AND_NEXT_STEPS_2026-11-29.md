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
