# Barsul's Cybersecurity Learning Journey

A beginner-friendly, Android/Termux-based learning log. The course focuses on ethical, authorized cybersecurity practice.

## Learner
- Name used in examples: Barsul
- Device/workflow: Android phone with Termux; two Android phones may be used for authorized lab exercises
- Goal: Build foundational skills toward a cybersecurity career and help creators protect their accounts
- Learning style: Bengali explanations, one small step at a time, copy-and-paste commands, and clear instructions rather than frequent quizzes

## Progress

### Day 1 — Cybersecurity foundations
- What cybersecurity is
- White-hat, black-hat, and grey-hat hackers
- Permission and safe, ethical practice

### Day 2 — Networking foundations
- IP address
- DNS
- Default gateway/router

### Day 3 — Linux and Termux basics
- `pwd`, `ls`, `whoami`
- Creating folders and files with `mkdir`, `cd`, and `echo`
- Reading files with `cat`, `head`, and `tail`
- Counting lines/words with `wc`

### Python setup and early practice
- Installed Python in Termux (Python 3.14.10 at the time)
- Used `print()` and variables
- Created and ran `first.py` and `second.py`
- Practiced arithmetic in a calculator program

### Day 7 — Conditions
- `if` / `else`
- Comparison operator `>=`
- Indentation
- Practiced with `age = 15`

### Day 8 — `for` loops
- `range(1, 6)` prints 1 through 5
- The stop value in `range()` is excluded

### Day 9 — `while` loops
- Repeating while a condition remains true
- Updating a counter with `count = count + 1`
- Example condition: `count <= 5`

### Day 10 — Lists
- Creating lists with square brackets `[]`
- Adding items with `append()`
- Counting items with `len()`
- Accessing items by index; indexing starts at 0

### Day 11 — Dictionaries
- Creating dictionaries with braces `{}`
- Key/value pairs
- The key is before the colon; the value is after it

### Day 12 — Adding and updating dictionary entries
- A new key assignment adds a new entry
- Assigning to an existing key changes its value
- Example: `student["subject"] = "Linux"`

### Day 13 — Deleting dictionary entries
- Used `del student["subject"]`
- Confirmed that `del` removes both the key and its value

### Day 14 — Functions
- Defined a function with `def welcome():`
- Called the function more than once

### Day 15 — Function parameters
- Passed different names into `welcome(name)`
- Understood that the parameter receives the supplied value

### Day 16 — Return values
- Used `return` to send a result back from a function
- Example: `add(10, 20)`

### Day 17 — Function practice
- Created a subtraction function using `return a - b`
- Ran the program successfully

## Email security learning plan

Barsul wants practical, hands-on learning about sponsorship scams, phishing, malicious attachments, APK risks, and WhatsApp/account compromise, motivated in part by a past incident affecting a family member. The aim is defensive learning and helping creators stay safe.

Planned modules:
1. Email headers and sender investigation: From, Reply-To, Return-Path, SPF, DKIM, DMARC.
2. Images and tracking pixels: how remote images load and how to limit tracking.
3. Attachment security: PDF, ZIP, APK file identification and safe static analysis.
4. Download-link investigation: URL structure, redirects, domain reputation, and safe inspection.
5. Android APK and malware analysis: package contents, permissions, accessibility risks, indicators, and defenses.

Practical boundaries:
- Use owned devices, test accounts, and intentionally vulnerable training environments, or systems with explicit authorization.
- Safe simulations and analysis are appropriate.
- Do not steal real credentials, take over another person's account, deploy malware, or send deceptive harmful files to real people.
- For sponsorship exercises, use clearly fictional brands and transparent training messages. Do not impersonate real businesses or creators.

## Current practical lab

- Created `~/cyberlab/email_lab` in Termux.
- Created `sponsorship.txt` containing a fictional sponsorship email for training.
- A `link_test.py` example was provided to parse a harmless reserved `.invalid` demo URL, but the user has not yet confirmed running it.
- A fictional campaign concept was drafted for “Bengal Gadget House,” including a 20-item gadget catalogue and creator sponsorship terms. It is a training scenario, not a real company or offer.
- The fictional creator/channel scenario discussed was “Sabir Uddin Sheikh” / “mukya g”; do not treat these as verified facts or contact them. Any real-world test would require explicit authorization.

## Latest practical checkpoint — 2026-12-04

- Barsul reopened Termux and ran: `cd ~/cyberlab/email_lab && ls -la`.
- Screenshot confirms the folder exists and currently lists only `sponsorship.txt` (213 bytes); no `email_header.txt` or `link_test.py` is visible in that directory.
- Therefore the next confirmed task is to create a harmless, fictional sample email header file named `email_header.txt`, then inspect it line by line. Do not assume it already exists.
- Continue with Module 1: From, Reply-To, Return-Path, Received, Authentication-Results, SPF, DKIM, and DMARC.
- Explain that SPF checks authorized sending infrastructure, DKIM checks a domain signature, and DMARC checks alignment/policy; none alone proves that a message's human sender or offer is trustworthy.
- Practical work must remain defensive and confined to the learner's own devices/accounts or explicitly authorized lab targets. For relatives' devices/accounts, obtain clear permission first; use mock samples for demonstrations.

## Teaching and record-keeping agreement

- Explain in Bengali.
- Teach by practical exercises, one small task at a time; avoid overwhelming lists of commands and unnecessary quizzes.
- Prefer pasteable Termux commands using `cat > filename <<'EOF'`; Nano editing has been difficult.
- Use the name `Barsul` in examples.
- Explain what each task does and what output to expect.
- Wait for a screenshot or confirmation before giving the next step.
- After each completed practical step, append the date, exact task, command/file created, observed result, and next checkpoint to this same main learning file: `learning/cybersecurity/README.md`.
- Do not mark a task complete until Barsul confirms it or provides evidence. Keep the learning log useful as a future self-study book.

## Current checkpoint — paused

Barsul has paused lessons for now and wants to resume later. Start next time by briefly reminding him:
- Python Day 17 is complete.
- The Email Lab folder and fictional `sponsorship.txt` are in place.
- The latest Termux screenshot shows only `sponsorship.txt` in the lab folder.
- Next task: create and inspect the sample `email_header.txt`.
- Continue one small task at a time, in Bengali, with direct instructions and no unnecessary quizzes.


## Practical training project plan — Bengal Gadget House

This is a fictional, offline-first cybersecurity awareness exercise. “Bengal Gadget House” is a training-only company concept, not a real business. No real people will be impersonated, no deceptive message will be sent to unsuspecting recipients, and no real login credentials or payment details will be collected.

