# Workout Warehouse — Digital Flagship 2027: Execution Plan

Status: draft for approval. Nothing in this plan has been executed yet.
Source brief: "Digital Flagship 2027 — Creative Direction, Design System and Engineering Specification".
The `redesign-editorial` branch (Terracotta & Cobalt) is superseded. Keep it for reference only.

---

## 1. What we already have (confirmed from the current site)

| Item | Value |
|---|---|
| Address | 29 Bell Street, Howick, KwaZulu-Natal, 3290, South Africa |
| Phone | 071 504 3101 |
| Email | hmtraining@outlook.com |
| Hours | Mon–Fri 05:00–19:00 · Sat 06:00–11:00 · Sun closed |
| Facilities | Commercial gym floor, 2 private studios, outdoor training area, Recovery Zone (far-infrared sauna, cold plunge), coffee shop, FitChef meals in store, car wash, merch |
| Classes | Bootcamp (Mon/Wed/Fri 08:00 & 17:15), Cardio & Abs (Tue/Thu 17:15), Boxing (Tue 05:45–06:30, Thu 17:15–18:00), Zumba (Mon 17:15), Zumba Step (Wed 17:15), Pilates (Tue/Thu 16:00 & 16:30) |
| "Coming soon" | Bodybuilding, Powerlifting, Boxing Club, Recovery Zones, Rebounding |
| Monthly | Standard R550 · Student R450 · Joining fee R200 |
| Bundles | Standard R1,350 / R2,600 / R5,100 · Student and Pensioner R1,050 / R2,000 / R4,400 (3/6/12 months) |
| Passes | Day R100 · Gold Day R150 · Week R250 · Lost card R100 |
| Recovery add-on | R250/month unlimited |
| Car wash | Price list on file; contact Vish 082 094 3350 |
| Events | ONE-80 Howick 6-week challenge, R1,900, "starts 17 August" (likely past) |
| Journal | 3 articles: cold plunge, nutrition, pilates |
| SEO | Google Search Console verification (meta tag + `google40f3fc545949a2c8.html`) must be preserved |
| Repo / hosting | GitHub `Lee-Harmer/workoutwarehouse`; no hosting config in repo |

Photography on hand: ~20 usable Facebook-compressed photos (1080–1440px) of sauna, ice bath, equipment and coffee, plus casual bootcamp phone shots. They are good enough for **design-phase placeholders only**. They fall short of the brief's architectural and editorial standard (§14). The current `Hero.mp4` is stock footage, so it cannot represent the gym (§14).

---

## 2. Decisions needed before we start

1. **Hosting and domain.** Where does the site live, and who controls DNS? Recommendation: Cloudflare (Workers static assets) with Astro. It is free at this scale, fast in South Africa, and gives a server-side enquiry endpoint, Turnstile spam protection and email sending in one place.
2. **Placement of the extras** (coffee, FitChef, car wash, merch, events). The brief's nav has no slot for them. Recommendation:
   - Coffee and FitChef: a "Fuel" chapter on `/the-club`.
   - Car wash: a refined "While you train" amenity on `/the-club`, with its full price list.
   - Merch: footer and the-club.
   - Events and challenges: a section on `/training`, shown only while an event is live.
3. **Team page.** Publish `/team` only if we get names, roles, bios and portraits for at least 3 people. Otherwise drop the route, as the brief says.
4. **Journal.** Keep the 3 existing articles at `/journal/<slug>`, with 301 redirects from the old URLs? Recommendation: yes. The articles carry SEO value.
5. **Classes and timetable.** Fold them into `/training`, or give them a separate `/timetable`? Recommendation: fold them into `/training` with an anchored timetable.
6. **Brand name.** "Workout Warehouse" (as in the brief) or "The Workout Warehouse" (as on the current site and signage)?
7. **Tours.** Can visits actually be arranged, and by whom? If yes, the CTA is "Arrange a visit". If not, it is "Enquire".
8. **Reference photograph.** The brief refers to "the supplied photograph" (charcoal walls, beams, timber, lit sauna, greenery, concrete). Please send the original full-resolution file. If it is the sauna photo on Drive (`FB_IMG_1790789822996`), please confirm.

