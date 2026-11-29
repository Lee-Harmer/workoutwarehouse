# QA report — Workout Warehouse Digital Flagship 2027

**Date:** 29 November 2026
**Branch:** `flagship-2027` (nothing committed by QA)
**Scope:** all twelve routes (`/`, `/the-club`, `/training`, `/recovery`, `/membership`, `/team`, `/contact`, `/privacy`, `/journal`, `/journal/cold-plunge`, `/journal/nutrition`, `/journal/pilates`), plus `/api/enquiry`, `/robots.txt`, the sitemap, the Google verification file and the old-URL redirects.

Every figure in this report was measured during this pass. Where something was not tested, it says so.

## 1. Environment

| Item | Value |
|---|---|
| Machine | macOS 15.6.1 (Darwin 24.6.0), local only |
| Node | 24.6.0 |
| Astro | 7.4.13, `@astrojs/cloudflare` 14, `output: 'static'` + Worker routes |
| Server under test | `npx astro preview --port 4360` (the built Worker and static assets in workerd; it applies `public/_headers`, `public/_redirects` and reads `.dev.vars`) |
| Browser | Google Chrome 158.0.8127.37 (headless), driven by puppeteer-core 25 |
| Lighthouse | 12.8.2 (local install; default mobile throttling, simulated) |
| axe-core | 4.14.1, injected with puppeteer; tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22a`, `wcag22aa` |
| Wrangler | 4.169.1 (not used for this pass; see `docs/deploy.md` for the integration agent's Wrangler measurements) |

Lab numbers come from localhost: there is no real network latency, no CDN and, on `astro preview`, **no gzip or Brotli compression**. Cloudflare compresses HTML, CSS and JS in production, so real transfer sizes for those will be much smaller (measured below). Real-user (field) data will only exist after launch.

## 2. Build

| Check | Result |
|---|---|
| `npm run build` | Passes (final build after all fixes). No errors or warnings in the build log. |
| `npx astro check` | 74 files: 0 errors, 0 warnings, 0 hints. |

## 3. Routes, links and requests

Scripted crawl (puppeteer) of all twelve routes at 1440 px and 390 px. Each page was scrolled top to bottom so lazy images load.

| Check | Result |
|---|---|
| All twelve routes | 200 |
| `/robots.txt`, `/sitemap-index.xml`, `/sitemap-0.xml` | 200 |
| `/api/enquiry` (GET) | 405; POST without configuration: 503 `not_configured` |
| Unknown path | 404 (custom page) |
| Internal links | Every internal `href` points to one of the twelve routes. **0 broken.** |
| In-page and cross-page `#anchors` | Every anchor target exists on its destination page (including `/the-club#while-you-train`, `#facilities`, `/training#gym-floor`, `/membership#recovery`, `/contact#enquire` and the sixteen `/privacy` section anchors). **0 missing.** |
| Requests (documents, CSS, fonts, images, media) | All 200. **0 failed requests, 0 HTTP errors.** |
| Console | **0 errors, 0 warnings** on every page at both widths, under the production CSP from `_headers`. |
| `<h1>` | Exactly one per page. |
| Images above native size | None upscaled beyond their master. Several `sizes` attributes under-described the layout so the browser picked a smaller candidate than the rendered width (up to 32 % short at 1440 px); corrected (see Fixes). |

**External links** (one request each, not hammered):

| Link | Result |
|---|---|
| `https://maps.google.com/?q=29+Bell+Street+Howick+KwaZulu-Natal` | 302 → `maps.google.com/maps?q=…` (resolves) |
| Google Maps directions URL (built from the address) | 200 |
| `https://www.facebook.com/wwarehouse` | 200 |
| `https://www.instagram.com/the.workout.warehouse/` | 200 |
| `https://leechify.com` | 200 |
| `https://share.google/mesvVrDXHMTG3f7lh` | 302 → `google.com/share.google?q=…` (resolves) |
| Instagram reels `DbZwTJ8sO0q`, `DC9po7hN9CB`, `DTrxm50DJq3`; `inforegulator.org.za`; `cloudflare.com/privacypolicy/` | Listed, not requested |
| `tel:+27715043101`, `tel:+27820943350`, `mailto:hmtraining@outlook.com` | Present and correctly formed |

## 4. Redirects, verification and SEO