### Confirmed project elements from earlier notes
- Fictional company concept: Bengal Gadget House.
- A 20-item gadget catalogue and creator sponsorship terms were previously discussed, but the complete item names and exact offer amounts are not present in the currently available learning file.
- A fictional YouTube creator/channel scenario was mentioned as “Sabir Uddin Sheikh” / “mukya g”; this is only a prior training reference and must not be treated as a verified identity or contacted.
- Termux folder `~/cyberlab/email_lab` and `sponsorship.txt` exist according to the 2026-12-04 screenshot.
- The exact local contents of `sponsorship.txt` have not yet been retrieved or reviewed. A GitHub fetch for a repository-root `sponsorship.txt` returned not found; the file is currently evidenced only as a local Termux file.

### Items to prepare and preserve in this learning project
1. Project brief: fictional company profile, purpose, and clear “training simulation” label.
2. Fictional product catalogue: 20 generic gadget entries; avoid real brand impersonation.
3. Fictional sponsorship offer sheet: sample product-loan/gift and payment figures clearly marked as invented training values.
4. Sample sponsorship email: clearly labeled as a lab specimen, addressed only to a self-owned test inbox if email delivery is later needed; default exercise is offline text analysis.
5. Sample email header: fabricated reserved `.invalid` domains and non-routable examples; inspect From, Reply-To, Return-Path, Received, Authentication-Results, SPF, DKIM, and DMARC.
6. Safe link specimens: reserved `.invalid` URLs only; parse URL components and discuss warning signs without opening unknown live links.
7. Attachment specimens: harmless text/PDF/ZIP metadata examples; do not create or distribute malware or weaponized files.
8. Screenshot evidence: save only relevant lab screenshots, redact personal email addresses, phone numbers, tokens, and private account details.
9. Lesson log: for each practical step record date, goal, exact command/file, observed output, explanation, and next checkpoint.

### Learning sequence
- Phase 0 — Confirm and inventory existing local files; read `sponsorship.txt` without sending it anywhere.
- Phase 1 — Build the fictional company brief, product catalogue, and transparent training-only sponsorship terms.
- Phase 2 — Analyze the sample sponsorship email: sender claims, Reply-To mismatch, urgency, offer plausibility, and suspicious requests.
- Phase 3 — Create and inspect the fabricated email header; understand SPF, DKIM, and DMARC as domain-authentication signals, not proof that an offer is genuine.
- Phase 4 — Safely inspect reserved `.invalid` links and learn URL structure, redirects conceptually, and reputation checks without visiting suspicious live destinations.
- Phase 5 — Review harmless attachment metadata and Android APK permission concepts using safe sample information only.
- Phase 6 — Produce a defensive checklist for protecting a creator's email, YouTube, and messaging accounts, including recovery and multi-factor authentication.

### Non-negotiable safety rules
- Work only on Barsul's own devices and test accounts, or with explicit permission from the owner.
- Do not send deceptive phishing or sponsorship messages to real creators, relatives, or strangers. Do not impersonate a real company/person.
- Do not collect passwords, OTPs, session cookies, payment credentials, or personal data.
- No credential-harvesting pages, account takeover, malware deployment, stealth, persistence, or bypassing security controls.
- Use offline mock files and reserved `.invalid` domains by default. Any real-world demonstration must be transparent and consent-based.
- If a real suspicious email or link is reviewed, do not click it or download its attachment; redact personal data before sharing screenshots.

### Planning checkpoint — 2026-12-04
- Plan recorded from the existing GitHub notes and the user's latest request.
- Exact 20 product names, sample offer amount, original email wording, and previously shared phishing screenshots are not available in the inspected repository file. Do not invent them as recovered historical facts.
- Next action: inspect the existing local `sponsorship.txt` with `cat sponsorship.txt`; then record its actual content and continue with one small practical task at a time.


## Practical evidence — 2026-12-04: sponsorship.txt reviewed

The user's Termux screenshot shows the command `cat sponsorship.txt` run inside `~/cyberlab/email_lab`. The visible file content is:
- From: Demo Brand
- To: Barsul
- Subject: YouTube Sponsorship Offer
- Greeting: Hello Barsul
- Body: “We would like to collaborate with your YouTube channel.”
- It explicitly says: “This is a cybersecurity training email.”
- Sign-off: “Stay Safe! / Demo Brand Security Team”

### Name-use instruction
- Do not use the user's personal name “Barsul” in any operational or simulated company material: not in recipient fields, greetings, sender identities, product examples, URLs, sample accounts, or practical attack/defense scenarios.
- Keep “Barsul” only as the learner/owner name in this private learning record where needed to identify whose course this is. Do not copy it into lab specimens.
- For future fictional email and creator exercises, use a neutral invented label such as “Creator Test Account” or “Creator A”, and keep all identities clearly fictional.
- The existing `sponsorship.txt` screenshot is historical evidence and shows the old name in its To/Greeting fields. Do not treat that old version as permission to reuse the name. When revising the local sample later, replace those fields with the neutral test label and record the change only after the user confirms it.

### Confirmed next checkpoint
- The old sample email is a transparent training email, not a deceptive real-world phishing message.
- Next, revise the local sample so it uses a neutral fictional recipient label, then create the fictional company/product/offer materials. Keep all activity offline and use reserved `.invalid` domains.


## Session agreement — plan first, begin tomorrow

- The learner asked to begin the practical course tomorrow, not in the current session.
- Before the first practical command, present the agreed project plan and explain the single next task.
- Follow the plan in order; do not jump ahead or give multiple practical tasks at once.
- After each task is performed, wait for the learner's screenshot or confirmation, explain the result, and update this same README with the date, task, exact command/file, observed result, lesson learned, and next checkpoint.
- Keep the README as the main course book and source of truth. Do not claim a practical task is complete without evidence.
- The first session should begin with the already-existing local `sponsorship.txt`: review the screenshot-confirmed sample and replace the personal-name recipient/greeting with neutral labels such as `Creator Test Account` / `Creator A`. Do not overwrite the local file until the learner is ready and confirms the command.
- Then proceed in sequence: fictional company profile; 20-item generic gadget catalogue; clearly fictional sponsorship offer terms; sample email analysis; fabricated email header; safe reserved-domain link analysis; harmless attachment/APK permission review; account-protection checklist.
- All practical exercises stay offline or within the learner's own devices/test accounts and explicit permissions. No deceptive messages to unsuspecting people, no real credential/OTP collection, no malware, and no unauthorized account/device access.
- Do not use the learner's personal name in operational lab artifacts or scenarios. Keep it only in this private learning record if needed.