---

## 3. Everything we need from the gym

### 3.1 Business details

- Brand name, as decided in §2.6.
- Logo as vector (SVG, AI or PDF), with any brand colours or rules. The current `Logo.png` is raster only.
- Domain name, plus access for whoever manages DNS and hosting.
- Confirmation of hours, plus public holiday and festive-season hours.
- Enquiry inbox: should enquiries go to hmtraining@outlook.com or another address? Optional second recipient.
- WhatsApp Business number, if WhatsApp enquiries are wanted.
- Social URLs: Instagram, Facebook, Google Business Profile, plus TikTok or YouTube if they exist.
- Parking, access and accessibility notes: on-site parking, wheelchair access, change rooms, showers, lockers, towels, Wi-Fi.

### 3.2 Brand story (for the home page and `/the-club`)

- Founder or owner name(s), and whether to publish them.
- Year opened, and the story of the building (was it a real warehouse?).
- In the owner's own words, 5–10 sentences: why the gym exists, who it is for, and what makes it different. We will edit for voice, but the substance must be theirs. This is what keeps the copy from sounding generic.
- Any verified facts worth stating: floor area, equipment brands (needed before we can say "top-of-the-range"), number of members (only if they want it published).

### 3.3 Training (`/training`)

- Confirm the class timetable is current for 2027, and who leads each class.
- Personal training: offered? By whom? Pricing or "on enquiry"? How do members book?
- New-member induction or programme: does one exist?
- "Coming soon" list: publish it or drop it?
- Events: is ONE-80 finished? Is there a next challenge, with date and price?

### 3.4 Recovery (`/recovery`)

- Sauna: brand, type (far-infrared confirmed), capacity, and session length or rules.
- Cold plunge: brand (photos show "Cold As Duck"), water temperature range, and capacity.
- Is booking required? Are there opening restrictions? Is it available to non-members?
- Confirm the R250/month add-on for 2027, and whether a single-session price exists.
- Approved health and safety wording, so that we make no medical claims (§13E).

### 3.5 Membership (`/membership`)

- All 2027 prices. They often change in January, so please confirm each one.
- Monthly pensioner price (only the bundle price is listed).
- Contract terms: month-to-month or fixed, debit order, notice period, freeze policy.
- What the Gold Day Pass includes.
- How a person joins: in person only, online, or by enquiry?

### 3.6 Team (`/team`), per person

- Full name and the name to display.
- Role or title.
- Qualifications and certifications (only verifiable ones).
- Specialities (2–4).
- Bio of 50–80 words, written by them or by the owner.
- Optional: Instagram handle, and the classes they lead.
- Signed consent to publish their name and photo.

### 3.7 Testimonials

- 3–6 member quotes, each with a first name (and optionally a surname initial), plus written consent from each person.
- Alternatively, the owner's permission to quote specific Google reviews with attribution. We will not show star ratings or review counts unless they are pulled live or verified.

### 3.8 Amenities

- Coffee shop: does it have a name? Roaster partner (a bag in the photo reads "Verbodore", please confirm)? Coffee shop hours? Signature items?
- FitChef: confirm the partnership and permission to use its name and logo.
- Car wash: is the price list current for 2027? Is Vish happy to be named publicly? Booking method?
- Merch: items and prices, and whether they are sold in store only.

### 3.9 Legal and privacy (POPIA)

- Name and contact of the Information Officer (usually the owner).
- Approval of the privacy policy. We will draft it from the brief's requirements, but the owner or their legal adviser must approve it before publication.
- Photo and video consent forms for every identifiable member and staff member in the shoot. We can supply a template.
- Analytics choice. Recommendation: Cloudflare Web Analytics, which is cookieless and needs no consent banner. Use Google Analytics 4 only if they have an account and accept a consent banner.
- Access to Google Search Console (the property is already verified).

