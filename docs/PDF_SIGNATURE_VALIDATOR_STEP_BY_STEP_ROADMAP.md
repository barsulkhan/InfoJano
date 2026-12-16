# InfoJano PDF Signature Validator — ধাপে ধাপে কাজের তালিকা

শেষ আপডেট: 2026-12-16
প্রজেক্ট: https://infojano.com/pdf-signature-validator.html
API: https://infojano-pdf-validator.onrender.com
Repository: https://github.com/barsulkhan/InfoJano

## উদ্দেশ্য
PDF signature integrity, cryptographic signature, signer certificate chain, validity এবং revocation evidence যাচাই করা। প্রমাণ ছাড়া কখনো Valid দেখানো যাবে না।

## বর্তমান ভিত্তি
- PR #433 merged: signed-content integrity ও CMS signature validity আলাদা করা হয়েছে।
- PR #434 merged: India PKI source research, trust-material audit utility এবং synthetic audit tests যোগ হয়েছে। Merge commit: 92a1b766723e9534d5bb98d47a106fd4203f2808
- Trust bundle এখনো configure করা নেই; revocation status এখনো নিশ্চিত GOOD হিসেবে প্রকাশিত হয় না।
- final_valid_verdict_enabled=false রাখতে হবে যতক্ষণ না সব release gate প্রমাণসহ পাস করে।

## কাজের তালিকা — একটির পর একটি

### ধাপ 1 — CCA Root Certificate ও Fingerprint
স্ট্যাটাস: 🟡 আংশিক সম্পন্ন — উভয় Root binary, CCA-র fingerprint confirmation (ব্যবহারকারীর নিশ্চিতকরণ অনুযায়ী) এবং উভয় Root CRL-এর signature যাচাই সফল; signer-specific CA chain এখনো pending।

**যা নিশ্চিত হয়েছে (2026-12-16):**
1. CCA Root পেজে CCA India 2022 (02.02.2022–02.02.2042) এবং CCA India 2022 SPL (20.09.2022–20.09.2042) সক্রিয় Root হিসেবে তালিকাভুক্ত।
2. CCA বলেছে Root Certificate download করার পর genuineness যাচাইয়ের জন্য verifyroot@cca.gov.in-এ ইমেল করলে thumbprint ফেরত আসে; একই ইমেল থেকে latest CRL-ও চাওয়া যায়।
3. CCA Root পেজের Certificate/CRL ফাইল টেবিলে আছে, কিন্তু browser text extraction-এ প্রকৃত binary download href প্রকাশিত হয়নি।
4. CCA FAQ বলছে signer certificate এবং সম্পূর্ণ issuer chain Root পর্যন্ত দরকার।
5. CCA 2022 SPL directory-তে e-Mudhra CA SPL 2022 ও IDRBT CA SPL 2022 তালিকাভুক্ত। nCode CA 2022-এর official parent হলো CCA India 2022 (standard root), SPL নয়। তাই nCode chain-এর জন্য 2022 SPL Root অন্ধভাবে যোগ করা যাবে না।
6. CCA CA directory থেকে nCode Solutions CA 2022-এর official direct URL পাওয়া গেছে: https://cca.gov.in/cca/sites/default/files/files/nCode%20Solutions%20CA%202022.cer
7. ব্যবহারকারী CCA-এর ইমেলে পাঠানো দুই Root-এর SHA-256 fingerprint আমাদের গণনা করা fingerprint-এর সঙ্গে হুবহু মিলে গেছে বলে নিশ্চিত করেছেন। ইমেলের মূল স্ক্রিনশট/বডি এই রেকর্ডে সংরক্ষিত নয়; confirmation source হলো ব্যবহারকারীর প্রত্যক্ষ নিশ্চিতকরণ।
8. আপলোড করা CCA India 2022 Root certificate-এর SHA-256: `9a3fd3176798e842ddcb12c262f11cfacca70a8b84c6ea6fda30842a95a94cd8`; Subject/Issuer: CCA India 2022; validity 2022-02-02 থেকে 2042-02-02; self-issued CA certificate।
9. আপলোড করা CCA India 2022 SPL Root certificate-এর SHA-256: `b724689b79b2ef9421ef8f5cc733eb093851b170ee715177005a09f226d8c91a`; Subject/Issuer: CCA India 2022 SPL; validity 2022-09-20 থেকে 2042-09-20; self-issued CA certificate।
10. উভয় Root-এর সংশ্লিষ্ট CRL signature OpenSSL দিয়ে যাচাই হয়েছে (`verify OK`)। Standard Root CRL number 318 (0x013E), thisUpdate 2026-12-09 06:58:47 UTC, nextUpdate 2027-01-15 06:58:47 UTC। SPL Root CRL number 275 (0x0113), thisUpdate 2026-12-09 06:58:59 UTC, nextUpdate 2027-01-15 06:58:59 UTC।
11. Root ও CRL ফাইলগুলো এই চ্যাটে সরবরাহ করা হয়েছে; ব্যক্তিগত PDF বা পরিচয়পত্র repository-তে যোগ করা হয়নি।

