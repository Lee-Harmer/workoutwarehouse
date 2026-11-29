# Design system: "The Drawing Set"

Binding rules for everyone who builds pages on top of the foundation. The art direction is in `docs/design-direction.md` and the client spec in `docs/flagship-2027-brief.md`. **The foundation is locked.** Do not edit tokens, the global CSS or the shared components without the lead's sign-off. Put page-specific styles in the page's own `<style>` block.

The homepage (`src/pages/index.astro` with `src/components/home/*`) is the reference implementation. Read it before you build anything.

---

## 1. File map

```
src/
  config/site.ts           all env/config reads (site URL, analytics token, Turnstile key, enquiry switch)
  config/site-url.mjs      SITE_URL (PLACEHOLDER domain), shared with astro.config.mjs
  data/*.ts                every business fact, typed. One fact lives in exactly one place
  content/journal/*.md     the 3 original articles, bodies verbatim (schema in src/content.config.ts)
  lib/format.ts            formatRand(1350) -> "R1,350", pad2(3) -> "03"
  lib/jsonld.ts            HealthClub JSON-LD from confirmed data only
  styles/                  tokens.css, base.css, type.css, layout.css, buttons.css, motion.css (global.css imports all)
  components/              BaseLayout parts and the shared components (below)
  components/home/         homepage sections A–H (reference compositions; do not import them on other pages)
  layouts/BaseLayout.astro
  pages/index.astro        home
  pages/api/enquiry.ts     stub (501), the only server-rendered route besides the verification file
  assets/photos/           graded masters (generated, never edit by hand)
  assets/originals/drive/  owner's Drive originals (input to the grade script)
  assets/flyers/, brand/, film/
public/                    favicon, verification file, video/hero-film.{mp4,webm}
scripts/                   grade-photos.mjs, cut-hero-film.sh, shots.mjs
```

## 2. Page skeleton

```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
import Datum from '../components/Datum.astro';
import Plate from '../components/Plate.astro';
import { photos } from '../data/photos';
---
<BaseLayout
  title="Training — The Workout Warehouse"
  description="Unique, factual, 140–160 characters."
  headerOverlay            {/* only if the page opens on a dark full-height hero */}
  enquireTarget="#enquire" {/* only if this page carries <EnquiryForm> inside #enquire */}
  sheets={6}               {/* number of chapters on this page, for Datum and the footer sign-off */}
>
  <section class="section ground--black" aria-labelledby="x-title">
    <div class="wrap">
      <Datum n={1} label="The floor" total={6} />
      <div class="grid">…</div>
    </div>
  </section>
</BaseLayout>
```

- Exactly one `<h1>` per page. Each section is a `<section aria-labelledby>` with an `<h2>`.
- `BaseLayout` props: `title`, `description`, `path?`, `ogImage?` (imported asset), `ogImageAlt?`, `ogType?`, `jsonLd?`, `noindex?`, `googleVerification?` (**home only**), `headerOverlay?`, `enquireTarget?`, `sheets?`, `footerCta?` (default `true`; set `false` when the page's last section already ends on a CTA, so two identical CTAs don't sit back to back). Slot `head` for extra head tags.
- Title convention: `Page — The Workout Warehouse`.

## 3. Tokens (src/styles/tokens.css)

