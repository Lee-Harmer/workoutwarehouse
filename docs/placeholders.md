# Placeholders and owner questions

Everything on the flagship site that is **not yet confirmed by the owner**. Nothing here may be presented as fact on a page. In code, each item carries `placeholder: true` and a `note` in `src/data/*`. Page builders: when you add a placeholder, add a row here.

Inconsistency numbers (I-n) refer to the content dossier compiled from the original site.

Status: **Open** means we are waiting for the owner. **Decided** means the creative director chose an interim treatment, which the owner should still confirm. **Built** means the feature exists and only needs the owner's configuration or approval.

Last merged: 29 November 2026 (QA), from the four page builders' notes (club, training, membership, contact) and the QA pass. The QA report is in `docs/qa-report.md`.

## Launch blockers

| # | Item | Status | Current treatment | Needed from owner | Where in code |
|---|---|---|---|---|---|
| P-1 | **Hero film** | Open | An 8-second, tight and dark loop (brick, shoulder, hand; no face) cut from stock footage (repo `Hero.mp4`). It plays on desktop only (1024px and wider), over the real sauna photograph, and the caption switches to "PL. 00 — Film, placeholder footage" while it plays. Mobile, reduced-motion and Save-Data visitors never download it (verified in QA). | Real facility footage per plan §5 (4K, 8–15 s, landscape and vertical). Re-run `npm run film` against it. | `public/video/`, `src/assets/film/`, `scripts/cut-hero-film.sh`, `heroFilm` in `src/data/photos.ts` |
| P-2 | **Stock photographs** (Gym1–7, Coffeestock, Coffeestock2) | Decided | Graded and registered with `stock: true` and `placeholder: true`. **None is used on any page** (QA grep of the built HTML found no stock image). | Retire them, or confirm their licence if they will ever be used. They must never depict the facility (I-14). | `src/data/photos.ts` (`stock*`) |
| P-3 | **Photography quality** | Open | The real photos are 1080–1440 px Facebook exports and phone shots. Plates never render them above native size at 1×, but they are soft on 2× (retina) screens. | A professional shoot (plan §4). | `src/data/photos.ts` |
| P-4 | **Consent for identifiable people** | Open | Real member and staff photos are used as plates, and their `credit` field notes the people. Pages with identifiable people: home, /the-club (PL.02–05, 13, 14, gallery 20–27), /training, /recovery (two members in the sauna, a member in the plunge), /membership (PL.04, two coaches under the mural, not named), /journal and the cold-plunge article. | Written consent from every identifiable person, or replacement photos. | `src/data/photos.ts` (`credit`) |
| P-5 | **Site URL / domain** | Decided | `https://www.theworkoutwarehouse.co.za` (Cloudflare zone, www canonical, apex redirects to www). Canonicals, Open Graph URLs, JSON-LD, robots.txt and the sitemap use it. | — | `src/config/site-url.mjs`, `wrangler.jsonc` routes |
| P-6 | **Enquiry endpoint** | Built | `/api/enquiry` is a working Worker endpoint (Resend, webhook or Cloudflare Email Sending, with Turnstile, origin check, honeypot, validation and an optional rate limit). Until it is configured it answers 503 and the form shows the phone and email fallback. Success is shown only when the endpoint answers `{ ok: true }` (verified end to end in QA). | Choose the delivery provider; the recipient inbox (default `hmtraining@outlook.com`); a verified sending domain; Turnstile site and secret keys for the production hostname. See `docs/deploy.md`. | `src/pages/api/enquiry.ts`, `src/config/enquiry.ts`, `src/components/EnquiryForm.astro` |
| P-7 | **Privacy notice (POPIA)** | Built (draft) | `/privacy` is a plain-language POPIA-aware **draft**, marked "Draft — pending owner approval", with every open decision shown as a visible TBC mark. It is `noindex` and excluded from the sitemap. | Registered business name and registration number; the Information Officer's name and contact details; whether the notice covers member records; marketing opt-in; the email provider's name; cross-border safeguards; whether action counting is switched on; the retention period; provider log retention; who has inbox access; response time; the photography and consent policy (including children at events). Approve the notice, then remove `/privacy` from `NOINDEX_PATHS`. | `src/pages/privacy.astro`, `src/config/indexing.mjs` |
| P-8 | **Prices for 2027** | Open | All prices are as published on the original site. /membership says "These are the rates we publish today. We will confirm them with you when you join." | Confirm every price, or send the new ones. | `src/data/membership.ts` (`pricesValidity`) |