**অফিসিয়াল উৎস:**
- Root list: https://cca.gov.in/root_certificate.html
- Root FAQ: https://cca.gov.in/root_ca_faq.html
- CCA 2022 CA directory: https://cca.gov.in/display_cert2022.php
- CCA 2022 SPL directory: https://cca.gov.in/display_cert2022_SPL.php
- nCode CA official certificate URL: https://cca.gov.in/cca/sites/default/files/files/nCode%20Solutions%20CA%202022.cer

**এখনও বাকি:**
- [x] CCA India 2022 Root ও SPL Root binary সংগ্রহ এবং SHA-256 fingerprint গণনা।
- [x] ব্যবহারকারীর নিশ্চিতকরণ অনুযায়ী উভয় fingerprint CCA ইমেলের thumbprint-এর সঙ্গে exact match।
- [x] Root subject/issuer, validity ও CA certificate পরিচয় যাচাই; SPL certificate-টি Base64 PEM body থেকে DER decode করে পরীক্ষা।
- [x] উভয় Root CRL-এর issuer, CRL number, thisUpdate/nextUpdate এবং signature যাচাই।
- [ ] Official download provenance-এর archived evidence এবং email-এর মূল screenshot/body সংরক্ষণ।
- [ ] Root/CRL audit metadata commit করার আগে full audit script দিয়ে repository fixture format-এ পুনরায় পরীক্ষা।

**Trust rule:** third-party fingerprint listing বা TLS root-store status CCA-এর out-of-band thumbprint-এর বিকল্প নয়। এখনো কোনো root pin trusted manifest-এ যোগ করা হয়নি।

### ধাপ 2 — nCode CA ও Sub-CA 2022
স্ট্যাটাস: 🟡 official links identified; signer-specific CA/Sub-CA binaries and chain validation pending।
1. CCA থেকে nCode Solutions CA Certificate 2022 সংগ্রহ: https://cca.gov.in/cca/sites/default/files/files/nCode%20Solutions%20CA%202022.cer
2. nCode official repository থেকে nCode Solutions Sub-CA Certificate 2022 সংগ্রহ: https://www.ncodesolutions.com/repository.php
3. nCode CA installation manual অনুযায়ী candidate chain: CCA India 2022 → nCode CA 2022 → nCode Sub-CA 2022।
4. Root → CA → Sub-CA chain-এর issuer/subject, signature, validity, CA constraints ও key usage যাচাই।
5. প্রতিটি certificate-এর SHA-256 fingerprint ও source সংরক্ষণ।
6. PDF signer-এর প্রকৃত issuer/chain এই chain-এর সঙ্গে মেলে কি না যাচাই।
সতর্কতা: সব ভারতীয় DSC nCode chain ব্যবহার করে না; অন্য CA-এর signer-কে nCode chain দিয়ে trust করা যাবে না। nCode 2022 chain-কে CCA India 2022 SPL-এর অধীনে ধরা যাবে না।

### ধাপ 3 — CA ও Sub-CA CRL
স্ট্যাটাস: 🟡 official repository/endpoint identified; binary validation pending।
1. nCode repository থেকে সংশ্লিষ্ট 2022 CA ও Sub-CA CRL সংগ্রহ।
2. nCode FAQ-তে প্রকাশিত Sub-CA CRL endpoint: https://www.ncodesolutions.com/repository/ncodeca22subca1.crl
3. CA CRL-এর সঠিক 2022 URL repository থেকে শনাক্ত করতে হবে; generic CRL URL-কে নির্দিষ্ট issuer-এর প্রমাণ ধরা যাবে না।
4. CRL issuer, signature, thisUpdate/nextUpdate, freshness ও cRLSign permission যাচাই।
5. Certificate serial number revoked তালিকায় আছে কি না পরীক্ষা।
6. Missing, stale বা invalid CRL হলে status unknown/indeterminate রাখতে হবে।