## Completed practical task — 2026-12-04: update and verify sponsorship.txt

### Goal
Replace the learner's personal name in the local training email with neutral fictional labels, and make the simulation status explicit.

### Command used
```bash
cd ~/cyberlab/email_lab
cat > sponsorship.txt <<'EOF'
TRAINING SIMULATION — NOT A REAL OFFER

From: Demo Brand
To: Creator Test Account
Subject: YouTube Sponsorship Offer

Hello Creator A,

We would like to collaborate with your YouTube channel.

This is a fictional cybersecurity training email.
No real sponsorship or payment is being offered.

Stay Safe!
Demo Brand Security Team
EOF

cat sponsorship.txt
```

### Observed result
- The user's latest Termux screenshot shows the `cat sponsorship.txt` command and the saved contents.
- The file begins with `TRAINING SIMULATION — NOT A REAL OFFER`.
- Recipient is `Creator Test Account`; greeting is `Hello Creator A`.
- It states that this is a fictional cybersecurity training email and that no real sponsorship or payment is offered.
- The old version with the learner's personal name appears earlier in the terminal scrollback, but the final `cat` output confirms the updated saved file.

### What was learned
- `cat > filename <<'EOF'` writes/replaces a text file from a pasted block.
- `cat filename` reads back the saved file so the result can be verified.
- Neutral fictional identities keep practical training materials separate from the learner's personal identity.

### Status
COMPLETED — verified from the final `cat sponsorship.txt` output in the screenshot.

### Next checkpoint
Create the fictional Bengal Gadget House company profile as an offline training document. Keep it clearly labeled as fictional and do not contact real creators or send messages.


## Proposed 20-item creator equipment catalogue — 2026-12-04

The user clarified that the fictional Bengal Gadget House catalogue should focus on everyday equipment used by social-media content creators to record and produce videos. The following are proposed product categories based on general creator-equipment research, not recovered historical product names and not yet final approved inventory.

1. Smartphone with a good video camera — everyday mobile recording.
2. Smartphone tripod — stable fixed shots.
3. Wireless lavalier microphone — clear voice while moving.
4. Wired clip-on microphone — lower-cost voice recording.
5. Ring light — front-facing light for talking-head videos.
6. Portable LED video panel — compact adjustable lighting.
7. Softbox light kit — softer indoor lighting.
8. Light stand — holds lights at a useful height.
9. Phone holder / clamp — secures a phone to a stand or rig.
10. Smartphone video cage / rig — mounting points for mic and light.
11. Smartphone gimbal stabilizer — smoother moving footage.
12. Selfie stick with tripod base — walk-and-talk and group framing.
13. Bluetooth camera remote — starts recording from a distance.
14. Power bank — extra power during shoots.
15. Phone charging cable / fast charger — recharge between sessions.
16. Portable SSD — backup for large video files.
17. High-capacity microSD card / card reader — removable storage and transfers where supported.
18. Closed-back monitoring headphones — listen for noise and audio problems.
19. Portable backdrop / background cloth — consistent recording background.
20. Reflector / diffuser — soften or bounce available light.

### Research note
- Common creator-equipment guidance consistently emphasizes a phone/camera, microphone, lighting, and stable tripod/stabilizer as the core setup; storage, power, mounts, headphones, and backdrops are useful supporting accessories.
- Sources consulted: Sprout Social creator-tools guide; Creator Growth Lab starter equipment checklist (updated July 11, 2026); Vimeo video-equipment guide (updated August 10, 2026); social video equipment guide (November 27, 2026).
- This is a practical category list for a fictional training catalogue. It does not claim every creator uses all 20 items. The first four essentials for a beginner phone setup are usually phone, tripod, microphone, and light.
- Status: PROPOSED — awaiting the learner's confirmation before turning it into the final company catalogue or assigning fictional prices/offers.


## Sponsorship-bait scenario clarified — 2026-12-04

The learner clarified the fictional sponsorship scenario:
- A made-up shop offers to send creator equipment/products as gifts.
- The creator is asked to review the products and promote the shop name/address.
- The shop also promises a cash payment in exchange for the review/promotion.
- This is the social-engineering pattern the learner wants to understand because similar tempting offers can be used in scams.

### Safe training treatment
- Study this as a scam-awareness case: identify the offer, the requested promotion, the promised gifts/payment, and what verification a creator should perform before accepting.
- Build an offline specimen email and analysis worksheet using fictional company and creator identities, reserved `.invalid` domains, and clearly invented details.
- Do not send deceptive bait messages to unsuspecting real creators or members of the public. Do not impersonate a real shop, use a real shop address, or promise gifts/money to obtain real promotion.
- If a live demonstration is ever desired, it must be explicitly disclosed as a simulation and limited to consenting participants/test accounts. No credentials, OTPs, payment details, or personal data are collected.
- Teach a verification checklist: independently locate the business's official contact details; verify the sender domain and reply-to; confirm product, payment, review, disclosure and return terms in writing; do not pay fees or share OTP/passwords; do not install APKs or open unexpected attachments; keep a record of the agreement.
- The 20-item creator-equipment catalogue remains proposed and approved in concept by the learner. Specific prices, cash amounts, shop address, and detailed offer terms are not yet agreed; do not invent them as historical facts.

### Next checkpoint
Draft an offline, clearly fictional sponsorship-offer specimen and a parallel red-flag analysis checklist. Use no real recipient or live sending.


## Clarification of the learning scenario — 2026-12-04

The learner clarified that the creator-promotion offer is only ONE selected example among many kinds of unsolicited company-style outreach creators may receive. Such messages may include:
- Company emails asking creators to promote a shop, service, product, or brand.
- Product photos, promotional videos, catalogues, and links.
- Offers of free products, gifts, commissions, or cash payment — or requests to promote without payment.
- Requests to publish a review, mention a shop name/address, or share promotional content.

Important: The learner is selecting this scenario solely as a practical cybersecurity-awareness case study. He is NOT saying he intends to accept the offer, buy the products, promote the shop, or continue a real commercial relationship later. Do not frame the project as a genuine marketing campaign or assume future purchase/promotion intent.

Training objective:
- Understand how creator-targeted promotional messages are structured.
- Distinguish legitimate sponsorship outreach from scams and phishing.
- Examine text, images, videos, attachments, links, sender identity, requested actions, and any payment/product promises.
- Use offline fictional examples and safe, non-clickable/reserved-domain specimens.
- Do not send deceptive outreach to real creators or solicit real purchases/promotions.

The previously selected Bengal Gadget House creator-equipment offer remains a fictional example only, not a real business plan.


## Completed practical task — 2026-12-04: fictional company profile