- **Palette:** the §06 tokens verbatim, plus the umber "reset" ground (`--color-umber-deep #1F1814`, `--color-umber #2A1E16`) and contrast-checked derivatives: `--color-oak-ink #7A5530` (oak text on Limestone) and `--color-stone-ink #4A4F53` (muted text on Limestone).
- **Ground-aware aliases.** Components use these, never raw palette colours for text: `--bg --fg --fg-muted --rule --rule-strong --accent-text --focus`. They are set by the ground class on the section.
- **Grounds:** `.ground--black` (default), `.ground--gunmetal` (gallery or separation), `.ground--limestone` (editorial pauses: philosophy, people, journal reading), `.ground--umber` (**Reset and /recovery only**). Aim for 65–75 % dark surfaces.
- **Ember is light, never fill:** lamp dots, datum squares, timetable marks, errors. **Moss** only in wellness contexts.
- **Type tokens:** `--type-hero --type-display --type-h2 --type-h3 --type-body --type-lede --type-label`, as in brief §07.
- **Spacing:** 8px scale, `--space-1` (8) … `--space-20` (160). `--section-space`, `--page-gutter`, `--col-gap`, `--max: 1600px`.
- **Motion:** `--motion-fast 180ms`, `--motion-normal 320ms`, `--motion-reveal 650ms`, `--motion-cinematic 900ms`, `--ease-premium`.
- `--radius: 2px`, `--tap: 2.75rem` (44px minimum target), `--header-h`.

## 4. Type (src/styles/type.css)

| Class | Use |
|---|---|
| `.t-hero` | the page H1 on a hero (Archivo 800, wdth 72) |
| `.t-display` | section headlines, uppercase, wdth 76 |
| `.t-h2`, `.t-h3` | smaller headings (`.t-h3` for feature titles) |
| `.t-label` (`--oak`, `--muted`) | wide architectural labels: 12px, wdth 118, 0.16em |
| `.t-serif` + `--lg/--md/--sm` | **the one emotional italic line per section, at most, and not in every section** |
| `.t-serif-display` | roman Instrument Serif at display size, **Reset and /recovery only** |
| `.t-numeral` | italic serif feature numerals i. ii. iii. |
| `.t-lede`, `.t-body`, `.t-small`, `.t-muted`, `.t-num` | body text (Manrope), tabular numerals |
| `.t-price` + `--xl/--lg/--md/--sm`, `--oak/--ember`, `.t-price-unit` | **The one price style site-wide** (Archivo 760, wdth 72, tabular). `--xl` is a headline figure (R550 on home), `--lg` a feature price (R250 in the Reset), `--md` table and list prices, `--sm` inline prices. `.t-price-unit` is the "per month" companion text. Never restyle prices ad hoc. |
| `.caption`, `.caption__no` | plate captions |

Archivo's width is set with `font-stretch` (the `wdth` axis), **never transforms**. Display headlines use sentence-case source text with CSS `text-transform: uppercase`.

## 5. Layout (src/styles/layout.css)

- `.wrap`: centred content, max 1600px, fluid gutter.
- `.grid`: 4 columns below 768, 8 at 768–1023, 12 from 1024 (`--cols`). Children default to the full row, so place them with `grid-column` in your page styles at each breakpoint.
- `.section` (`--tight`, `--slow`) for vertical rhythm.
- `.bleed-left`, `.bleed-right`, `.bleed-both` extend a block from inside `.wrap` to the viewport edge.
- Helpers: `.hide-mobile`, `.only-mobile`, `.only-desktop`, `.sr-only`, `.grain` (static film grain, dark grounds only).
- **Mobile is designed separately.** Check 320, 375, 390 and 430. Tap targets must be at least 44px, with no horizontal overflow (`node scripts/shots.mjs` reports it).

## 6. Components

### Datum: opens every chapter
`<Datum n={3} label="The work" total={9} tone="default|ember|light" variant="full|plain" />`
- `variant="full"` (default) renders an ember square, the two-digit number, a wide label, a 12-tick steel rule (4 ticks on mobile) and "Sheet 03 / 09".
- `variant="plain"` renders the number, the label and a plain 1px rule only: no ticks and no sheet counter. Use it for secondary chapters. **The full datum is for at most three key chapters per page** (on the homepage: philosophy, reset and membership), so it stays special.
- It is hidden from assistive tech, so label the section with its `<h2>`. Use `tone="ember"` on umber and `tone="light"` over photographs.
- **Vary the openings.** Do not open every section with datum, then an uppercase two-liner, then a muted paragraph. The homepage opens chapters on a split statement, a compact one-line header straight into a gallery, a centred serif title, a large serif quote, a price figure and a photograph.