## Business details

| # | Item | Status | Current treatment | Needed from owner |
|---|---|---|---|---|
| P-9 | WhatsApp number | Open | `whatsapp.url = null`. The WhatsApp option in the form and the WhatsApp fallback link render only when a number is set. **Deviation:** the brief asked for a "WhatsApp placeholder link". A link that goes nowhere would mislead visitors, so none is rendered. | A WhatsApp Business number (E.164). |
| P-10 | Map pin / geo coordinates | Open | No coordinates are stored or published (the old embed's coordinates were hand-made, I-16). /contact has a click-to-load Google map built from the **address text** only, plus "Get directions" and "Open in Google Maps" links. JSON-LD has no `geo`. | A pin dropped on Google Maps, or a Place ID. |
| P-11 | Public-holiday and festive-season hours | Open | /contact says "Public holidays: hours to be confirmed. Please call ahead." | The hours. |
| P-12 | Logo vector master | Open | The header and footer use a clean inline SVG interpretation of the barbell-W mark, and the wordmark is set in Archivo. `Logo.png` is raster with the plates cropped (I-27). | SVG, AI or PDF masters and any brand rules. |
| P-13 | Brand story | Open | /the-club has a quiet "From the owner" aside that says the story will be told in the owner's own words. Nothing is invented. | Founder, year opened, the building's story, and 5–10 sentences in the owner's own words (`clubStory.ownerStory` in `src/data/amenities.ts`). |
| P-14 | Brand name | Decided | "The Workout Warehouse" is used in running text, with the WORKOUT WAREHOUSE wordmark (I-18). | Confirm. |
| P-15 | Copyright year | Decided | Rendered at build time (I-26). | — |

## Membership

| # | Item | Status | Current treatment | Needed |
|---|---|---|---|---|
| P-16 | Gold Day Pass (R150) | Open | Shown by name and price, with "Inclusions to be confirmed: ask us" (I-19). | What it includes. |
| P-17 | Pensioner monthly rate | Open | None is shown. Pensioners appear only in the bundles table, and the page says so (I-20). | A monthly rate, if one exists, and the eligibility rules. |
| P-18 | Joining fee scope | Open | Shown as "Joining Fee R200 once-off"; the "Ask us" list asks whether it also applies to students, bundles and passes (I-21). | The scope. |
| P-19 | Contract terms | Open | Not stated. Listed under "Ask us" on /membership. | Month-to-month or fixed term, debit order, notice period, freezes. |
| P-20 | Recovery add-on for non-members, or a single-session price | Open | Not stated. Listed under "Ask us". | Confirm. |
| P-21 | Plan naming | Decided | "Standard" is used (the flyer says "NORMAL", I-3). | Confirm. |
| P-39 | **Payment methods** | Open | New placeholder `paymentMethods` in `src/data/membership.ts`. /membership lists "Paying: how membership is paid (card, EFT or debit order) and whether bundles are paid upfront" under "Ask us". No method is claimed. | How members pay, and whether bundles are paid upfront. |
| P-40 | **Student/Pensioner 1-year bundle (R4,400)** | Open | Shown exactly as published. Per month it works out at R366.67, which is **more** than the 6-month bundle (R2,000 = R333.33 a month), so "the more you commit, the more you save" holds in total rands but not per month for students and pensioners. (Standard is consistent: R450 → R433.33 → R425.) Per-month equivalents are deliberately **not** shown. It may be a typo for R4,000 on the flyer and the old site. | Confirm R4,400, or give the correct price. |
| P-41 | Bundle "arithmetic" table | Decided | /membership#bundles compares each bundle with paying the monthly rate for the same number of months (for example Standard 12 months: R6,600 against R5,100, R1,500 less). The figures are calculated from the published prices; the original site stated no savings figures. Pensioners have no monthly rate, so there is no comparison. The joining fee is left out (scope unknown). | Approve showing the calculation, or remove it. |
| P-42 | Signing up | Decided | /membership says "In person at the Warehouse, during opening hours. No online sign-up." This is derived from the original "Pop in or give us a call … just show up" (I-11). | Confirm. |

## Training, classes, events

| # | Item | Status | Current treatment | Needed |
|---|---|---|---|---|
| P-22 | ONE-80 Howick | Open | Not on the homepage. /training#events shows it as published ("Start date 17 August", no year, with "As last published. Confirm the next intake with the club."), entry fee R1,900, the original body text attributed as "From the original announcement", and a call button. It is never labelled active or upcoming (`status: 'unconfirmed'`, I-5). | Is it finished or recurring? Next intake date, inclusions, eligibility. |
| P-23 | **Hybrid Race shown as a past event** | Decided | /training#events lists it under "Past events" (Saturday 15 August · 8AM, Howick High School, R100, 10 stations with 400 m runs, prizes, Matric Dance fundraising, co-hosted with the Grade 11 Committee). The school's email address from the Instagram caption is **not** shown (third-party contact, past event). | Keep it as a past event, or remove it (I-6)? |
| P-24 | Coming-soon list | Open | Kept exactly as given, including "Recovery Zones" (already live) and "Rebounding" (the Facebook page calls it current) (I-4). | Today's list. |
| P-25 | Class durations, capacities, booking | Open | Only Boxing has published end times (I-23). | Durations, and whether booking is needed. |
| P-26 | Personal training | Open | "Available on request" only. /training#personal-training says "Trainers & rates — Details to follow. Ask us for now." (I-7). | Trainers, rates, how to book. |
| P-27 | Team | Open | /team shows three empty role slots (Coach, Coach, Class instructor) with "Profile coming soon." The page is `noindex` and excluded from the sitemap. **No invented people.** | Name, role, verifiable qualifications, bio, portrait and consent for each person. Remove `noindex` from /team (and `/team` from `NOINDEX_PATHS`) once profiles exist. |
| P-43 | Derived counts | Decided | The /training title block says "16 sessions a week, 6 formats". This is counted from the timetable data and updates automatically. | — |
| P-44 | **Flyers not displayed** | Decided | Classes.png, Challenge1.png (stock or AI models), Event1.png (a third-party school crest) and Fees.png (a man whose consent is unknown) are **not** shown as images. Every fact on them is on the pages as HTML. Only the MonthlyBundle flyer appears (/membership PL.02), because it shows no people. | Confirm, or supply flyers that use only consented, owned imagery. |

## Recovery, amenities, car wash

| # | Item | Status | Current treatment | Needed |
|---|---|---|---|---|
| P-28 | Recovery health and safety wording | Open | New copy is descriptive only and makes no medical claims. The original claims ("Reduce inflammation…") appear only on /recovery, quoted and attributed to the original site. /recovery says "Session guidance and house rules for the Recovery Zone will be published here." Temperatures, capacity, session length, booking and non-member access are not stated. | Approved wording, session rules, sauna and plunge specifications. |
| P-45 | **Safety note on /recovery** | Open | New "At your own pace" note: heat and cold affect people differently; go gently, stop whenever you want to and drink water; if you have a health condition, are pregnant or are unsure, check with the team and your doctor first. | Approve or edit the wording (with P-28). |
| P-46 | **Recovery photography** | Open | Only four distinct Recovery Zone photographs exist. `recovery-sauna-corner` (Recovery Zone2.jpeg) is the **same shot** as the hero sauna (Drive FB_9822996), so QA removed it from /recovery, where it appeared twice. It still appears once each on /the-club and /membership. | More Recovery Zone photographs (details, the plunge in use with consent, the room at different times). |
| P-29 | Car wash price list (board discrepancy) | Decided | The published price **graphic** is rendered in full on /the-club#car-wash. The physical board at the gate differs (Wash & Dry R70/R80; no Interior Only, Bikes, Quantum or extras, I-1, I-2) and is deliberately **not** shown, so the page never carries two conflicting price lists. | Which list is current? |
| P-30 | Car wash "insured" claim | Open | Kept verbatim as original copy ("Fully insured for peace of mind"). The graphic, however, requires a signed indemnity (I-22). | Confirm the wording. |
| P-31 | Car wash notes | Open | "occur" (sic) and "Ambers/ Surrounds" are kept exactly as printed. | Spelling corrections? |
| P-32 | Car wash booking | Open | The original copy says both "No waiting around" and "Book in advance" (I-17); both appear. | Walk-in, or booking? |
| P-33 | Coffee shop | Open | The primary original copy is used; the longer variant (I-9) is not rendered. The café name, hours and menu are not shown. The roaster's brand is visible in PL.08 but not named. | Choose the copy, and supply the café name, hours and menu. |
| P-34 | FitChef naming and partnership | Open | "FitChef" is used, as on the old site (I-28). PL.13 (FitChef launch) shows a staff badge name and is captioned without names. | Confirm the name and permission to use it. |
| P-35 | Merch | Open | Copy kept. No items or prices are listed. | The range and prices. |
| P-36 | Supplier brands visible in photos (Cold As Duck, Terbodore, Cybex, USN …) | Open | Not named in any copy. | Permission before naming. |

## Reviews and Instagram

| # | Item | Status | Current treatment | Needed |
|---|---|---|---|---|
| P-37 | The three Google reviews | Open | Shown verbatim on the home page with attribution as given. Stale relative dates removed. No stars or aggregate rating. | Permission to keep quoting them, or newer approved testimonials. |
| P-37a | **"Steam room" wording in review 2 (Busy Butterfly)** | Open | Quoted verbatim ("…a cold plunge and a steam room & a café."). The facility has a far-infrared sauna, not a steam room (I-10). | Owner sign-off to keep the verbatim wording, or drop the review. |
| P-38 | Reel DbZwTJ8sO0q | Decided | Promotes the past Hybrid Race (I-6). On /contact it is labelled "Hybrid Race · past event". | Keep it, or replace it? |
| P-47 | **Reel covers not used** | Decided | The three reels appear as type plates with a short verbatim excerpt from each caption or on-screen text. Their cover images are not used: they are low-resolution, carry burned-in text and show identifiable people. | Supply approved cover images if wanted. |

## Journal

| # | Item | Status | Current treatment | Needed |
|---|---|---|---|---|
| P-48 | **Article disclaimer wording** | Open | New copy under each article (`articleDisclaimer` in `src/data/journal.ts`, `placeholder: true`): "General information only, not medical advice. If you have an injury or a health condition, speak to a doctor or another qualified health professional before you change how you train, recover or eat." | Approve the wording. |
| P-49 | Typographic quotes in articles | Decided | The article words are identical to the originals (QA compared all three word by word). Astro's Markdown renderer turns straight quotes and apostrophes into typographic ones (' → ’). | Accept, or set `markdown: { smartypants: false }` in `astro.config.mjs` to keep straight quotes. |
| P-50 | Article hero photos | Decided | The original articles used stock images. They now use real photos: the cold-plunge article shows a member in the plunge (consent, P-4; the "Cold As Duck" brand is visible but not named), nutrition shows the FitChef display (P-34), Pilates shows a Pilates class. | Confirm. |