### Goal
Create an offline company profile for the cybersecurity-awareness case study.

### File created
`~/cyberlab/email_lab/company_profile.txt`

### Content confirmed in the Termux screenshot
- Header: CYBERSECURITY TRAINING SIMULATION / FICTIONAL COMPANY PROFILE
- Company Name: Bengal Gadget House
- Country: Bangladesh
- Business Type: Mobile and Creator Equipment
- Training scenario: the fictional company contacts social media creators.
- Promotional materials: product photographs, demonstration videos, catalogues, sponsorship emails, review proposals, and promotional links.
- Possible offers: free product samples, cash payment, affiliate commission, and product review collaboration.
- Important notice: the company is fictional; the document is for cybersecurity education only; no real products, payments, or promotions are involved.

### Verification
The screenshot shows `cat company_profile.txt` and the full saved file contents. The output confirms the profile was written and can be read back. A stray partial-looking line appears in the earlier terminal scrollback during paste, but the final `cat` output is clean and complete.

### What was learned
- Create a structured text file with a heredoc in Termux.
- Read back the saved file to verify its actual contents.
- Separate a fictional training scenario from any real company or commercial activity.

### Status
COMPLETED — verified from the user's screenshot.

### Next checkpoint
Prepare the 20-item social-media creator equipment catalogue as a separate offline text file. Use the previously proposed list and keep it clearly marked as fictional training material. Do not assign prices or offers until those are discussed separately.


## Completed practical task — 2026-12-04: 20-item creator equipment catalogue

### Goal
Create a separate offline catalogue of 20 common tools used by social-media creators to record and produce videos.

### File created
`~/cyberlab/email_lab/products.txt`

### Contents confirmed
1. Smartphone Camera
2. Mobile Tripod
3. Wireless Microphone
4. Wired Clip Microphone
5. Ring Light
6. LED Video Light
7. Softbox Light
8. Light Stand
9. Phone Holder Clamp
10. Smartphone Video Rig
11. Mobile Gimbal
12. Selfie Stick Tripod
13. Bluetooth Remote
14. Power Bank
15. Fast Charger and Cable
16. Portable SSD
17. Memory Card and Reader
18. Monitoring Headphones
19. Video Background
20. Reflector and Diffuser

The file is labeled as a fictional training catalogue; it states that no real products are being sold and that it is for cybersecurity education only.

### Verification and interpretation
- The user's screenshot shows `cat products.txt` with all 20 numbered product entries and the training-only notice.
- The screenshot also shows `wc -l products.txt` returning `29 products.txt`.
- `wc -l` counts newline-terminated lines in the whole text file, not products. The 29 lines include headings, blank lines, 20 product lines, and the notice. The product count is 20, as confirmed by the numbered list.
- A stray partial `EOFs file is for cybersecurity education only.` appears in earlier terminal scrollback, but the final `cat products.txt` output is clean and complete.

### What was learned
- Store a numbered catalogue in a separate text file.
- Use `cat` to inspect the saved contents.
- Use `wc -l` to count file lines, while remembering that line count is not the same as the number of listed products.

### Status
COMPLETED — verified from the user's screenshot.

### Next checkpoint
Create a clearly fictional sponsorship offer sheet for the catalogue, with sample product-gift and cash-payment terms clearly marked as invented training values. Do not send the offer to real people or present it as a real business offer.


## Prepared next practical task — fictional sponsorship offer sheet (2026-12-04)

This is prepared for the next Termux exercise; it is NOT yet created locally or marked complete.

### Training-only sample terms
- Fictional company: Bengal Gadget House.
- Fictional recipient: Creator A / Creator Test Account.
- Sample gift bundle: Wireless Microphone, Mobile Tripod, Ring Light.
- Sample cash honorarium: BDT 3,000 (invented solely for this exercise; not a real offer).
- Sample deliverable: one 60–90 second product-review video and a clear mention that the shop is fictional in this training simulation.
- Sample promotional details: fictional shop name only; no real street address, phone number, bank details, or live website.
- Sample conditions: product/payment are hypothetical; no upfront fee; no password, OTP, account access, or personal payment information is requested.
- Required safety label: “TRAINING SIMULATION — NOT A REAL OFFER. No products or money will be sent or paid.”

### Next practical file
Create `~/cyberlab/email_lab/offer_sheet.txt` with the above details, inspect it using `cat offer_sheet.txt`, and wait for screenshot confirmation. Only then record the task as completed.


## Completed practical task — 2026-12-04: fictional sponsorship offer sheet

### Goal
Create an offline, clearly fictional sponsorship-offer document for the creator-equipment case study.

### File created
`~/cyberlab/email_lab/offer_sheet.txt`

### Contents confirmed in the user's screenshot
- Training label: `TRAINING SIMULATION — NOT A REAL OFFER`
- Fictional company: Bengal Gadget House
- Document title: Fictional Sponsorship Offer Sheet
- Recipient: Creator A
- Gift products: Wireless Microphone, Mobile Tripod, Ring Light
- Sample cash honorarium: BDT 3,000
- Sample video requirement: one 60–90 second product review video
- Promotional requirement: mention the fictional shop name in the video
- Conditions: fictional training exercise; no real products delivered; no real payment; no upfront fee; no password or OTP requested; no real shop address or contact details used.

### Verification
The screenshot shows `cat offer_sheet.txt` displaying the saved document, including the training-only label, offer terms, and safety conditions. A partial paste/EOF artifact appears in earlier terminal scrollback, but the final file output is complete and correctly formatted.

### What was learned
- Write a structured offer sheet to a text file.
- Read back the saved file with `cat`.
- Separate fictional sample values from real commercial offers.
- Identify important safety conditions in a creator sponsorship proposal.

### Status
COMPLETED — verified from the user's screenshot.

### Next checkpoint
Create an offline sample sponsorship email based on this fictional offer sheet, clearly marked as a training simulation and using neutral fictional identities. Then analyze its sender claims, promised gifts/payment, requested promotion, and warning signs. Do not send the email to anyone.


## Prepared next practical task — sample sponsorship email analysis (2026-12-04)

The next local exercise will create `sample_sponsorship_email.txt`. It is an offline specimen only and must never be sent to a real person.