### Plate: every photograph
```astro
<Plate photo={photos.saunaEmpty} mobile={photos.saunaMembers}
       ratio="4/5" mobileRatio="1/1" focal="60% 50%" mobileFocal="…"
       sizes="(min-width: 1024px) 40vw, 100vw"
       n={15} caption="Far-infrared sauna" captionHidden={false}
       frame lamp priority={false} reveal zoom capNative alt="…" decorative={false} />
```
- It outputs AVIF + WebP `srcset`s at widths that never exceed the master. `<source media>` handles mobile art direction. Explicit width and height. Lazy by default; `priority` gives eager loading and `fetchpriority=high` (one per page, the LCP image).
- `capNative` (default on) sets the plate's max-width so that the crop is never shown above its native pixels at 1×. Turn it off only for large atmospheric images, where slight softness at 2× is acceptable.
- **Always pass a real `sizes`** that describes the layout.
- Caption format: `PL. NN — Plain description`. Number plates continuously down the page; the hero is PL. 00. Disclose placeholders in the caption ("Film, placeholder footage").
- `frame` draws the beam-end brackets and `lamp` adds the single amber light. **Use 3–4 framed plates per page at most, and one lamp per page.** Never frame a plate that bleeds off the viewport, because its brackets get cut off. `zoom` clips only the `<picture>`, so brackets survive.
- Bleeding plates: wrap them in `.bleed-left`, `.bleed-right` or `.bleed-both`. Their captions are padded back to the page gutter automatically.
- **Use each photograph once per page.**
- **Formats:** mix them on every page: tall 4:5, 3:2 landscape, 1:1 detail, 16:9 wide, and one full-bleed moment. Avoid repeating the same box.
- Overlapping insets must not cover another plate's caption. The homepage uses short captions and drops the overlap below 768px.

### Gallery
`<Gallery id="unique" label="Accessible name" items={[{ photo, caption, format: 'portrait'|'landscape'|'square'|'wide', focal? }]} startAt={6} />`
A scroll-snap track that bleeds to both viewport edges. With JS it adds prev and next buttons, an "01 / 09" counter (`aria-live`), ←/→/Home/End on the focused track, and a progress rule. Without JS it is a native horizontal scroller. It never autoplays.

### Buttons and links
- `<Button href variant="primary|secondary|ink|text" size="sm|md|lg" block arrow track="call|email|whatsapp|directions|enquiry" external disabled loading>`. Without `href` it renders `<button>`. Equivalent classes: `.btn .btn--primary|--secondary|--ink .btn--sm|--lg .btn--block`, `.link-arrow`, `.link`, and `<span class="arrow">`.
- States: hover, focus-visible (ember outline; forged black on limestone), active, `[disabled]` or `aria-disabled`, `[data-loading]`.
- **CTA wording:** "Enquire" and "Discover Membership" (at most twice per page). "Explore the Club" is for the hero only. Use "Arrange a visit" only where the copy says to call or pop in. No pills.

### EnquiryForm
`<EnquiryForm labelledby="enquire-title" idPrefix="membership" topic="ONE-80 Howick" />`. Wrap it in an element with `id="enquire"` and pass `enquireTarget="#enquire"` to `BaseLayout`.
- Fields: name, preferred method (phone/email, plus WhatsApp once configured), contact (its type switches), optional message, a required privacy acknowledgement linking `/privacy`, and a honeypot. Turnstile renders only if `PUBLIC_TURNSTILE_SITE_KEY` is set.
- It posts JSON to `/api/enquiry`. **Success shows only on 2xx with `{ ok: true }`**. Anything else shows a fallback with phone and email; the email link is prefilled with the visitor's message. Without JS the form submits as a `mailto:`.
- Contract for the integration agent: see the header comment in `src/pages/api/enquiry.ts`.