### ধাপ 4 — OCSP
স্ট্যাটাস: ⬜ অপেক্ষমাণ
1. Signer certificate-এর AIA থেকে সঠিক OCSP responder নির্ধারণ।
2. Response signature, responder authorization, CertID ও freshness যাচাই।
3. good, revoked, unknown আলাদা করা।
4. Network failure বা stale response-এ good অনুমান নয়।
5. SSRF, timeout, DNS/IP restriction ও response-size সীমা পরীক্ষা।

### ধাপ 5 — pyHanko Trust ও Revocation Integration
স্ট্যাটাস: ⬜ অপেক্ষমাণ
1. যাচাইকৃত root/CA/sub-CA দিয়ে নিয়ন্ত্রিত trust bundle তৈরি ও pin করা।
2. PDF signer chain-এর path validation।
3. CRL/OCSP evidence থেকে per-certificate status নির্ভরযোগ্যভাবে নির্ণয়।
4. Arbitrary PDF URL fetch বন্ধ/নিয়ন্ত্রিত রাখা; নিরাপদ evidence ingestion।
5. Trust অনুপস্থিত, chain অসম্পূর্ণ বা revocation অজানা হলে verdict indeterminate।

### ধাপ 6 — Real Signed PDF Regression
স্ট্যাটাস: ⬜ অপেক্ষমাণ
1. অনুমতিপ্রাপ্ত ও ব্যক্তিগত তথ্য-মুক্ত signed PDF corpus তৈরি।
2. Valid, modified, expired, revoked, untrusted CA, incomplete chain, multiple signatures, timestamp ও encrypted PDF পরীক্ষা।
3. Poppler-কে সহায়ক তুলনা হিসেবে ব্যবহার; pyHanko backend test আলাদা।
4. Aadhaar/PAN বা ব্যক্তিগত PDF কখনো GitHub-এ commit/upload নয়।
সম্পন্নের প্রমাণ: test matrix ও reproducible regression report।

### ধাপ 7 — Security ও Resource-Limit Review
স্ট্যাটাস: ⬜ অপেক্ষমাণ
Upload/body size, temp-file cleanup, CPU/memory/time/concurrency limits, rate limit, SSRF, malicious PDF, dependency vulnerabilities, TLS, secrets, privacy-safe logs, monitoring ও incident response যাচাই।

### ধাপ 8 — UI/API End-to-End QA
স্ট্যাটাস: ⬜ অপেক্ষমাণ
Integrity, signature validity, trust, expiry ও revocation আলাদা দেখানো; unknown কখনো Valid নয়; single-file, errors, large file, mobile/desktop ও accessibility পরীক্ষা। Batch UI/API বাস্তবায়ন না থাকলে feature দাবি নয়।

### ধাপ 9 — Render Staging ও Production Release
স্ট্যাটাস: ⬜ অপেক্ষমাণ
Render config, environment/secrets, staging/manual deploy, health/logs/smoke tests ও rollback পরীক্ষা। সব gate পাস এবং মালিকের অনুমোদনের পরেই production deploy।

## বাধ্যতামূলক Release Gates
- [ ] CCA Root binary ও out-of-band fingerprint নিশ্চিত
- [ ] সংশ্লিষ্ট CA/Sub-CA chain cryptographically validated
- [ ] CRL/OCSP revocation evidence cryptographically verified
- [ ] Real signed-PDF regression suite পাস
- [ ] Security review ও production config অনুমোদিত
- [ ] End-to-end QA পাস
- [ ] Staging deployment ও rollback test পাস

## Verdict Policy
- সব gate পাস না হওয়া পর্যন্ত final_valid_verdict_enabled=false।
- Integrity valid মানেই signer trusted বা unrevoked নয়।
- Revocation evidence missing/stale/unverified হলে unknown বা indeterminate; good নয়।
- প্রতিটি completed task-এর evidence, test, commit/PR ও date নিচের log-এ যোগ করতে হবে।

## কাজের অগ্রগতি লগ
| তারিখ | ধাপ | কাজ | প্রমাণ/Commit/PR | ফলাফল | পরবর্তী কাজ |
|---|---|---|---|---|---|
| 2026-12-16 | পরিকল্পনা | ধাপে ধাপে roadmap তৈরি | PR #435 | Draft PR-এ নথি | ধাপ 1 |
| 2026-12-16 | ধাপ 1 | দুই Root certificate ও matching Root CRL সংগ্রহ; SHA-256 এবং CRL signature যাচাই | Uploaded CCA cert/CRL files; CCA email fingerprint match confirmed by user | উভয় Root fingerprint exact match (user confirmation); দুই CRL signature `verify OK`; CRL #318/#275, nextUpdate 2027-01-15 | nCode CA/Sub-CA chain ও issuer-specific revocation যাচাই |