### Specimen design
- Prominent label: TRAINING SIMULATION — NOT A REAL EMAIL.
- Fictional sender: `partnerships@bengalgadget.example.invalid`
- Fictional reply-to: `reply@contact.example.invalid`
- Recipient: Creator Test Account
- Subject: Creator Product Review Collaboration
- Offer: wireless microphone, mobile tripod, ring light, and invented BDT 3,000 sample honorarium.
- Request: review the products and mention the fictional shop name.
- Attachment reference: `creator_catalogue_SAMPLE.txt` (descriptive placeholder only; no actual attachment).
- Link reference: `https://bengalgadget.example.invalid/offer` (reserved invalid domain; never resolves to a real shop).
- Explicit footer: fictional training specimen; no real products, payments, or promotion; do not reply or click.

### Analysis points for the following lesson
- Compare From and Reply-To domains.
- Identify the gift/payment promise and requested promotional action.
- Inspect the domain ending and explain why reserved `.invalid` is non-production.
- Discuss how a real creator should independently verify the business and terms before accepting any offer.
- Distinguish suspicious signals from proof: one signal alone does not establish fraud.

### Status
PREPARED — not yet created in Termux and not complete. Wait for the user's screenshot after creating and reading back the file.


## Completed practical task — 2026-12-04: offline sample sponsorship email

### Goal
Create and inspect a fictional creator-sponsorship email specimen for defensive analysis.

### File created
`~/cyberlab/email_lab/sample_sponsorship_email.txt`

### Contents verified from the user's screenshot
- Label: TRAINING SIMULATION — NOT A REAL EMAIL
- From: `partnerships@bengalgadget.example.invalid`
- To: Creator Test Account
- Subject: Creator Product Review Collaboration
- Greeting: Hello Creator A
- Fictional shop: Bengal Gadget House
- Gift products: Wireless Microphone, Mobile Tripod, Ring Light
- Sample honorarium: BDT 3,000
- Request: review the products and mention the fictional shop name
- Notice: cybersecurity training exercise; no real products or money are offered
- Instruction: do not reply or click any links
- Closing: END OF TRAINING SPECIMEN

### Verification
The screenshot shows `cat sample_sponsorship_email.txt` and the final saved output. The final displayed text includes the training label, fictional sender domain, product list, sample amount, explicit training notice, and no-reply/no-click warning. Earlier terminal scrollback shows an incomplete prior paste fragment, but the final `cat` output is complete and correct.

### What was learned
- Create an offline email specimen as a text file.
- Inspect the saved message with `cat`.
- Identify the sender, recipient, subject, offer, requested action, and safety notice.
- The `.invalid` domain is a reserved example domain, not a real sender or live shop.

### Status
COMPLETED — verified from the user's screenshot.

### Next checkpoint
Analyze this sample email line by line: distinguish sender identity, recipient, subject, offer, requested promotion, and training warning. Explain that a sender display/address alone does not establish legitimacy. Do not send this specimen to anyone; if a later family demonstration is planned, first make it transparent and obtain the recipient's consent, using a clearly labeled training message.


## Completed practical task — 2026-12-04: extract From, To, and Subject

### Goal
Use `grep` to identify the three basic email fields in the saved sample.

### Command used
```bash
cd ~/cyberlab/email_lab
grep -nE '^(From|To|Subject):' sample_sponsorship_email.txt
```

### Observed result from screenshot
```text
3:From: partnerships@bengalgadget.example.invalid
4:To: Creator Test Account
5:Subject: Creator Product Review Collaboration
```

### Explanation
- `grep` searches text for a matching pattern.
- `-n` prints the matching line number.
- `-E` enables the extended pattern, allowing the alternatives `From|To|Subject`.
- `^` means the field must start at the beginning of a line.
- The output identifies the claimed sender, intended recipient label, and subject. It does not authenticate the sender or prove that an email is genuine.

### Status
COMPLETED — the user's screenshot shows the exact command and all three expected fields.

### Next checkpoint
Inspect whether the sample contains a `Reply-To` field. Explain that this specimen currently has no Reply-To header; do not invent one or imply that the From and Reply-To values differ. Then teach how to assess mismatches in real emails using full headers.


## Completed practical task — 2026-12-04: check for Reply-To header

### Goal
Check whether the offline sample email contains a `Reply-To:` field.

### Command used
```bash
cd ~/cyberlab/email_lab
grep -n '^Reply-To:' sample_sponsorship_email.txt
```

### Observed result
The user's screenshot shows the command executed and the Termux prompt returned with no matching output. This confirms that the current sample file does not contain a line beginning with `Reply-To:`.

### Explanation
- `grep` prints matching lines; no output means no matching Reply-To field was found in this file.
- This is expected for the current specimen. It is not evidence of a mismatch or of malicious behavior.
- Real email systems may use a Reply-To field; when present, compare its domain with the From address and independently verify any unexpected difference.

### Status
COMPLETED — command and empty result visible in screenshot.

### Next checkpoint
Teach the learner how to inspect a real email's full headers safely, using only a consented test email or a synthetic header specimen. Explain the difference between message text fields and transport/authentication headers such as Received, Return-Path, Authentication-Results, SPF, DKIM, and DMARC. No live email should be sent until the user explicitly chooses a consenting recipient and the message is clearly labeled as a simulation.


## Completed practical task — 2026-12-04: create fictional email header

### Goal
Create an offline, fabricated email-header specimen for defensive learning.

### File created
`~/cyberlab/email_lab/email_header.txt`

### Contents confirmed in screenshot
- Label: TRAINING SIMULATION — FAKE EMAIL HEADER
- From: `partnerships@bengalgadget.example.invalid`
- Reply-To: `reply@contact.example.invalid`
- To: Creator Test Account
- Subject: Creator Product Review Collaboration
- Return-Path: `bounce@bengalgadget.example.invalid`
- Received: fabricated trace from `mail.example.invalid` by `mx.example.invalid`
- Authentication-Results: simulated `spf=pass`, `dkim=pass`, `dmarc=pass`
- Notice: all header values are fictional, authentication results are simulated, and this is not a real email header.

### Verification
The user's screenshot shows the heredoc command creating `email_header.txt`, followed by `cat email_header.txt` displaying the complete saved content. The file is confirmed as an offline training specimen.

### What was learned
- Email headers contain routing and authentication metadata beyond the visible message body.
- `From`, `Reply-To`, and `Return-Path` serve different purposes.
- `Received` lines represent mail-transfer trace information; real messages can contain multiple such lines.
- SPF, DKIM, and DMARC results are shown in Authentication-Results, but the values here are simulated and do not authenticate any real message.
- A passing authentication result alone does not prove that the offer itself is trustworthy.

### Status
COMPLETED — verified from the user's screenshot.

### Next checkpoint
Inspect and compare the From, Reply-To, and Return-Path domains in the fabricated header, then explain SPF, DKIM, and DMARC separately. Keep the exercise offline; do not send the fabricated message or header to anyone.