| Request | Result |
|---|---|
| `/index.html` | 301 → `/` |
| `/classes.html` | 301 → `/training` |
| `/membership.html` | 301 → `/membership` |
| `/levelup.html` | 301 → `/training#events` |
| `/blog.html` | 301 → `/journal` |
| `/blog-cold-plunge.html` · `/blog-nutrition.html` · `/blog-pilates.html` | 301 → `/journal/cold-plunge` · `/journal/nutrition` · `/journal/pilates` |
| `/contact.html` | 301 → `/contact` |
| `/events` | 301 → `/training#events` |
| `/contact/`, `/journal/pilates/` | 307 → no trailing slash |
| `/google40f3fc545949a2c8.html` | **200, 53 bytes, `cmp` reports it identical to the repo-root original** |
| `google-site-verification` meta `RuH-sbb2dq-klh28O4FSfZ5-FT_-DdPH-v5T-A6pqK0` | On `/` only (checked absent on other pages) |

- **robots.txt:** `User-agent: *`, `Allow: /`, `Disallow: /api/`, `Sitemap: https://www.workoutwarehouse.co.za/sitemap-index.xml` (placeholder domain, P-5).
- **Sitemap:** lists `/`, `/contact`, `/journal`, the three articles, `/membership`, `/recovery`, `/the-club`, `/training` (10 URLs). The two `noindex` pages (`/team`, `/privacy`) are **excluded**, as required.
- **Canonical + Open Graph:** every page has a canonical URL without a trailing slash, `og:url` matching it, `og:title`, `og:description`, `og:image` and `og:type` (`article` on the three articles). **Titles and meta descriptions are unique on all twelve pages.** The home description is 203 characters, longer than the 140–160 guideline, so search engines will truncate it; it was left as written.
- **JSON-LD:** parses as valid JSON on all pages that carry it. `HealthClub` on `/` and `/contact` uses confirmed facts only: name, URL, telephone `+27715043101`, email, the postal address, opening hours (Mon–Fri 05:00–19:00, Sat 06:00–11:00) and `sameAs` Instagram and Facebook. No geo, rating, review count or price range. The three articles carry `Article` JSON-LD with the original headline, description and publication date.

## 5. Viewport matrix and overflow

`node scripts/shots.mjs` for all twelve routes at 320, 375, 390, 430, 768, 1024, 1440 and 1920 px (96 captures), output in `SCRATCH/flagship/shots/final/` as `<route-slug>-<width>.png`.

**Horizontal overflow: false in all 96 captures** (first full run). Re-run after all fixes on the final build: **96 captures, 0 with horizontal overflow.**

Every page was looked at, at 390 and 1440 px, as contact sheets of the full captures. Defects found and fixed are listed in section 11. Two notes:

- At 390 px, `/the-club` (18,221 px) and `/training` (17,598 px) are taller than Chrome can capture in one image (about 16,384 px); the bottom of those two captures repeats the top of the page. This is a capture limit, not a page defect. The final owner screenshots are stitched from smaller captures to avoid it.
- No overlaps, clipped text, broken tables, orphaned headings or accidental voids were found at 390 or 1440 after the fixes. The /recovery sauna chapter was rebalanced after the duplicate photo was removed.

## 6. Keyboard pass (scripted with puppeteer, real key presses)

**34 of 34 checks passed** (final build). What was tested:

| Area | Keys and checks | Result |
|---|---|---|
| Skip link | First Tab stop on `/`, visible with a 2 px outline; Enter moves focus to `<main>` | Pass |
| Mobile menu (390 px) | Tab reaches "Menu" (4th stop, ember outline); Enter opens the `<dialog>`, `aria-expanded="true"`, focus on Close; 14 × Tab and 14 × Shift+Tab stay inside; Escape closes and returns focus to "Menu"; Space opens and Space on Close closes | Pass |
| Navigation coverage | Mobile menu: The Club, Training, Recovery, Membership, **Contact**, Enquire, phone. Footer: Home, The Club, Training, Recovery, Membership, **Team**, Events, **Journal**, **Contact**, Privacy, plus the new "What we offer" column. The desktop header deliberately shows only the four primary items and Enquire (brief §11). | Pass |
| "Enquire" target | `#enquire` on `/`, `/membership`, `/contact` (the pages with the form); `/contact#enquire` on the other nine | Pass (10 pages checked) |
| Gallery (`/`, 1440 px) | Track reachable by Tab with focus ring; ArrowRight 01→02, End →08, Home →01, ArrowLeft stays 01; "Next photograph" button operable with Enter | Pass |
| Map click-to-load (`/contact`, 390 px) | No third-party request before interaction; "Load map" reachable by Tab with focus ring; Enter inserts a titled iframe and focus moves into it (not lost to `<body>`) | Pass |
| Reel click-to-load (`/contact`) | "Play here" reachable by Tab with focus ring; Space inserts a titled iframe; focus moves into it | Pass |
| Hero pause (`/`, 1440 px) | Film plays and the pause control appears; reachable by Tab (8th stop) with focus ring; Space pauses (`aria-pressed="true"`, label "Play film"); Enter resumes | Pass |
| Enquiry form (`/contact`, 390 px) | Name field reachable (focus shown as a 2 px ember underline); Enter on an empty form shows three errors, sets `aria-invalid` and focuses the first invalid field; Arrow keys switch the reply method and the contact field changes to an email field; Space ticks the privacy box; the privacy-notice link is in the tab order; Enter on "Send enquiry" submits; the fallback (071 504 3101, hmtraining@outlook.com) is shown and focused; no success message | Pass |