### Header, Footer, Seo, Analytics, Fonts, Logo
They are wired by `BaseLayout`, so do not render them yourself. The header marks the active nav item with `aria-current="page"` (prefix match). The mobile menu is a native modal `<dialog>` with a Tab wrap, Esc to close, an inert background and focus returned to the trigger.

## 7. Data (src/data/*.ts)

| File | Exports |
|---|---|
| `business.ts` | `business` (name, taglines, blurb, address; `geo: null`), `addressOneLine`, `addressShort`, `addressFull`, `directionsUrl`, `mapsSearchUrl` |
| `hours.ts` | `openingHours`, `hoursSummary`, `publicHolidayHours` (placeholder), `cafeHours` (placeholder) |
| `contact.ts` | `phone` {display, e164}, `phoneInternational`, `email`, `whatsapp` (null, placeholder), `carWashContact`, `telHref()`, `mailHref()` |
| `socials.ts` | `socials`, `social(id)`, `credit` (Leechify) |
| `membership.ts` | `monthlyPlans`, `monthlyIncludes`, `joiningFee`, `passes`, `bundleTerms`, `bundles`, `bundleCopy`, `recoveryAddOn`, `joinCopy`, placeholders (`pensionerMonthly`, `contractTerms`, `pricesValidity`) |
| `classes.ts` | `classTypes`, `timetable` (24h), `timetableDays`, `timetableNote`, `classesIncluded`, `comingSoon`, `classById()`, `sessionsFor()` |
| `training.ts` | `trainingAreas` (gym floor, studios, outdoor, personal training "on request"), `groupClassesBlurb`, `offerIntro`, `observedFeatures`, `trainingArea()` |
| `recovery.ts` | `recoveryFacilities` (claim-free `description` + original copy), `recoveryOriginal`, `recoveryRules` |
| `amenities.ts` | `coffeeShop`, `fitChef`, `fuelCopy`, `merch`, `community`, `offerHeading` |
| `carwash.ts` | `vehicleClasses`, `washServices`, `singlePrice`, `valets`, `extras`, `notes`, `carWashCopy`, `contact`, `boardDiscrepancy` |
| `testimonials.ts` | `testimonials` (verbatim), `reviewsCopy`, `reviewsUrl` |
| `events.ts` | `events` (ONE-80 `status: 'unconfirmed'`, Hybrid Race past), `eventsCopy` (incl. empty state), `upcomingEvents`, `pastEvents`, `eventById()` |
| `reels.ts` | `reels`, `reelIframeAllow`, `reelsCopy`, `socialsCopy` |
| `staff.ts` | `staff`: three empty role slots, `placeholder: true`. **Never invent people.** |
| `navigation.ts` | `primaryNav`, `footerNav`, `offerNav`, `legalNav`, `enquireHref` |
| `photos.ts` | `photos` (registry), `heroFilm`, types `Photo`, `PhotoKey` |

Rules:
- **Never hard-code a fact in a page.** Import it. If a fact is missing, add it to the right data file, add a row to `docs/content-audit.md`, and add `placeholder: true` plus a `note` (and a row in `docs/placeholders.md`) if it is unconfirmed.
- Original copy marked verbatim stays verbatim, including "(sic)" items. New copy follows the brief's voice (§25) and never uses the banned phrases.
- **No medical claims in new copy.** The Recovery Zone's original claims may appear only as clearly quoted original copy.
- South African English, `R1,350` (use `formatRand`), 24-hour times, `+27` in links.
- **Show R250 (the recovery add-on) once per page.**

## 8. Images