## Completed practical task — 2026-12-04: extract From, Reply-To, Return-Path

### Goal
Use grep to extract three address-related fields from the fabricated header specimen.

### Command used
```bash
cd ~/cyberlab/email_lab
grep -nE '^(From|Reply-To|Return-Path):' email_header.txt
```

### Observed output from screenshot
```text
3:From: partnerships@bengalgadget.example.invalid
4:Reply-To: reply@contact.example.invalid
8:Return-Path: bounce@bengalgadget.example.invalid
```

### Explanation
- From is the address shown as the sender in the message.
- Reply-To is the address designated for replies, if present.
- Return-Path is associated with the envelope sender/bounce handling and is added by the receiving mail system; it is not simply another user-editable display field.
- The Reply-To domain differs from the From domain in this fabricated specimen. This is a reason to verify context and independently confirm the sender, not proof of phishing.
- All addresses use reserved `.invalid` example domains and are fictional.

### Status
COMPLETED — screenshot shows the command and all three matching lines.

### Next checkpoint
Extract the Authentication-Results block and explain that SPF, DKIM, and DMARC are simulated labels in this training file, not real authentication. Then separately study the concepts and limits of each check.


## Completed practical task — SPF/DKIM/DMARC field extraction

The learner's screenshot confirms the command:
```bash
grep -nE 'spf=|dkim=|dmarc=' email_header.txt
```
returned:
```text
15: spf=pass;
16: dkim=pass;
17: dmarc=pass
```
These are simulated values in the fabricated training header only; they are not results from a real email or domain.

## Change in learning direction — user wants hands-on testing on own Android phone

The learner clarified that the goal is not merely to create fictional examples. They want to learn practical cybersecurity by testing their own phone. Going forward:
- Prioritize real, observable defensive checks on the learner's own Android device and own accounts, with the learner operating the device.
- Clearly distinguish real device observations from fabricated training examples; never label simulated SPF/DKIM/DMARC results as real.
- Begin with safe baseline inventory and Android security checks: Android version, security update status, installed apps reviewed by the owner, app permissions, accessibility/device-admin access, Play Protect status, screen lock, backup and account recovery settings.
- For network/email checks, use accounts and systems the learner owns and non-invasive verification methods.
- Do not guide unauthorized access, credential theft, OTP interception, stealth, persistence, malware deployment, or exploitation of other people's devices/accounts.
- Do not send deceptive phishing messages. If a family member participates, explain the exercise first and obtain their explicit consent; use a clearly labeled simulation.
- Keep a dated log of each actual command, output, finding, explanation, and remediation in this README after the learner shares evidence.
- Next practical checkpoint: start a basic Android device security audit. First identify Android version and security patch level in Settings > About phone > Android version (menu labels may vary). Do not install tools or change settings before recording the baseline.


## New learning module — Google account security: vulnerable vs protected

The learner wants to understand why Google accounts without additional security controls are more exposed, and why accounts with stronger protections resist common compromise attempts. This is a defensive learning objective, not permission to access accounts without authorization.

### Safe study plan
1. Compare account security concepts: unique passwords, passkeys, two-step verification, recovery methods, connected apps, and active sessions.
2. Study common compromise categories at a conceptual level: phishing, password reuse/credential stuffing, malicious apps, session theft, recovery-channel abuse, and SIM-swap/social-engineering risks.
3. Build a local/offline account-security decision table or mock login flow; do not collect real credentials, OTPs, cookies, or recovery codes.
4. Use only a dedicated test account owned by the learner for any live sign-in/security-setting demonstrations, and do not deliberately weaken a primary/personal Google account.
5. Compare protections by observing account security settings and test-account behavior; no attempts to bypass Google's protections or access another person's account.
6. Record findings and practical steps in this README after each verified exercise.

### Safety boundaries
- Do not provide instructions to break into accounts, bypass two-step verification, steal sessions/cookies, intercept OTPs, exploit recovery flows, or evade account security.
- Do not ask the learner to share passwords, OTPs, recovery codes, session tokens, or private account identifiers.
- Do not disable protections on the learner's main Google account to create vulnerability. Use a disposable test account and safe mock examples instead.
- A missing security setting increases risk; it does not mean an account can automatically or reliably be hacked.

### Next checkpoint
Explain the main attack categories at a high level, then create an offline comparison worksheet for a vulnerable mock account and a protected mock account. No live account testing until the learner confirms they are using a test account they own.


## Completed practical task — Google Account Security comparison worksheet

### File created
`~/cyberlab/email_lab/account_security.txt`

### Verification from screenshot
The user's screenshot shows `cat account_security.txt` displaying the full comparison:
- Account A — weak security: reused password, two-step verification disabled, passkey not enabled, outdated recovery information, connected apps not reviewed.
- Account B — strong security: unique strong password, two-step verification enabled, passkey enabled, recovery information updated, connected apps reviewed.
- Topics listed: password reuse, phishing, credential stuffing, recovery account risks, suspicious connected apps, unknown active sessions, two-step verification, and passkey protection.
- Notice: fictional test accounts, no real passwords/account details, defensive cybersecurity learning.

### What was learned
This is a comparison worksheet only; it does not test or access any real Google account. The learner has created the file and verified its saved contents using `cat`.

### Status
COMPLETED — verified from the screenshot.

### Next checkpoint
Explain password reuse versus credential stuffing using a local offline toy example with dummy strings only. Do not use real passwords, real account identifiers, leaked credential lists, or attempt logins against any service. Show how a defender can detect and reduce the risk.


## Completed practical task — identify fictional password reuse

### File created
`~/cyberlab/email_lab/password_demo.txt`

### Verified contents from screenshot
```text
FICTIONAL TRAINING DATA

site_a: DEMO-PASSWORD-123
site_b: DEMO-PASSWORD-123
site_c: ANOTHER-DEMO-PASSWORD-456
```

### Finding
The same dummy password appears for site_a and site_b. site_c uses a different dummy password. This demonstrates password reuse in a local toy dataset only; no real credentials or accounts were involved.

### What was learned
- Reusing one password across services means a breach at one service can put other accounts at risk if the same password is tried elsewhere.
- The screenshot confirms the file was created and read back with `cat password_demo.txt`.
- This exercise does not perform credential stuffing or attempt any login.

### Status
COMPLETED — verified from the user's screenshot.

### Next checkpoint
Use a local text-processing command to count repeated dummy password values without printing or testing credentials against any service. Then discuss defensive actions: unique passwords via a password manager, passkeys/MFA, and checking account security alerts. Keep all test data fictional.


## Completed practical task — count repeated fictional password values