---

## 4. Photography: shoot list

A professional photographer is strongly recommended: one day, or two half-days to cover both morning and evening light. Phone photos sent through Facebook or WhatsApp lose too much quality.

**Technical requirements for every image:**
- RAW or full-resolution JPEG, at least 4000px on the long edge.
- Delivered via Google Drive as original files, not through social media or WhatsApp.
- Neutral, natural grade with no filters. We grade to the brief's look: charcoal shadows, warm highlights, true skin tones.
- Horizons level and verticals straight (architecture).
- Space prepared: all lights on, weights re-racked, no clutter, bags or towels, and the sauna lit.
- Wide shots in both landscape and portrait, because desktop and mobile crops are composed separately (§14).

| # | Category | Count | Ratio | Shots |
|---|---|---|---|---|
| 1 | **Hero** | 2 setups × (landscape + portrait) | 16:9+ and 4:5/9:16 | A wide architectural view of the main floor with beams visible and one person training on the right third, leaving clear space on the left for the headline. A second option is the sauna or recovery room glowing in a dark space. |
| 2 | **Architecture** | 8–10 | 3:2 | Exterior and entrance (arrival); reception; main floor from 3 corners; ceiling and beams; mezzanine; studio 1; studio 2; outdoor area; recovery room wide; coffee counter wide |
| 3 | **Training** | 10–12 | 3:2 and 4:5 | Deadlift or squat at the rack; dumbbell work; cable machine; pilates class; boxing (pads or bag); bootcamp outdoors; PT coaching moment; spotting; chalked hands on the bar; a quiet moment between sets |
| 4 | **Details** | 10–12 | 1:1 and 4:5 | Bar knurling; plates stacked; dumbbell rack; rope or kettlebell; sauna timber slats; sauna light glow; cold-plunge water surface; plants; concrete floor; steel beam junction; wall signage or logo; coffee pour |
| 5 | **Recovery** | 6–8 | 3:2 and 4:5 | Sauna empty and lit; person relaxing in the sauna; cold plunge empty; person entering the plunge; towel on timber; recovery room wide with greenery |
| 6 | **Community** | 6–8 | 3:2 and 4:5 | Coach and member exchange; laughter at the coffee bar; class candid; high-five or encouragement; post-session conversation |
| 7 | **Portraits** | 1–2 per team member | 4:5 | Same backdrop for everyone (charcoal wall or beams), same light and framing; plus one environmental shot each |
| 8 | **Amenities** | 6–8 | 4:5 and 1:1 | Coffee ×3; FitChef fridge or meal ×2; car wash, framed premium ×2; merch flat-lay ×1–2 |
| 9 | **Closing image** | 1–2 | 21:9 | The gym at dusk or after hours, lights on, empty, cinematic |
| 10 | **Texture source** | 2 | any | Close-up of the charcoal wall and the concrete floor, used to build the subtle grain texture |

That gives roughly 60–80 selected finals. Every identifiable person needs a signed release.

---

## 5. Video: hero film and loops

The current `Hero.mp4` is stock footage and must be replaced before launch.

**Hero film:** a final 8–15 second seamless loop, edited by us from raw clips. It plays muted, with a pause control. The shot sequence follows the brief (§15). For each shot, film 3–5 takes of 6–10 seconds:

1. Architectural wide (slow push-in or lateral slide along the beams)
2. Steel or equipment detail (a plate loading, a bar settling, chalk)
3. Controlled athletic movement (a slow, strong lift)
4. A human moment (coach and member, a breath, a smile)
5. Warm sauna or recovery light (door opening, glow, still water)
6. A return to an architectural frame (ideally matching shot 1, so the loop closes cleanly)