## Technical items (no owner input unless stated)

| # | Item | Status | Notes |
|---|---|---|---|
| T-1 | `PUBLIC_CF_ANALYTICS_TOKEN` and conversion reporting | Open (owner) | Empty means no analytics beacon. Cloudflare Web Analytics counts page views only; it has **no custom-event API**, so calls, emails and enquiries cannot be reported through it. The site fires `ww:track` events that a tag manager or a small first-party collector (`PUBLIC_TRACK_ENDPOINT`) could record. The owner must choose, and make a POPIA consent decision for any third-party analytics. |
| T-2 | `PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` | Open (owner) | Empty means no widget. The secret stays server-side. See P-6. |
| T-3 | `robots.txt` and redirects from the old `*.html` URLs | Done | `public/_redirects` (301s) and `src/pages/robots.txt.ts`. Verified in QA. |
| T-4 | Font fallback metrics | Open | `size-adjust` and the ascent/descent overrides in `src/components/Fonts.astro` are estimates. Lab CLS measured in QA is in `docs/qa-report.md`. |
| T-5 | CSP `'unsafe-inline'` | Open | `script-src` and `style-src` allow `'unsafe-inline'` because Astro inlines the small page scripts and Plate uses inline style attributes. See `docs/deploy.md`. |
| T-6 | "Enquire" target | Decided | The header and footer "Enquire" go to `#enquire` on pages that carry the form (home, /membership, /contact) and to `/contact#enquire` everywhere else (changed in QA from `/membership#enquire`). |