### Command used
```bash
cd ~/cyberlab/email_lab
awk -F': ' '/^site_/{print $2}' password_demo.txt | sort | uniq -c
```

### Observed output from screenshot
```text
1 ANOTHER-DEMO-PASSWORD-456
2 DEMO-PASSWORD-123
```

### Explanation
- `awk -F': '` splits each matching line at colon-space and prints the second field.
- `/^site_/` limits the input to the three fictional site records.
- `sort` groups identical values together.
- `uniq -c` counts each distinct value.
- The output confirms that the dummy value `DEMO-PASSWORD-123` occurs twice, while `ANOTHER-DEMO-PASSWORD-456` occurs once.
- This is local analysis of fabricated strings only; no credentials were tested against any service.

### Status
COMPLETED — screenshot shows the command and expected counts.

### Next checkpoint
Create a short local note explaining why password reuse enables credential-stuffing risk, and list defensive mitigations: unique passwords, a reputable password manager, passkeys or MFA, and checking sign-in/security alerts. Do not perform login attempts or use leaked credential lists.


## Completed practical task — credential stuffing defensive notes

### File created
`~/cyberlab/email_lab/credential_stuffing_notes.txt`

### Verified contents from screenshot
- Topic: Credential Stuffing
- Definition: an account attack that abuses previously exposed login pairs.
- Why password reuse is dangerous:
  1. A password may leak from one service.
  2. The same password may be used elsewhere.
  3. Other accounts may become vulnerable.
- Defensive protection:
  1. Use a unique password for every service.
  2. Use a reputable password manager.
  3. Enable Passkeys or Two-Step Verification.
  4. Review recent security alerts.
  5. Remove unknown connected applications.
- Notice: defensive learning note; no real login attempts are performed.

### Verification
The screenshot shows `cat credential_stuffing_notes.txt` displaying the complete, correctly formatted saved file. Earlier terminal paste scrollback contains visual selection/overlap artifacts, but the final `cat` output is clean and complete.

### Status
COMPLETED — verified from the user's screenshot.

### Next checkpoint
Run a local text search on the notes to extract the defensive protection lines and discuss each mitigation. Keep the exercise offline; do not test credentials against Google or any other live service.


## Completed practical task — Termux environment and Android device baseline

### Command used
```bash
termux-info
```

### Observed details from screenshot
- Termux tools version: 1.45.0
- Android version: 16
- Kernel build string identifies an Android 15-based kernel build; this is the kernel build label shown by Termux and should not be treated as the Android OS version.
- Architecture: aarch64 / arm64-v8a
- Device manufacturer: vivo
- Device model: I2401

### Interpretation
The command successfully displayed the Termux environment and basic device information. This is an inventory/baseline step, not a security vulnerability test. The screenshot does not show the Android security patch date, installed-app inventory, permission grants, or account security state, so no conclusions about those can be made yet.

### Privacy note
Do not publish IMEI, serial number, phone number, account email, or other unique identifiers in screenshots. The displayed manufacturer/model and OS version are sufficient for this learning log.

### Status
COMPLETED — observed from the user's screenshot.

### Next checkpoint
Check the Android security update date in Settings > Security & privacy > System & updates (or Settings > About phone > Android version; labels vary by vivo/Funtouch OS). Report only the patch month/date, not device identifiers. Then review app permissions through Android Settings; do not install extra auditing apps yet.


## Device update screen observation — Android system update (user screenshot)

### Observed
- System update screen advertises OriginOS 7.
- Build/package label shown: `PD2408BF_EX_A_17.2.12.1.W30`
- Target OS shown: Android 17
- Displayed package size: 4.93 GB
- Download progress at screenshot time: 3.70%

### Interpretation and limitation
This screenshot shows an operating-system update download in progress. It does NOT show the Android security patch level/date, so the patch currency remains unverified. Do not infer that the device is patched or unpatched from this screen alone.

### Safe next step
Let the official system updater complete its download without interrupting it. Before choosing Install/Restart, confirm a recent backup, sufficient battery (preferably plugged in), stable Wi‑Fi, and enough free storage. Install only through the built-in Settings updater. After installation and restart, check Settings > About phone > Android version for the Android security update date and record that separately. Avoid sharing IMEI/serial number or account identifiers.


## Resume checkpoint — 2026-12-09

- The learner explicitly resumed the cybersecurity course on 2026-12-09 and asked to continue from the existing checkpoint rather than restart.
- This README remains the single source of truth for the learning plan, completed work, evidence, current status, and next actions.
- Teaching format: Bengali, one small practical task at a time; give copy-pasteable instructions, explain the purpose and expected result, then wait for the learner's screenshot or confirmation.
- After each practical task is completed and verified, append the date, exact task, command or setting used, observed result, explanation, status, and next checkpoint to this same file. Do not mark work complete without evidence.
- Main goal: learn defensive, ethical cybersecurity through hands-on checks on the learner's own Android device and owned test accounts; understand phishing/sponsorship scams, email authentication, APK risks, WhatsApp/Google account protection, and foundational ethical hacking.
- Safety boundary: use only owned devices/accounts, explicit permission, and safe training labs. No unauthorized access, credential/OTP/session theft, malware deployment, or bypassing security controls.
- Previous latest checkpoint in this file: the learner's Android system update download was observed, but the Android security patch date was not verified.
- Next task: on the Android phone, open Settings and find the Android security update / security patch level date. Menu names may vary by device. Report only the displayed patch date/month; do not share IMEI, serial number, phone number, or account identifiers. Do not install extra auditing apps or change security settings during this first baseline check.
- Status of this resume note: course restart and next task recorded; the Android patch check itself is NOT yet completed.


## Course direction correction — 2026-12-09

- The learner clarified that the active course they want to continue is the creator-targeted fake sponsorship email / phishing-awareness case study, not the separate Android device audit.
- Resume from the last verified sponsorship-email task: extracting the simulated `spf=pass`, `dkim=pass`, and `dmarc=pass` lines from the offline `email_header.txt` specimen.
- Do not ask the learner to repeat already completed setup or recreate the fictional company, 20-item catalogue, offer sheet, sample email, or fabricated header.
- Next lesson: explain SPF, DKIM, and DMARC individually, including what each verifies, what a pass does and does not prove, and how a creator should interpret them when reviewing a suspicious sponsorship email.
- Keep all practical artifacts offline and clearly fictional. No deceptive email delivery, impersonation of real businesses, credential collection, or live links.
- After that lesson, continue the sponsorship-email investigation in sequence: review the fabricated Authentication-Results and domain alignment, then safely examine the message's offer, sender/reply-to identity, reserved `.invalid` link, and attachment placeholder.
- The Android security audit is deferred; it is not the active next task unless the learner asks to return to it.