## Official / Primary Sources
- CCA Root: https://cca.gov.in/root_certificate.html
- CCA Root FAQ: https://cca.gov.in/root_ca_faq.html
- CCA RCAI 2022: https://cca.gov.in/display_cert2022.php
- CCA RCAI 2022 SPL: https://cca.gov.in/display_cert2022_SPL.php
- nCode Repository: https://www.ncodesolutions.com/repository.php
- nCode CA/Sub-CA installation manual: https://www.ncodesolutions.com/images/pdf/CA_CCA-Chain-Installation-Manual.pdf
- CCA IOG: https://cca.gov.in/sites/files/pdf/guidelines/CCA-IOG.pdf
- pyHanko validation guide: https://docs.pyhanko.eu/en/v0.37.0/lib-guide/validation/general-api.html

নিয়ম: প্রতিটি ধাপ শেষ হলে এই ফাইল আপডেট হবে—তারিখ, পরিবর্তন, test/evidence, commit/PR, কী বাকি এবং পরবর্তী ধাপ উল্লেখ করে। অনুমতি ছাড়া homepage/header/hero, calculators বা protected workflows পরিবর্তন করা হবে না।


## 2026-12-16 follow-up — evidence and scope clarification

- User confirmed that the SHA-256 values returned in the CCA email match both uploaded root certificate fingerprints exactly. This is recorded as **user-reported email confirmation**; the email body/screenshot itself has not been independently inspected in this repository workflow.
- Uploaded standard CCA India 2022 root and its CRL were parsed; root self-signature and CRL signature verification passed. CRL number 318; nextUpdate 2027-01-15 06:58:47 UTC.
- Uploaded CCA India 2022 SPL root and its CRL were parsed; root self-signature and CRL signature verification passed. CRL number 275; nextUpdate 2027-01-15 06:58:59 UTC.
- These checks establish the integrity of the supplied root/CRL files, not that every Indian DSC signer chains to either root or that the signer's certificate is currently unrevoked.
- **Trust-scope correction:** CCA's 2022 SPL directory lists e-Mudhra CA SPL 2022 and IDRBT CA SPL 2022. The nCode 2022 CPS identifies nCode Solutions CA 2022 under CCA India 2022 (standard root), not the SPL root. Do not add SPL as a generic PDF document-signing anchor. Use it only for a specifically supported signer chain and certificate purpose after policy review.
- nCode repository lists CCA India Certificate/CRL 2022, nCode CA Certificate/CRL 2022 and nCode Sub-CA Certificate/CRL 2022. Its installation manual describes the three-certificate chain: CCA India 2022 → nCode CA 2022 → nCode Sub-CA 2022. The official repository page is https://www.ncodesolutions.com/repository.php; CCA-published nCode CA 2022 certificate URL is https://cca.gov.in/cca/sites/default/files/files/nCode%20Solutions%20CA%202022.cer.
- Current download attempt for nCode binary material from this environment failed; no nCode certificate/CRL bytes have been authenticated in this pass. Do not create a trust bundle from names/URLs alone.
- A prior repository readiness checklist (PR #431) recorded an earlier verifyroot mailbox delivery failure. The later user-reported matching fingerprints are retained as a separate, later confirmation; preserve both records rather than silently erasing the earlier delivery issue.
- No production configuration, deployment, API endpoint, or final Valid verdict was changed.

### Immediate next actions
1. Obtain official nCode CA 2022, Sub-CA 2022 and matching CA/Sub-CA CRLs as actual binary files; verify source, fingerprints, issuer/subject, signatures, constraints, validity, CRL scope and freshness.
2. Confirm the actual signer issuer DN and certificate purpose before selecting a chain; do not assume every Indian DSC is nCode.
3. Implement full path validation and per-certificate revocation evaluation only after the applicable CCA-IOG/CPS policy checks and test coverage.
4. Obtain a privacy-safe, permissioned signed-PDF regression corpus; keep Aadhaar/eAadhaar and other personal documents out of GitHub and CI.
5. Complete upload/resource/security and browser end-to-end QA, staging and rollback checks.

**Release status remains NOT READY.** Keep `final_valid_verdict_enabled=false`, trust activation disabled until chain/policy review is complete, and the API preliminary-only. No merge or production deploy is authorized by this work update.


## 2026-12-16 official nCode CPS scope review

- CCA-hosted nCode CPS version 4.1.1 states that **nCode Solutions CA 2022 is certified by CCA India 2022** (standard Root). This independently supports the standard-root path and does not support placing nCode CA 2022 below the SPL Root.
- The same CPS describes an **e-Passport Sub-CA created for the MEA e-Passport project**. Therefore, the repository's generic “nCode Sub-CA Certificate 2022” listing must not be assumed to be the general-purpose DSC issuer for every PDF signer. The actual Sub-CA certificate's subject, policy OIDs, EKU/key usage and the signer certificate's issuer must be inspected before enabling that chain.
- The nCode public repository lists separate 2022 CA and Sub-CA certificates and CRLs. The repository page is discoverable, but the binary files have not yet been obtained and cryptographically inspected in this run.
- Sources reviewed: CCA-hosted nCode CPS v4.1.1 (https://www.cca.gov.in/sites/files/pdf/Licensed-CA/nCode%20_4.1.1_signed.pdf); nCode repository (https://www.ncodesolutions.com/repository.php); nCode FAQ (https://www.ncodesolutions.com/faq.php).
- Engineering consequence: do not build a universal nCode Sub-CA chain from repository labels alone. First inspect the signer certificate's issuer and intended certificate purpose; support only the specific documented chain/purpose with its matching CRLs. Keep trust activation disabled and the final verdict indeterminate meanwhile.


## 2026-12-16 — newly uploaded nCode / eSign trust materials inspected

**Files received and parsed locally (not committed to GitHub):**
- `ncodeca22Subca1.rar` contains `ncodeca22Subca1.cer`. Extracted certificate is **(n)Code Solutions Sub-CA for DSC 2022**, serial `6214B505`, valid 2022-04-01 through 2032-03-14, SHA-256 `ea25d9b63d0bd90fa74e9624ee94f18c9ef930c55a2f3b05e06a634a86bd9b29`. It is a CA certificate with pathLen=0 and policy OID `2.16.356.100.2`. Its issuer is **(n)Code Solutions CA 2022**. The issuer CA certificate itself is still not among the supplied files, so the Sub-CA signature cannot yet be chained to CCA Root.
- `esignsubca24.der` is **(n)Code Solutions sub-CA for eSign 2024**, serial `6215018C`, valid 2024-02-23 through 2032-03-14, SHA-256 `5d1d01f01e6c56e8bdef2d5ff1b6395e26ba661bdf1d6d103b2223d54089317b`. Its issuer is also **(n)Code Solutions CA 2022**. It is a CA certificate with pathLen=0 and policy OID `2.16.356.100.2`; chain signature verification remains pending the issuing CA certificate.
- `ncodeca22.crl`: issuer **(n)Code Solutions CA 2022**, CRL number 1710 (0x06AE), thisUpdate 2026-12-15 21:15:09 UTC, nextUpdate 2026-12-22 21:15:09 UTC, zero revoked entries. Its signature cannot yet be verified because the issuing CA certificate is missing.
- `esignsubca24.crl`: issuer **(n)Code Solutions sub-CA for eSign 2024**, CRL number 1011 (0x03F3), thisUpdate 2026-12-15 07:30:02 UTC, nextUpdate 2026-12-22 07:30:02 UTC, zero revoked entries. Signature verification against the supplied eSign Sub-CA 2024 certificate **passed**.
- The duplicated SPL root certificate files and duplicated SPL root CRLs are byte-identical. SPL Root self-signature and its CRL signature were independently rechecked and passed. Standard Root self-signature and standard Root CRL signature also passed.
- SHA-256 fingerprints calculated for all received files. Binary materials remain in the conversation upload only; no certificate/private user document was committed.

**Important chain-scope finding:** the uploaded DSC Sub-CA and eSign Sub-CA 2024 both name **nCode Solutions CA 2022** as issuer. The actual nCode CA 2022 certificate (`ncodeca22.der`, referenced by the Sub-CA AIA) is still required to verify both certificate signatures, verify the CA CRL signature, and complete the path to CCA India 2022. The uploaded archive did not contain the CA certificate; it contained the DSC Sub-CA certificate.

**Status after this pass:** issuer identity and certificate metadata parsed; eSign Sub-CA CRL signature verified; both Root/Root CRL signatures verified. Full nCode path and nCode CA CRL signature remain unverified. Do not activate these materials in production trust bundle. Keep final verdict disabled / indeterminate.

## 2026-12-16 — nCode CA 2022 certificate and CA CRL received and verified

**New uploads inspected locally:**
- `ncodeca22.rar` contains `ncodeca22.cer`. The certificate subject is **(n)Code Solutions CA 2022**; issuer is **CCA India 2022**; serial `51D38C2A67EBF34E749CFF9E16B03798`; validity 2022-03-16 12:09:35 UTC through 2032-03-16 12:09:35 UTC.
- CA certificate SHA-256: `89277300f4ca8511d6b4585d62c4ff6f765477169928c5bef49a88958a392595`.
- The nCode CA 2022 certificate signature was cryptographically verified using the previously supplied CCA India 2022 standard Root public key: **PASS**.
- The newly supplied `ncodeca22.crl` issuer matches **(n)Code Solutions CA 2022**. CRL number 1710 (0x06AE); thisUpdate 2026-12-15 21:15:09 UTC; nextUpdate 2026-12-22 21:15:09 UTC; zero revoked entries.
- The nCode CA 2022 CRL signature was cryptographically verified using the public key in the newly supplied CA certificate: **PASS**.
- These results complete cryptographic verification of the **CCA India 2022 → nCode Solutions CA 2022** certificate link and the CA's own CRL signature. They do not by themselves validate every descendant Sub-CA or every PDF signer.

**Updated remaining work:**
1. Verify the previously supplied DSC Sub-CA 2022 and eSign Sub-CA 2024 certificate signatures against this CA certificate, then inspect purpose/policy and signer issuer match.
2. Obtain and verify the issuer-specific DSC Sub-CA 2022 CRL (`ncodeca22subca1.crl`) before making a DSC signer revocation determination. The CA CRL is not a substitute for the Sub-CA CRL.
3. Continue with actual signed-PDF regression, full path validation, security review and end-to-end QA.

**Release status remains NOT READY.** No trust bundle activation, merge, deployment or final Valid verdict is authorized by this evidence update. Keep `final_valid_verdict_enabled=false`, API preliminary-only, and verdict indeterminate until all release gates pass.
## 2026-12-16 — nCode DSC/eSign Sub-CA signatures checked

- The previously supplied `(n)Code Solutions Sub-CA for DSC 2022` certificate issuer DN matches the newly verified `(n)Code Solutions CA 2022` subject DN. Its certificate signature verifies with the nCode CA public key: **PASS**.
- The previously supplied `(n)Code Solutions sub-CA for eSign 2024` certificate issuer DN also matches the nCode CA subject DN. Its certificate signature verifies with the nCode CA public key: **PASS**.
- The previously supplied eSign Sub-CA 2024 CRL signature verifies with the eSign Sub-CA certificate: **PASS**; CRL #1011, thisUpdate 2026-12-15 07:30:02 UTC, nextUpdate 2026-12-22 07:30:02 UTC, zero revoked entries.
- The nCode CA 2022 CRL signature verifies with the nCode CA certificate: **PASS**; CRL #1710, thisUpdate 2026-12-15 21:15:09 UTC, nextUpdate 2026-12-22 21:15:09 UTC, zero revoked entries.
- The DSC Sub-CA 2022-specific CRL is still not present in the uploaded files. nCode's official FAQ identifies `https://www.ncodesolutions.com/repository/ncodeca22subca1.crl` as the CRL endpoint for checking nCode Solutions digital certificates, but an attempt to retrieve the binary from this environment failed. Do not infer its signature, freshness, or revoked entries. The CA CRL is not a substitute for this Sub-CA CRL.
- Official nCode repository lists separate 2022 CA and Sub-CA certificates and CRLs. The CCA-hosted nCode CPS states that CA-created Sub-CAs issue end-entity certificates and that the CA CRL is signed by the issuing CA. Sources: https://ncode.in/repository.php ; https://www.ncodesolutions.com/faq.php ; https://www.cca.gov.in/sites/files/pdf/Licensed-CA/nCode%20_4.1.1_signed.pdf.

**Status:** certificate signature links CCA India 2022 → nCode CA 2022 → DSC Sub-CA 2022 and eSign Sub-CA 2024 now cryptographically verify. CA CRL and eSign Sub-CA CRL signatures verify. DSC Sub-CA CRL validation remains blocked pending the actual CRL bytes. Certificate purpose and signer-specific path/policy still require matching against real signer certificates. Keep final verdict disabled and do not activate production trust.
## 2026-12-16 — DSC Sub-CA CRL retrieval attempt

- The official nCode FAQ explicitly identifies `https://www.ncodesolutions.com/repository/ncodeca22subca1.crl` as the CRL endpoint used to check nCode Solutions DSC certificate revocation. The official repository page separately lists the 2022 CA CRL and 2022 Sub-CA CRL; these are distinct issuer scopes.
- Retrieval was attempted during this run, but the binary endpoint could not be fetched: the web viewer returned an inaccessible-binary error and the runtime download attempt failed at DNS resolution. No CRL bytes were received, parsed, or signature-verified in this run.
- Therefore DSC Sub-CA 2022 revocation remains **unknown / pending**. Do not infer good status from the CA CRL or the eSign Sub-CA CRL. The required next evidence is the actual binary `ncodeca22subca1.crl`; after receipt, verify issuer DN, signature using the DSC Sub-CA 2022 public key, CRL number, thisUpdate/nextUpdate, and revoked serial entries.
- Official source: nCode FAQ https://www.ncodesolutions.com/faq.php; exact CRL endpoint: https://www.ncodesolutions.com/repository/ncodeca22subca1.crl; repository listing: https://www.ncodesolutions.com/repository.php.
- No trust activation, merge, deployment, or final Valid verdict. Keep `final_valid_verdict_enabled=false`, API preliminary-only, and overall verdict indeterminate.
## 2026-12-16 — uploaded DSC Sub-CA 2022 CRL verified (supersedes prior pending note)

- Received uploaded binary `ncodeca22subca1 (1).crl` and parsed it as a DER X.509 CRL.
- CRL issuer DN exactly matches the subject DN of the supplied `(n)Code Solutions Sub-CA for DSC 2022` certificate.
- CRL signature verification using that DSC Sub-CA public key: **PASS**.
- CRL Authority Key Identifier matches the DSC Sub-CA certificate Subject Key Identifier: **PASS**.
- CRL number: **10272**. thisUpdate: **2026-12-15 12:23:31 UTC**. nextUpdate: **2026-12-22 12:23:31 UTC**. At inspection on 2026-12-16, the CRL was within its stated validity interval.
- Revoked certificate entries: **4,870**. This is a non-zero revocation list. It does not mean the user's PDF signer is revoked; that can only be determined by matching the signer's exact issuer DN and serial number against this CRL.
- CRL SHA-256: `d5fca2295fb81a7eab7dd970e53c10c80a80a160f1494d3caf00005c2add0fc9`.
- This uploaded CRL closes the previous binary-retrieval gap. The earlier statements in this roadmap that the DSC Sub-CA CRL was unavailable/pending are historical and are superseded by this verified upload.

**Updated evidence status:** CCA India 2022 → nCode CA 2022 → DSC Sub-CA 2022 certificate signatures verify; nCode CA CRL, DSC Sub-CA CRL, and eSign Sub-CA CRL signatures verify. This is not yet a complete PDF verdict: the actual signer's certificate/issuer/serial must be extracted from a real signed PDF and checked against the correct CRL; certificate-purpose/policy, OCSP, full RFC 5280 path validation, regression, security and end-to-end release gates remain. Keep `final_valid_verdict_enabled=false`, API preliminary-only, and do not activate production trust or deploy.
## 2026-12-16 — DSC CRL serial-index audit and validator code review

**CRL serial-index audit (local, read-only):**
- Re-parsed the uploaded DER CRL and independently re-verified its signature with the DSC Sub-CA 2022 certificate public key: **PASS**.
- Confirmed **4,870 entries and 4,870 unique serial numbers**; no duplicate serials were found.
- Reason-code distribution: `superseded` 4,209; `unspecified` 460; `affiliation_changed` 76; `cessation_of_operation` 119; `key_compromise` 6.
- Exercised exact serial lookup against the CRL: a serial taken from the CRL is returned as revoked; a test serial not present is not listed. This is only a CRL membership test, not a check of any real PDF signer.
- The CRL was current at inspection time (2026-12-16): thisUpdate 2026-12-15 12:23:31 UTC; nextUpdate 2026-12-22 12:23:31 UTC. CRL #10272.

**Backend review (default branch, read-only):**
- `backend/pdf-signature-validator/app/validator.py` loads reviewed local CRL/OCSP evidence and passes it to pyHanko with `revocation_mode="hard-fail"` and `allow_fetching=False`.
- The API deliberately hardcodes each signature's `revocation_status="unknown"`; it does not yet expose a verified per-certificate `GOOD`/`REVOKED` outcome or identify which issuer-specific CRL covered the signer.
- The current code therefore remains conservative, but the actual CRL evidence is not yet surfaced as a user-facing revocation determination. This needs a tested per-certificate evidence extraction/mapping layer before any GOOD result can be exposed.
- No actual signer serial was checked because no privacy-safe signed-PDF fixture with its signer certificate was supplied for this task. The personal e-Aadhaar attachment and other personal PDFs were not opened or used.

**Next implementation task:** build isolated tests for issuer-DN + AKI/SKI + serial matching and per-certificate revocation outcomes (revoked / not-listed-with-valid-applicable-CRL / unknown), then integrate only through pyHanko's verified validation result. A serial absent from one CRL must not be called GOOD unless the CRL is authenticated, fresh, applicable to that issuer/certificate scope, and the full path/policy checks pass.

**Release status remains NOT READY.** Keep `final_valid_verdict_enabled=false`, API preliminary-only, and production trust inactive. No merge or deployment.
## 2026-12-16 — per-certificate CRL evaluation implementation (draft; CI pending)

- Added `backend/pdf-signature-validator/app/revocation.py` with a fail-closed evaluator for a pyHanko `ValidationPath`. It evaluates every non-root certificate against exactly one issuer-matching DER CRL, checks issuer DN, CRL AKI against issuer SKI when present, issuer `cRLSign`, CRL signature, freshness interval, and rejects delta/scoped/indirect CRLs as unsupported.
- Evaluator outcomes are `good` only when every non-root certificate in a complete path has a current, applicable, signature-verified CRL and no matching serial; `revoked` when a serial is present in a verified applicable CRL; otherwise `unknown`.
- Integrated the evaluator into `validator.py`. It only exposes `good` when pyHanko supplies a trusted validation path and the local CRL bundle is present. A pyHanko `RevokedError` is mapped to `revoked`; all final signature verdicts remain indeterminate.
- Added synthetic cryptographic tests for complete current path CRLs, exact serial revocation, missing/stale CRLs and wrong-issuer CRLs. Declared `cryptography` as a direct dependency.
- Tests have **not yet been executed in this environment**. No CI workflow run was returned for the latest branch commits; automated pass status is therefore pending. The real signed-PDF regression corpus and browser/API QA are also pending.
- The CRL uploaded by the user is not embedded into the repository or production bundle. Personal PDF uploads were not used. No trust activation, merge or deployment.

**Important implementation boundary:** `good` is a revocation-evidence result for the certificates in a pyHanko-provided trusted path, not a final PDF validity verdict. Certificate purpose/policy review, signer-specific real-PDF verification, timestamp/history policy, full end-to-end regression and security gates remain mandatory. Keep `final_valid_verdict_enabled=false` and API preliminary-only.

## 2026-12-16 — consolidated continuation after user approval

- User explicitly confirmed that the CCA email thumbprints matching the two supplied CCA roots are accepted as final for this work. Do not ask the user to reconfirm the same fingerprints.
- Added the CCA India 2022 standard root PEM to `backend/pdf-signature-validator/trust/cca-trust-bundle.pem`; SHA-256 is `9a3fd3176798e842ddcb12c262f11cfacca70a8b84c6ea6fda30842a95a94cd8`. The separate SPL root remains excluded from generic document-signing trust because it is a different hierarchy and is not the parent of the supplied nCode chain.
- Added an explicit intermediate-certificate bundle setting and wired pyHanko `other_certs` into both single-file and batch validation. Health now reports certificate trust ready only when both the root bundle and an intermediate bundle are present. The supplied nCode CA 2022, DSC Sub-CA 2022 and eSign Sub-CA 2024 certificate bytes were inspected locally; the intermediate PEM bundle still needs to be placed at the configured runtime path.
- CRL evaluator tightened: CRL AKI key identifier, authority certificate serial and authority certificate issuer are checked when present; a CRL is stale at or after its nextUpdate boundary.
- Added synthetic negative tests for wrong issuer/key, wrong AKI and malformed CRL, alongside existing good/revoked/missing/stale cases.
- Docker build now copies the trust directory; hardened compose example includes a read-only CRL mount. Runtime CRL inventory requirements are documented under `trust/crls/README.md`.
- Backend README and validator page now describe the supplied trust materials and remaining runtime activation accurately. The frontend already has single and batch upload/report flows; it continues to treat all non-final/unknown results as not verified.
- No personal PDF was used or committed. No trust/CRL binary from the personal Aadhaar document was inspected or added.
- Local test execution is not available in this GitHub connector environment; pyHanko is not installed in the local execution container. GitHub Actions returned no run for the latest PR head when checked. Automated tests therefore remain **not yet executed**, not passed.
- Current branch comparison at the previous checkpoint: 24 commits ahead of main, 0 behind; further commits in this update are on the same Draft PR branch.
- Still blocked before runtime activation/release: create and mount the complete intermediate PEM bundle and the four matching issuer CRLs (CCA root, nCode CA, DSC Sub-CA, eSign Sub-CA); run full pytest/CI; real signed-PDF corpus with permissioned non-personal fixtures; security and temp-file cleanup review; Android/Desktop end-to-end QA; Render staging/rollback. Final status remains indeterminate and `final_valid_verdict_enabled=false`.