Not tested: real screen readers (VoiceOver, NVDA, TalkBack), switch access, voice control, and real mobile devices.

## 7. Reduced motion, Save-Data and no JavaScript

| Test | Result |
|---|---|
| `prefers-reduced-motion: reduce` on `/`, `/recovery`, `/training` at 390 and 1440 | **No video requested** (normal motion at 1440 requested `/video/hero-film.webm` on `/` only, as designed). No text hidden (no element with text at opacity below 0.05 or `visibility: hidden`). Page text identical to normal motion except on `/` at 1440, where only the film's own controls and captions differ ("Pause film", "Film, placeholder footage" and its screen-reader note appear only while the film plays; reduced motion shows "Far-infrared sauna, Recovery Zone"). Screenshots compared side by side: same layout. |
| `/` at 390 px, normal motion | Hero film **never requested** (network log). |
| `/` at 1440 px with Save-Data (`Emulation.setDataSaverOverride`, `navigator.connection.saveData === true`) | Hero film **never requested**. |
| JavaScript disabled, all twelve routes at 390 and 1440 | All content present (page text the same length or longer than with JS; longer where `<noscript>` hints appear). No hidden text. Below 1024 px the header shows a "Menu" link to the footer navigation (`#footer-nav`, present on every page); at 1440 the header navigation is visible. The three forms (`/`, `/membership`, `/contact`) fall back to `mailto:hmtraining@outlook.com` and show "Without JavaScript this form opens your email app. You can also call 071 504 3101." |

## 8. Accessibility (axe-core, WCAG 2.2 AA tags)

All twelve routes at 390 and 1440 px (24 runs per round). Pages were scrolled first and scroll-driven reveals frozen in their end state, as a visitor sees them.

| Page | Before 390 | Before 1440 | After 390 | After 1440 |
|---|---|---|---|---|
| / | 2 | 2 | 0 | 0 |
| /the-club | 2 | 2 | 0 | 0 |
| /training | 2 | 2 | 0 | 0 |
| /recovery | 2 | 2 | 0 | 0 |
| /membership | 2 | 2 | 0 | 0 |
| /team | 2 | 2 | 0 | 0 |
| /contact | 2 | 2 | 0 | 0 |
| /privacy | 2 | 2 | 0 | 0 |
| /journal | 2 | 3 | 0 | 0 |
| /journal/cold-plunge | 2 | 2 | 0 | 0 |
| /journal/nutrition | 2 | 2 | 0 | 0 |
| /journal/pilates | 2 | 2 | 0 | 0 |
| **Total** | 24 | 25 | **0** | **0** |

Violations found and fixed:

1. **`label-content-name-mismatch`** (2 per page, every page): the header and footer logo links are named "The Workout Warehouse, home", but the visible wordmark was read as "WorkoutWarehouse" (two spans with no space). Fixed in `Logo.astro`.
2. **`color-contrast`** on `/journal` at 1440: the large "01" numeral was 1.51:1 on Limestone. It now uses the same oak accent as the "02" and "03" numerals.

Items axe could not decide ("needs review"), checked by hand:

- `color-contrast` (about 500 nodes across all runs): text over photographs, gradients and grain, where axe cannot compute the background. The screenshot review found no unreadable text.
- `th-has-data-cells` on the car-wash table (`/the-club`) and the bundle "arithmetic" table (`/membership`): group-heading rows ("Valets", "Extras", "Standard", "Student") span the table and have no data cells of their own. The tables have captions and `scope` attributes; acceptable.
- `aria-prohibited-attr` on `/membership` (an `aria-label` on a `<p>`): fixed by replacing it with visually hidden text. The final run (after every fix, final build) reports **0 violations on all 24 runs**; remaining needs-review items are only `color-contrast` (508 nodes, text over images) and `th-has-data-cells` (4).

A perfect automated score is not proof of compliance (brief §22). Not tested: screen readers, zoom to 400 % and text-spacing overrides on every page, and Windows High Contrast.

## 9. Performance (Lighthouse 12.8.2)

Run against the preview server on the **final build**, three mobile runs per page (default simulated throttling: slow 4G, 4× CPU) and one desktop run for `/`. All three runs of each page gave the same scores; the table shows medians. A first round before the last fixes gave the same scores (home 92, training 95, membership 97, recovery 96, desktop 100).

| Page (mobile) | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT | Total transfer | JS (separate files) | Fonts | LCP element | LCP image |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `/` | **92** | 100 | 100 | 100 | 3.25 s | 0 | 0 ms | 529 KB | 0 KB | 128 KB | hero sauna photograph | `recovery-sauna-empty` AVIF, 60 KB |
| `/training` | **95** | 100 | 100 | 100 | 2.86 s | 0 | 0 ms | 445 KB | 0 KB | 107 KB | opening-hours text in the title block | (text; first plate `floor-plate-racks` AVIF, 28 KB) |
| `/membership` | **97** | 100 | 100 | 100 | 2.57 s | 0 | 0 ms | 253 KB | 0 KB | 107 KB | opening paragraph | (text; first plate `floor-leg-extension` AVIF, 30 KB) |
| `/recovery` | **96** | 100 | 100 | 100 | 2.65 s | 0 | 0 ms | 414 KB | 0 KB | 128 KB | hero sauna plate | `recovery-sauna-empty` AVIF, 58 KB |
| `/` desktop (1 run) | **100** | 100 | 100 | 100 | 0.63 s | 0 | 0 ms | 660 KB (incl. 138 KB hero film) | 0 KB | 128 KB | hero sauna photograph | AVIF, 42 KB |

**Why localhost numbers understate the real site.** `astro preview` sends HTML and CSS uncompressed (the home page HTML is 92.6 KB on the wire here; Brotli makes it about 16 KB). Lighthouse's top remaining items are exactly that: "Enable text compression", "Render-blocking resources" (three stylesheets, 63 KB uncompressed, about 13 KB gzip) and "Reduce unused CSS". As a supplementary approximation (on the build before the last three small fixes: footer column, one `aria-label`, the video cache header), one mobile run per page against `dist/client` served with gzip (`serve@14`, port 4361) gave: `/` **97** (LCP 2.56 s), `/training` **99** (2.18 s), `/membership` **99** (1.95 s), `/recovery` **98** (2.41 s). This is still not a Cloudflare measurement: there is no real network latency, no CDN and no HTTP/3.

**Budgets (brief §21)**

| Budget | Measured | Result |
|---|---|---|
| First-load JS ≤ ~100 KB compressed | No external JS files. Inline scripts: `/` 8.1 KB raw (3.2 KB gzip, 2.8 KB Brotli); `/training` and `/recovery` 2.3 KB raw; `/membership` 5.7 KB raw | Pass |
| Hero image ≤ ~250 KB on mobile | 60 KB (AVIF) on `/`, 58 KB on `/recovery` | Pass |
| Initial fonts ≤ ~150 KB | 128 KB on `/` and `/recovery` (Archivo subset 59.8, Manrope 25.9, Instrument Serif italic 23.2, Instrument Serif roman 22.1); 107 KB on `/training` and `/membership` | Pass |
| LCP ≤ 2.5 s | Lab, uncompressed: 2.57–3.25 s (not met). Lab, gzip: 1.95–2.56 s (`/` 0.06 s over). | Not proven; needs field data after launch |
| CLS ≤ 0.1 | 0 on every run | Pass (lab) |
| TBT (INP proxy) | 0 ms on every run | Pass (lab) |
| Hero film | Never requested on mobile, under reduced motion or with Save-Data; 138 KB WebM on desktop | Pass |