## Completed practical task — 2026-12-09: inspect Authentication-Results block

### Goal
Read the fabricated Authentication-Results section from the offline email-header specimen and identify the three simulated authentication outcomes.

### Command used
```bash
cd ~/cyberlab/email_lab
sed -n '12,18p' email_header.txt
```

### Observed result from screenshot
The Termux screenshot shows the command and this output:
```text
(FAKE TRAINING TRACE)

Authentication-Results: example.invalid;
 spf=pass;
 dkim=pass;
 dmarc=pass
```

### Explanation
- `sed -n '12,18p'` prints lines 12 through 18 of the local file without editing it.
- The specimen displays simulated SPF, DKIM, and DMARC outcomes as `pass`.
- SPF is a check of whether the sending infrastructure is authorized by the relevant domain's SPF policy.
- DKIM verifies a domain-associated cryptographic signature over selected message content/headers.
- DMARC evaluates alignment with the visible From domain and applies the domain's published policy/reporting framework.
- These values are explicitly part of a fabricated `.invalid` training specimen. They are not real authentication results and do not prove that a company, sender, product offer, or payment promise is trustworthy.

### Status
COMPLETED — the user's screenshot confirms the command ran and the Authentication-Results block was displayed.

### Next checkpoint
Continue the sponsorship-email case study by comparing the visible From domain, Reply-To domain, and Return-Path domain in the fabricated header. Explain domain alignment and why a mismatch deserves investigation but is not by itself proof of fraud. Keep the exercise offline and fictional.


## Completed practical task — 2026-12-09: compare From, Reply-To, and Return-Path domains

### Goal
Extract the three address-related fields from the fabricated email header and compare their domains.

### Command used
```bash
cd ~/cyberlab/email_lab
grep -nE '^(From|Reply-To|Return-Path):' email_header.txt
```

### Observed result from screenshot
```text
3:From: partnerships@bengalgadget.example.invalid
4:Reply-To: reply@contact.example.invalid
8:Return-Path: bounce@bengalgadget.example.invalid
```

### Finding
- From domain: `bengalgadget.example.invalid`
- Reply-To domain: `contact.example.invalid`
- Return-Path domain: `bengalgadget.example.invalid`
- In this fabricated specimen, From and Return-Path use the same domain, while Reply-To uses a different domain.
- A different Reply-To domain can be a reason to investigate where replies will go, but it is not proof of phishing by itself. Legitimate organizations may use separate mail platforms or service providers.
- These are reserved `.invalid` training addresses, not real senders or operational mailboxes.

### What was learned
- `grep -nE` extracts multiple named header fields and shows their line numbers.
- The part after `@` is the domain in each email address.
- Header identity fields have different purposes; comparing them helps identify unexpected routing, but does not authenticate the sender or prove an offer is genuine.

### Status
COMPLETED — the user's screenshot confirms the command and all three output lines.

### Next checkpoint
Safely inspect the fictional sample email body and identify the promises, requested creator actions, attachment reference, and reserved `.invalid` link. Distinguish persuasion/red flags from evidence of actual fraud; do not click or send anything.


## Completed practical task — 2026-12-09: read and review the sample sponsorship email

### Goal
Read the saved offline sponsorship-email specimen and identify the claims, promised items/payment, requested creator action, and any actual link or attachment content visible in the file.

### Command used
```bash
cd ~/cyberlab/email_lab
cat sample_sponsorship_email.txt
```

### Observed result from screenshot
The screenshot confirms the file was displayed and contains:
- Label: `TRAINING SIMULATION — NOT A REAL EMAIL`
- From: `partnerships@bengalgadget.example.invalid`
- To: `Creator Test Account`
- Subject: `Creator Product Review Collaboration`
- Greeting: `Hello Creator A`
- Fictional company description: Bengal Gadget House, a fictional mobile and creator equipment shop.
- Sample gift products: Wireless Microphone, Mobile Tripod, Ring Light.
- Sample honorarium: BDT 3,000.
- Requested action: review the products and mention the fictional shop name.
- Notice: cybersecurity training exercise; no real products or money are offered.
- Warning: do not reply or click any links.
- Closing: `END OF TRAINING SPECIMEN`.

### Evidence limits
- The displayed file contains no actual URL and no actual attachment filename or attachment data.
- The email mentions no real address, phone number, payment account, or delivery details.
- The `.invalid` sender domain is a reserved fictional training domain; this is not a real company mailbox.
- Do not assume that planned link/attachment placeholders from an earlier draft were present in the final saved file; the screenshot is the evidence for the current contents.

### What was learned
- Extract the sender, recipient, subject, offer, requested promotion, and warning notice from a message.
- Separate a promise of gifts/payment from proof that a real company or offer exists.
- An unexpected attachment or link would need separate safe inspection; there is none shown in this specimen.
- A clear training label and fictional domain distinguish this offline specimen from real outreach.

### Status
COMPLETED — the user's screenshot shows the command and complete file output.

### Next checkpoint
Use a local text-search command to locate the offer, requested action, link/attachment mentions, and training warnings in the sample. Confirm that the file has no actual URL or attachment entry. Then build a defensive red-flag checklist for evaluating a real unsolicited sponsorship email without replying, clicking, or downloading.


## 2026-12-09 — India creator sponsorship portal: safe form-submission demonstration

- Updated the local training page copy to an India-focused creator partnership scenario.
- Added a fictional Indian creator product package: Digitek DWM 101 wireless microphone (₹3,999), Digitek DTR 555 SS tripod (₹1,099), Digitek DRL 14C ring light (₹1,399), Digitek DSL 27W RGB stick light (₹4,499), Portronics Aqua 65 power bank (₹2,349), and Digitek LED-D6W RGB mini light (₹1,126).
- Displayed a sample creator honorarium of ₹15,000; displayed estimated product value ₹14,471 and total sample offer value ₹29,471.
- Tested the local page at 127.0.0.1:8001 and confirmed the updated India package and ₹15,000 honorarium were visible in the browser.
- Submitted only dummy values in the training form: account identifier `creator-test`, dummy password `DEMO-PASS-123`, and dummy OTP `123456`.
- Browser result showed “Simulation complete” and stated that only the demo-button submission event was recorded; the text entered in the fields was not read, transmitted, or saved.
- Scope: local defensive awareness exercise only. No real credentials, OTPs, recovery codes, accounts, or third-party devices were used.
- Note: the product names and prices are scenario content entered for the exercise, not independently verified live market quotes or a real sponsorship offer.