- **Pipeline:** `npm run grade` runs `scripts/grade-photos.mjs`. It writes `src/assets/photos/<kebab-name>.jpg` from `src/assets/originals/drive/*` and the original repo-root images. One grade: lifted charcoal shadows, warm highlights, tamed greens and yellows, natural skin. It never upscales and caps phone shots at 2560px. Carwash2's number plate is blurred. Flyers and brand files are copied ungraded.
- **Per-image overrides** (`opts.pre`) run before the shared grade:
  - `STUDIO` pulls down blown fluorescent ceilings, then warms and slightly darkens.
  - `TURF` pulls artificial-turf green hard toward moss.
  - `NEON` tames lime and yellow shirts.
  - They combine (`` `${TURF},${NEON}` ``). Add one when a photo still fights the palette, and check before/after.
- **Naming:** `<area>-<subject>[-detail].jpg`, for example `recovery-sauna-empty`, `floor-row-mural`, `detail-hex-dumbbells`, `stock-gym-3`.
- To add a photo, add a line to `PHOTOS` in the script, run `npm run grade -- <name>`, then register it in `src/data/photos.ts` with alt text, focal point, origin and a credit/consent note.
- `stock: true` images must never depict the facility. The AI-enhanced `render_*.png` files are banned.
- **Hero film:** `npm run film` runs `scripts/cut-hero-film.sh` and writes `public/video/hero-film.{mp4,webm}` and `src/assets/film/hero-poster.jpg` (the poster is no longer used on home).
  - The cut is a tight, darker crop (brick, shoulder, hand; no face) in an 8s loop.
  - It plays on desktop only and is attached by JS. It is never requested on mobile, under reduced motion or with Save-Data. It fades in over the real sauna photograph, which is the LCP image with real alt text, and the caption switches to "Film, placeholder footage" only while the film plays.
- **Fonts:** `scripts/subset-fonts.sh` (needs `pip install fonttools brotli`) writes `src/assets/fonts/archivo-subset.woff2`. It keeps both axes. Archivo carries no accented letters, so never set accented words in Archivo.

## 9. Motion

- CSS only. Use `data-reveal` (rise), `<Plate reveal>` (mask) and `data-reveal-delay="1|2|3"`. These are scroll-driven animations; browsers without support, and reduced-motion users, simply see the content. **Content is never hidden without JS.**
- Use `.line-reveal` (with nested spans per line) for one hero headline per page, and `.fade-in` for a supporting line. `.zoom-on-hover` (via `<Plate zoom>`) applies on desktop only.
- **Not allowed:** scroll hijacking, pinned sequences, loaders, custom cursors, autoplay carousels, parallax on text.

## 10. Rules for page builders (checklist)

1. Give each page its own composition. Alternate full-bleed, asymmetric split, oversized statement, image composition, restrained information and negative space. **No card grids, no chips or tags, no boxed promo banners.** Use ruled lists and real tables instead.
2. Open every chapter with a `Datum`. Number plates down the page.
3. Use at most **3–4 framed plates**, **one lamp** and **one serif italic line** per section.
4. Include **one full-bleed scale change** per page at most, within native image quality.
5. Treat placeholders honestly: disclose them in the caption or omit them. Never fabricate names, qualifications, prices, reviews, ratings, counts or dates.
6. Use one `<h1>`, sections labelled by their `<h2>`, alt text from `photos.ts`, and 44px tap targets.
7. Before handing over, run `npm run build`, then `npm run preview` and `node scripts/shots.mjs --routes /your-route --out <scratch dir>`. Look at every width and fix overflow.
8. Update `docs/content-audit.md` (*Verified on page*) and `docs/placeholders.md`.

## 11. Budgets (measured on the homepage, 2026-11-29)

- **JS:** about 7 KB in total, inline modules (header, gallery, hero film, form). No framework runtime.
- **Fonts:**
  - Archivo subset (wght + wdth): 59 KB.
  - Manrope: 25 KB.
  - Instrument Serif italic: 22 KB.
  - All three are preloaded: 106 KB critical. Add Instrument Serif roman (21 KB) on pages that use `.t-serif-display`, for 127 KB.
- **Hero film:** 600 KB (H.264), 140 KB (AV1/WebM). Desktop only.
- **CSS:** one 65 KB stylesheet (about 12 KB gzip).