**Specification:**
- 4K, at 25fps (normal speed) or 50fps (for slow motion), stabilised on a gimbal or tripod. No zooms; only slow, deliberate moves.
- Shoot each shot in both landscape and vertical framing (for the mobile hero), or frame wide enough to crop to 9:16.
- Flat or log profile, if the camera supports one. No audio needed.
- Deliver the original files via Drive.

**Optional loops (6–8 s each):** a recovery ambience loop (sauna glow or plunge water) for the `/recovery` header, and a training texture loop for the `/training` header.

---

## 6. Build plan

Agents run on Claude Opus 5.5. Every phase ends at a gate: nothing moves to the next phase until it has your approval.

### Phase 0: Content and assets (owner)
The owner gathers §3–§5. Design can start in parallel using the existing photos, each clearly labelled PLACEHOLDER.

### Phase 1: Creative exploration (3 directions)
- Three creative agents work in parallel. Each builds a static homepage prototype in its direction:
  - A: Industrial Editorial
  - B: Cinematic Hospitality
  - C: Architectural Performance
- Each prototype uses the brief's tokens, typefaces and the Warehouse Frame, and is captured at 390px and 1440px.
- An engineering agent reviews each prototype for performance, accessibility and buildability.
- Each creative agent then critiques the other two directions against the brief's §26 criteria.
- We consolidate a recommended direction, possibly a hybrid.
- **Gate:** you pick the direction.

### Phase 2: Foundation
- Astro + TypeScript, static output, deployed to the host chosen in §2.1.
- Design tokens (§06), self-hosted WOFF2 fonts: Archivo variable (weight and width axes), Instrument Serif and Manrope, subset with `font-display: swap`.
- 12/8/4-column grid, spacing scale and motion tokens.
- Components: Warehouse Frame, buttons, navigation (transparent to solid on scroll), mobile navigation, accessible gallery, enquiry form, footer with oversized wordmark.
- Typed content models: business, hours, contact, membership, training, classes, recovery, staff, testimonials, photo metadata. Every fact lives in one file.
- Image pipeline via `astro:assets`: AVIF/WebP, responsive sources, art-directed mobile crops.

### Phase 3: Homepage
- Build homepage sections A–I.
- Screenshot at 320, 375, 390, 430, 768, 1024, 1440 and 1920px.
- Hand the screenshots to a fresh agent for a creative-director and architect critique, then refine.
- **Gate:** you review the homepage.

### Phase 4: Remaining pages
- Pages: `/the-club`, `/training`, `/recovery`, `/membership`, `/contact`, `/privacy`, `/team` (if confirmed) and `/journal` (+3 articles).
- Build them in parallel by agent, all on the shared system, each with its own composition.

### Phase 5: Integration
- Enquiry endpoint: server-side validation, Turnstile, email delivery, real success and failure states, and a fallback contact on error.
- WhatsApp link, if supplied.
- Analytics events: enquiry submitted, call clicked, WhatsApp clicked, directions clicked. No personal data.
- SEO: canonical tags, XML sitemap, robots.txt, Open Graph, HealthClub and LocalBusiness JSON-LD, and a preserved Search Console verification.
- 301 redirects from the old URLs:

| Old URL | New URL |
|---|---|
| `index.html` | `/` |
| `classes.html` | `/training` |
| `membership.html` | `/membership` |
| `levelup.html` | `/training#events` |
| `blog.html` | `/journal` |
| `blog-*.html` | `/journal/<slug>` |
| `contact.html` | `/contact` |

### Phase 6: QA
- Lighthouse runs on mobile and desktop.
- axe accessibility audit plus manual keyboard testing.
- The full viewport matrix, link check, form failure-state tests and a reduced-motion pass.
- Measured results go into `docs/qa-report.md`.

**Launch blockers:** real photography and hero film, approved copy and prices, the privacy policy, a working enquiry form, and zero placeholders.