**What was checked and changed:** the LCP image is discovered immediately (`fetchpriority="high"`, eager, explicit width and height, AVIF) and is not animated, so it is not hidden at first paint. Every image has explicit dimensions (CLS 0). There are no unused preloads: the three preloaded fonts are all used above the fold on the home page. `sizes` attributes that under-described the layout were corrected (section 12). The hero film now has a one-week cache (Lighthouse flagged its zero cache lifetime; one week is still below Lighthouse's own threshold, so the desktop audit still lists it). **Not changed:** the remaining home-page mobile LCP gap comes from render-blocking CSS and four web fonts competing with the hero image under simulated 4G. Inlining 63 KB of CSS into every page, or dropping a font preload, would change the design system's loading strategy and was left for the lead to decide; it should be re-measured on Cloudflare first.

## 10. Enquiry form, end to end

Tested in Chrome on `/`, `/membership` and `/contact` against the preview Worker.

| Case | Set-up | Result on all three pages |
|---|---|---|
| Unconfigured | No `.dev.vars` | `/api/enquiry` answered **503** `not_configured`; the fallback was shown (Call 071 504 3101, Email hmtraining@outlook.com, the email link prefilled with the visitor's name and message); **no success message**; no `enquiry_submit` event. |
| Configured | Temporary `.dev.vars`: `ENQUIRY_PROVIDER=webhook`, a local mock webhook on 127.0.0.1:4345, a bearer secret, Cloudflare's always-pass Turnstile test secret; built with the always-pass test site key | The Turnstile widget rendered and issued a token; the endpoint verified it with Siteverify and answered **200 `{ ok: true }`**; the form showed "Thank you, QA. Your enquiry has reached us and we'll reply by email."; one `enquiry_submit` event; the mock webhook received a plain-text email body with the bearer header and the sending page; **0 console errors**. |
| Provider failure | Same, mock webhook answering 500 | Endpoint answered **502** `provider_failed`; fallback shown; **no success message**; no `enquiry_submit` event. |

`.dev.vars` is git-ignored (`git check-ignore` confirmed) and was **deleted** after the test; the mock webhook was stopped; the site was rebuilt without the Turnstile key. Not re-run in this pass: the always-fail Turnstile secret, rate limiting and the Resend and Cloudflare Email providers (the integration agent's Wrangler results for these are in `docs/deploy.md`). No real email was sent.

## 11. Content audit

Scripted against the built HTML (`dist/client/**/index.html`, parsed in Chrome with JavaScript off, plus `grep`). Full results are in the *Verified on page* column of `docs/content-audit.md`.

- **147 fact checks: 147 verified, 0 missing.** This covers every price (Standard R550, Student R450, joining fee R200, day pass R100, Gold Day Pass R150, week pass R250, lost card R100, all nine bundle prices, the R250 recovery add-on), all sixteen timetable sessions (checked in the timetable table, including Boxing's end times), the six class descriptions, the five coming-soon items, hours, address, phone, email, the complete car-wash list (three wash rows in both vehicle classes, Bikes, Quantum, both valets with their "Includes" lines, Engine Wash, Undercarriage half and full, Buff/ Polish, both pickup zones, both notes, Vish 082 094 3350), FitChef, the coffee shop, merch, community, the three reviews (verbatim), the three reels, the social links, the "Built by" Leechify credit, ONE-80 and the Hybrid Race.
- **Articles:** the three bodies match `content/journal/*.md` **word for word** (538, 614 and 429 words), ignoring typographic quotes.
- **Banned phrases:** none in the built HTML, alt text or meta tags.
- **Stock images:** none of the `stock: true` photographs is used. The only stock media is the desktop hero film, disclosed in its caption.
- **Fixed:** the original footer links (Group Classes, Personal Training, Car Wash, Events & Challenges) were not rendered anywhere; they are now the footer's "What we offer" column.

## 12. Fixes made in this pass

| File | Change |
|---|---|
| `src/pages/recovery.astro` | Removed PL.02 (`recovery-sauna-corner`): it is the same photograph as the hero (FB_9822996 / Recovery Zone2.jpeg), and no other distinct recovery photo exists (P-46). Renumbered the plunge plates to PL.02 and PL.03, widened the remaining sauna plate (columns 2–8 at 1024 px and up, 1–6 at 768 px) and corrected its `sizes`. |
| `src/pages/the-club.astro`, `training.astro`, `recovery.astro`, `membership.astro`, `team.astro`, `journal/[slug].astro` | `footerCta={false}` where the last section already ends on an enquiry or membership CTA (articles: only where the CTA goes to `/contact`). The home page already had it off. |
| `src/data/navigation.ts` | Default "Enquire" target changed from `/membership#enquire` to `/contact#enquire`. |
| `src/components/Datum.astro` | Labels may wrap below 768 px instead of overflowing (tested with a 48-character label at 320, 375 and 390 px: no overflow). |
| `src/components/Logo.astro` | Space between the two wordmark spans (accessible name). |
| `src/pages/journal/index.astro` | Lead numeral uses `--accent-text` (contrast). |
| `src/pages/membership.astro` | `aria-label` on a `<p>` replaced with visually hidden text. |
| `src/components/Footer.astro` | New "What we offer" column rendering `offerNav`. |
| `src/components/home/{Reset,People,Work}.astro`, `src/components/club/{Fuel,Spaces,Merch,CarWash}.astro`, `src/pages/training.astro`, `src/pages/journal/[slug].astro`, `src/pages/journal/index.astro` | `sizes` corrected to the measured layout widths, so the browser no longer picks an image candidate smaller than the rendered width. |
| `public/_headers` | `/video/*` cached for one week (the film's file names are not hashed). |
| `docs/placeholders.md` | Builders' notes merged; P-6 and P-7 updated; new rows P-39 to P-50 and T-5, T-6. |
| `docs/content-audit.md` | *Verified on page* filled for every row; QA summary added. |
| `docs/deploy.md` | Preview instructions (daemon, port, status, logs, `.dev.vars`, build-time Turnstile key) and the screenshot height limit. |

## 13. Known gaps

- **Placeholder domain.** Canonicals, Open Graph, JSON-LD, robots.txt and the sitemap use `https://www.workoutwarehouse.co.za` until `SITE_URL` is set (P-5).
- **Stock hero film.** The desktop film is cut from stock footage and captioned as placeholder (P-1).
- **Photography softness.** Most real photos are 1080–1440 px exports. They are never upscaled at 1×, but they are soft on 2× and 3× screens, and several plates stop short of their column for that reason (P-3).
- **Only four distinct Recovery Zone photographs** (P-46).
- **Enquiry delivery is not live** until the owner chooses a provider and sets the Turnstile keys (P-6). Until then every enquiry shows the phone and email fallback.
- **Privacy notice is a draft** with visible TBC marks and `noindex` (P-7).
- **CSP allows `'unsafe-inline'`** for scripts and styles (T-5).
- **Analytics:** Cloudflare Web Analytics has no custom-event API, so calls, emails and enquiries cannot be counted without a tag manager or a first-party collector, and a POPIA consent decision (T-1).
- **No real-device or screen-reader testing** in this pass; all browser testing was headless Chrome 158 on macOS. Safari, Firefox and Samsung Internet were not tested.
- **Lab, not field, performance.** All numbers are localhost lab figures. The preview serves HTML and CSS uncompressed; the gzip figures are a separate approximation, not a Cloudflare measurement.
- **Home page meta description** is 203 characters (truncated in search results).
- Not verified: the Turnstile always-fail path, rate limiting, Resend and Cloudflare Email delivery, the real Turnstile widget on the production hostname, and real Google Search Console verification.
- **Owner decisions** still open are listed in `docs/placeholders.md` (consent for identifiable people, prices for 2027, the R4,400 bundle, ONE-80 date, Hybrid Race as past event, car-wash board, WhatsApp number, map pin, payment methods, the article disclaimer, the /recovery safety note, the "steam room" review wording, and others).

## 14. Screenshots for the owner

Final build, full page, stitched where taller than 15,000 px:

- Desktop (1440 px): `SCRATCH/flagship/shots/final/desktop/<slug>.png`
- Mobile (390 px): `SCRATCH/flagship/shots/final/mobile/<slug>.png`

Slugs: home, the-club, training, recovery, membership, team, contact, privacy, journal, journal-cold-plunge, journal-nutrition, journal-pilates. `SCRATCH` = `/private/tmp/claude-501/-Users-richardbromilow-Desktop-dev-workoutwarehouse/4208c43e-b0cd-4c25-8a8e-dec403968e9e/scratchpad`. The full viewport matrix (eight widths) is in `SCRATCH/flagship/shots/final/`.
