# Content audit — original fact → data file → route

Every fact of the original site, where it now lives in `src/data/` (single source of truth) and the route/section that must show it. **Page builders:** when you render a fact, write the route in *Verified on page*. **QA:** a row is done only when that column names a route you have checked on the rendered page. The *Data file* column was assigned by keyword and must be corrected where a builder finds a better home. Owner decisions on the numbered inconsistencies (I-1…I-30) are in `docs/placeholders.md`. Verbatim wording is in `dossier.md`, and section refs (§) point there. Image refs point to `images.md`.
Status key for the build team: **K** keep verbatim · **R** keep the fact, rewrite the copy in the new voice · **X** retire (with reason) · **TBC** owner to confirm.
Proposed routes: `/`, `/the-club` (#story, #facilities, #fuel, #while-you-train, #merch), `/training` (#gym-floor, #studios, #outdoor, #classes, #timetable, #personal-training, #coming-soon, #events), `/events` (optional), `/recovery`, `/membership`, `/team`, `/contact`, `/privacy`, `/journal`, `/journal/<slug>`, footer, `<head>`/SEO, redirects.

## QA verification (29 November 2026)

The *Verified on page* column below was filled in by QA from the **built** HTML (`dist/client/**/index.html`, parsed in Chrome with JavaScript off, plus `grep`). Each entry names the route and section anchor where the fact appears. Summary:

- **147 scripted fact checks** (every price, all sixteen timetable sessions, class descriptions, the coming-soon list, hours, address, phone, email, the full car-wash list including both valets and Vish 082 094 3350, FitChef, coffee shop, merch, community, the three reviews, the reels, social links, the Leechify credit, ONE-80, the Hybrid Race, the journal CTAs). **147 found, 0 missing.** Five needed a manual look because the wording on the page differs only in form: the Leechify name is the logo's alt text; the Instagram link in the timetable note carries a screen-reader suffix; "Class timetable." and "Ready to join the classes?" are set in sentence case (displayed in capitals by CSS); the Hybrid Race line reads "10 fitness stations with a 400 meter run in between each station."
- **The three article bodies** match `content/journal/*.md` word for word (cold plunge 538 words, nutrition 614, Pilates 429), ignoring straight versus typographic quotes (P-49).
- **Every row in the tables below has an entry.** Rows marked *n/a* were retired on purpose; rows marked *not shown* are deliberate owner decisions listed in `docs/placeholders.md`. No row is MISSING.
- **Banned phrases** (unlock your potential, fitness journey, unleash, no pain no gain, crush your goals, revolutionary, state-of-the-art): none anywhere in the built HTML, including alt text and meta tags. The original levelup meta ("…level up your fitness journey") was retired.
- **Stock images:** none of the `stock: true` photographs appears in any built page. The only stock media is the desktop hero film, which is captioned "Film, placeholder footage" while it plays (P-1).
- QA fix arising from this audit: the original footer links "Group Classes", "Personal Training", "Car Wash" and "Events & Challenges" (`offerNav`) were not rendered anywhere; they are now a "What we offer" column in the footer.

## Global / site-wide

| Original location | Fact / content | Proposed new location | Status | Data file (single source) | Verified on page (QA) |
|---|---|---|---|---|---|
| all pages | Name "The Workout Warehouse" | global config `site.name` | K | src/data/business.ts / socials.ts (credit) / components/Logo.astro | QA 2026-11-29: `/` hero, footer (every page) |
| index H1 | "Workout Warehouse" (no "The") | `/` hero wordmark | K (wordmark) | src/data/business.ts (wordmark) + components/Logo.astro | QA 2026-11-29: `/` header + footer wordmark (every page) |
| contact §9.1 | Address "29 Bell Street, Howick / KwaZulu-Natal, 3290 / South Africa" | `/contact`, footer, JSON-LD | K | src/data/business.ts (address, directionsUrl, mapsSearchUrl) | QA 2026-11-29: `/contact#details`, `/` JSON-LD, `/privacy#contact` |
| footers | Short address "29 Bell Street / Howick, KZN 3290" | footer | K | src/data/business.ts (address, directionsUrl, mapsSearchUrl) | QA 2026-11-29: footer (every page) |
| all pages | Phone 071 504 3101, tel:0715043101 (+27 71 504 3101) | `/contact`, footer, header utility, JSON-LD | K | src/data/contact.ts | QA 2026-11-29: `/contact#details`, footer, mobile menu, `tel:+27715043101`; JSON-LD `+27715043101` |
| all pages | Email hmtraining@outlook.com | `/contact`, footer | K | src/data/contact.ts | QA 2026-11-29: `/contact#details`, footer (every page) |
| index, contact, footer | Car wash: Vish 082 094 3350 | `/the-club#while-you-train`, `/contact`, footer | K | src/data/carwash.ts (+ contact.ts carWashContact) | QA 2026-11-29: `/the-club#car-wash`, `/contact#details`, footer (`tel:+27820943350`) |
| index, footers, contact meta | Hours Mon–Fri 05:00–19:00 · Sat 06:00–11:00 · Sun closed | `/contact`, footer, `/` (visit block), JSON-LD openingHours | K | src/data/classes.ts (timetable, timetableNote) | QA 2026-11-29: `/contact#hours`, footer, `/` hero strip, `/training#timetable`, JSON-LD |
| index hero, bundle flyer | Tagline "Train. Belong. Become." (verbatim original) | footer, as a quiet label, once (taken out of the homepage body, where it would have been a third stacked slogan) | K | src/data/business.ts (`taglines.belong`), rendered by components/Footer.astro | QA 2026-11-29: footer (every page) |
| index meta, Fees flyer | Tagline "Train today. Be better tomorrow." | `/membership` or `/` meta | K | src/data/business.ts / socials.ts (credit) / components/Logo.astro | QA 2026-11-29: `/membership` opening (serif line); `/` meta description |
| index hero, footers | "Howick's most complete fitness destination." | `/` hero lead / footer blurb | K | src/data/business.ts / socials.ts (credit) / components/Logo.astro | QA 2026-11-29: `/` hero, footer, `/the-club#story` (quoted) |
| footers | Blurb "…Train hard, recover well, and build a community that keeps you coming back." | footer | K/R | src/data/amenities.ts (community) + photos.ts | QA 2026-11-29: footer (every page) |
| footers | Instagram https://www.instagram.com/the.workout.warehouse | footer, `/contact#socials` (use canonical with slash) | K | src/data/socials.ts / reels.ts | QA 2026-11-29: footer, `/contact#socials`, `/training#timetable` note |
| footers | Facebook share link https://www.facebook.com/share/1EjubJLeHB/ | footer, `/contact#socials` → replace with https://www.facebook.com/wwarehouse | R (I-15) | src/data/socials.ts / reels.ts | QA 2026-11-29: footer, `/contact#socials` (`https://www.facebook.com/wwarehouse`) |
| footers | Google Business https://share.google/mesvVrDXHMTG3f7lh | footer, `/contact#socials`, reviews link | K | src/data/socials.ts / reels.ts | QA 2026-11-29: footer, `/contact#socials`, `/` reviews link |
| footers | "© 2026 The Workout Warehouse. All rights reserved." | footer (dynamic year) | R (I-26) | src/data/business.ts / socials.ts (credit) / components/Logo.astro | QA 2026-11-29: footer (every page), year from build |
| footers | "Built by" Leechify + leechify-logo.webp → https://leechify.com | footer credit | K | src/data/business.ts / socials.ts (credit) / components/Logo.astro | QA 2026-11-29: footer (every page): "Built by" + Leechify logo → https://leechify.com |
| header | Logo.png | header/footer/favicon (request vector) | K (TBC master) | src/data/business.ts / socials.ts (credit) / components/Logo.astro | QA 2026-11-29: header/footer inline SVG mark + wordmark (vector master still TBC, P-12) |
| header | Nav Home/Classes/Membership/Events/Blog/Contact | new nav | R | src/data/events.ts (eventsCopy) | QA 2026-11-29: header (The Club/Training/Recovery/Membership), mobile menu (+ Contact), footer (+ Team, Events, Journal, Contact, Privacy) |
| header | CTA "Join Now" | header CTA "Enquire" / "Discover Membership" | R (I-11) | src/data/navigation.ts | QA 2026-11-29: header "Enquire" → `#enquire` or `/contact#enquire`; "Discover Membership" |
| index head | google-site-verification meta RuH-sbb2dq-klh28O4FSfZ5-FT_-DdPH-v5T-A6pqK0 | base layout `<head>` | K | src/config/site.ts + public/google40f3fc545949a2c8.html + src/pages/google40f3fc545949a2c8.html.ts | QA 2026-11-29: `/` `<head>` only (verified) |
| root | /google40f3fc545949a2c8.html (exact contents) | `public/google40f3fc545949a2c8.html` | K | src/config/site.ts + public/google40f3fc545949a2c8.html + src/pages/google40f3fc545949a2c8.html.ts | QA 2026-11-29: `/google40f3fc545949a2c8.html` 200, `cmp` identical to the original |
| footer (index) | Link "Personal Training" → classes.html#pt (broken) | footer → `/training#personal-training` | R (I-7) | src/data/training.ts (personal-training) | QA 2026-11-29: footer → `/training#personal-training` (anchor exists) |
| footer (index) | Link "Car Wash" → index.html#carwash (broken) | footer → `/the-club#while-you-train` | R (I-8) | src/data/navigation.ts (offerNav) | QA 2026-11-29: footer → `/the-club#while-you-train` (alias anchor exists; section is `#car-wash`) |
| footer (index) | Links Group Classes / Recovery Zone / Events & Challenges | footer | R | src/data/events.ts | QA 2026-11-29: footer → `/training#classes`, `/recovery`, `/training#events` |
| all | Old URLs *.html | redirects (see dossier §6–8) | K | src/data/navigation.ts | QA 2026-11-29: `public/_redirects`: all ten 301s verified |
| css/js | Fonts Barlow Condensed/Inter, Font Awesome, marquee, lightbox | — (replaced by new design system) | X | — (retired) | QA 2026-11-29: n/a (retired) |

## index.html

| Original location | Fact / content | Proposed new location | Status | Data file (single source) | Verified on page (QA) |
|---|---|---|---|---|---|
| `<title>` | "The Workout Warehouse — Howick's Premier Gym" | `/` SEO title | R | page frontmatter (BaseLayout title/description) | QA 2026-11-29: `/` title "The Workout Warehouse — Gym, Studios & Recovery in Howick" (rewritten) |
| meta | "The Workout Warehouse in Howick offers a fully equipped commercial gym, private studios, group classes, recovery zone, and more. Train today. Be better tomorrow." | `/` meta description | K/R | src/data/training.ts / amenities.ts (offerHeading) | QA 2026-11-29: `/` meta description (rewritten, ends "Train today. Be better tomorrow.") |
| hero | Hero.mp4 (stock) | `/` hero (placeholder until real footage) | TBC (I-30) | src/data/photos.ts (+ heroFilm) | QA 2026-11-29: `/` hero film, desktop only, captioned "Film, placeholder footage" (P-1) |
| hero | Lead "…Gym. Classes. Recovery. All under one roof." | `/` hero | K | src/data/recovery.ts + membership.ts (recoveryAddOn) | QA 2026-11-29: `/the-club#story` (quoted, "In our own words") |
| hero | Buttons "Join Now" / "View Classes" | `/` hero CTAs ("Explore the Club" / "Discover Membership") | R | src/data/navigation.ts | QA 2026-11-29: `/` hero: "Explore the Club" / "Discover Membership" |
| offer | Eyebrow "Everything You Need", H2 "More Than Just a Gym" | `/` intro / `/the-club#facilities` | R | src/data/training.ts / amenities.ts (offerHeading) | QA 2026-11-29: `/the-club#story` (H2 "More than just a gym.") |
| offer | "A fully equipped commercial gym, expert classes, recovery zone, car wash and more — all at 29 Bell Street, Howick." | `/` intro | K/R | src/data/carwash.ts (+ contact.ts carWashContact) | QA 2026-11-29: `/` philosophy (rewritten: "A fully equipped commercial gym, expert classes, recovery zone, car wash and more — all at 29 Bell Street, Howick.") |
| offer card | Commercial Gym: "Fully equipped with top-of-the-range machines, free weights, and dedicated training zones." | `/training#gym-floor`, `/the-club#facilities` | K/R | src/data/training.ts / amenities.ts (offerHeading) | QA 2026-11-29: `/training#floor` (alias `#gym-floor`), `/the-club#spaces`, `/` (quoted) |
| offer card | Private Studios: "Two private fitness studios for classes, personal training sessions, and focused workouts." | `/training#studios` | K | src/data/training.ts / amenities.ts (offerHeading) | QA 2026-11-29: `/training#studios`, `/the-club#spaces`, `/` |
| offer card | Outdoor Training: "A dedicated outdoor training section for fresh-air workouts and functional fitness." | `/training#outdoor` | K | src/data/training.ts / amenities.ts (offerHeading) | QA 2026-11-29: `/training#outdoor`, `/the-club#spaces`, `/` |
| offer card | Group Classes: "Bootcamp, Cardio & Abs, Boxing, Zumba, Pilates and more — something for everyone." | `/training#classes`, `/` | K | src/data/classes.ts (classTypes) | QA 2026-11-29: `/training#classes` (quoted) |
| offer card | Recovery Zone: "Far-Infrared Sauna and Cold Plunge Bath to help you recover faster and feel your best." | `/recovery`, `/` | K | src/data/recovery.ts + membership.ts (recoveryAddOn) | QA 2026-11-29: `/recovery` (claim-free descriptions; original claims quoted in sheet 04), `/` Reset |
| offer card | Car Wash: "While you train, we'll clean your ride. Professional, insured, and totally convenient." | `/the-club#while-you-train` | K (I-22) | src/data/training.ts / amenities.ts (offerHeading) | QA 2026-11-29: `/the-club#car-wash` |
| recovery | Eyebrow "Recovery Zone", H2 "Training Is Only Half the Journey" | `/recovery` hero, `/` teaser | K | src/data/recovery.ts + membership.ts (recoveryAddOn) | QA 2026-11-29: `/recovery` H1 "Training is only half the journey." + label "Recovery Zone" |
| recovery | "Recovery is where your body gets stronger. Whether you've just crushed a workout, finished a long run, or simply need to reset after a busy day, our Recovery Zone is here to help you bounce back faster." | `/recovery` intro | K/R (I-25) | src/data/recovery.ts + membership.ts (recoveryAddOn) | QA 2026-11-29: `/recovery` sheet 04 (quoted, attributed) |
| recovery | Far-Infrared Sauna: "Soothe tired muscles and promote deep relaxation." | `/recovery#sauna` | K | src/data/recovery.ts + membership.ts (recoveryAddOn) | QA 2026-11-29: `/recovery` sheet 04 (quoted) |
| recovery | Cold Plunge Bath: "Reduce inflammation, boost recovery, and feel refreshed." | `/recovery#plunge` | K | src/data/recovery.ts + membership.ts (recoveryAddOn) | QA 2026-11-29: `/recovery` sheet 04 (quoted) |
| recovery | R250 /month — Unlimited Access | `/recovery`, `/membership#recovery` | K | src/data/recovery.ts + membership.ts (recoveryAddOn) | QA 2026-11-29: `/recovery#access`, `/` Reset, `/membership#recovery` (once per page) |
| recovery | Button "Learn More" → membership#recovery | `/` teaser → `/recovery` | R | page copy ("Explore Recovery") | QA 2026-11-29: `/` Reset "Explore Recovery" → `/recovery` |
| recovery | Images Recovery zone1/Zone2/Zone3 (alts swapped) | `/recovery`, `/` (corrected alts) | K (I-12) | src/data/recovery.ts + membership.ts (recoveryAddOn) | QA 2026-11-29: `/recovery` PL.01 (zone1), PL.03 (zone3); Zone2 = same shot as the hero, used on `/the-club` and `/membership` only (P-46) |
| challenge banner | "Our First 6-Week Challenge Kicks Off 17 August!" | `/training#events` (past/archived) | TBC (I-5) | src/data/events.ts | QA 2026-11-29: `/training#events` ONE-80 ("17 August", as last published) |
| challenge banner | "Get stronger. Improve fitness. Stay focused. Achieve results. Entry fee: R1900" | `/training#events` | TBC | src/data/events.ts | QA 2026-11-29: `/training#events` (goals + entry fee R1,900) |
| challenge banner | "Sign Up Now →" → levelup | `/training#events` CTA ("Enquire") | R | src/data/events.ts | QA 2026-11-29: `/training#events` "Call 071 504 3101" + "Enquire about ONE-80" |
| community | Eyebrow "Our Community", H2 "More Than a Gym — It's a Community." | `/` community band, `/the-club#story` | K/R | src/data/amenities.ts (community) + photos.ts | QA 2026-11-29: `/the-club#community` |
| community | "We compete together, sweat together, and grow together. This is what The Workout Warehouse is all about." | `/the-club#story` | K | src/data/amenities.ts (community) + photos.ts | QA 2026-11-29: `/the-club#community`, `/` People |
| community | Com1–5 marquee | `/training#events`, `/the-club` (static, no autoplay carousel) | R | src/data/amenities.ts (community) + photos.ts | QA 2026-11-29: `/the-club#community` gallery (no autoplay), `/training#events` (Com3, Com5), `/` People (Com5) |
| car wash | Eyebrow "Car Wash", H2 "We Like Our Cars Like Our Workouts… Clean & Shiny!" | `/the-club#while-you-train` | K | src/data/carwash.ts (+ contact.ts carWashContact) | QA 2026-11-29: `/the-club#car-wash` (serif line) |
| car wash | "Swing by The Workout Warehouse Car Wash and let us give your ride a glow-up it deserves. No extra stops. No waiting around. Just convenience that actually makes sense." | `/the-club#while-you-train` | K/R (I-17) | src/data/carwash.ts (+ contact.ts carWashContact) | QA 2026-11-29: `/the-club#car-wash` |
| car wash | Checklist: Professional service / Fully insured for peace of mind / Quick, convenient & totally worth it | `/the-club#while-you-train` | K (I-22) | src/data/carwash.ts (+ contact.ts carWashContact) | QA 2026-11-29: `/the-club#car-wash` (all three) |
| car wash | HTML table: Wash & Go R50/R60; Interior Only R50/R60; Full House R90/R110; Half Valet R550; Full Valet R950; Bikes R60; Quantum R150 | `/the-club#while-you-train` price table (typed `carWashPrices`) | K (I-1, I-2) | src/data/carwash.ts (+ contact.ts carWashContact) | QA 2026-11-29: `/the-club#car-wash` price table (all rows) |
| car wash | "Full Price List" lightbox (Car wash prices.jpeg) | replaced by the full HTML table (row below) | R | src/data/carwash.ts (+ contact.ts carWashContact) | QA 2026-11-29: `/the-club#car-wash` full HTML table |
| car wash | Vish 082 094 3350 | `/the-club#while-you-train` | K | src/data/carwash.ts (+ contact.ts carWashContact) | QA 2026-11-29: `/the-club#car-wash` ("Vish 082 094 3350", tel link) |
| car wash | Carwash1–4 images (Carwash2 plate must be blurred) | `/the-club#while-you-train` | K | src/data/carwash.ts (+ contact.ts carWashContact) | QA 2026-11-29: `/the-club#car-wash` PL.14–16 (Carwash2–4; Carwash1 board not shown, P-29) |
| fuel | Eyebrow "Fuel & Refresh", H2 "Everything Your Body Needs" | `/the-club#fuel` | K/R | src/data/amenities.ts (fitChef, coffeeShop, fuelCopy) | QA 2026-11-29: `/the-club#fuel` |
| fuel / FitChef | Eyebrow "FitChef", H3 "You Can't Out-Train a Bad Diet" | `/the-club#fuel` | K | src/data/amenities.ts (fitChef, coffeeShop, fuelCopy) | QA 2026-11-29: `/the-club#fuel` |
| fuel / FitChef | "It's the small choices you make every day that actually move the needle. FitChef makes it easy to stay on track." | `/the-club#fuel` | K | src/data/amenities.ts (fitChef, coffeeShop, fuelCopy) | QA 2026-11-29: `/the-club#fuel` |
| fuel / FitChef | Checklist: Meals ready in minutes / High protein & balanced / No meal prep stress after a long day / Easy way to stay consistent | `/the-club#fuel` | K | src/data/amenities.ts (fitChef, coffeeShop, fuelCopy) | QA 2026-11-29: `/the-club#fuel` (all four) |
| fuel / FitChef | Tag "Available In-Store" | `/the-club#fuel` | K | src/data/amenities.ts (fitChef, coffeeShop, fuelCopy) | QA 2026-11-29: `/the-club#fuel` |
| fuel / FitChef | Fitchef1–4 images | `/the-club#fuel` | K (Fitchef4 consent) | src/data/amenities.ts (fitChef, coffeeShop, fuelCopy) | QA 2026-11-29: `/the-club#fuel` PL.10–13 |
| fuel / coffee | Eyebrow "Coffee Shop", H3 "It's Not Just a Workout ☕" | `/the-club#fuel` | K | src/data/amenities.ts (fitChef, coffeeShop, fuelCopy) | QA 2026-11-29: `/the-club#fuel` (emoji dropped) |
| fuel / coffee | "We've got freshly baked extras waiting for you. Because balance looks like smashing your session and treating yourself after." | `/the-club#fuel` | K (I-9) | src/data/amenities.ts (fitChef, coffeeShop, fuelCopy) | QA 2026-11-29: `/the-club#fuel` |
| fuel / coffee | Checklist: Great coffee to fuel your morning session / Freshly baked treats daily / The perfect post-workout reward / Swing by and make it part of your routine | `/the-club#fuel` | K | src/data/amenities.ts (fitChef, coffeeShop, fuelCopy) | QA 2026-11-29: `/the-club#fuel` (all four) |
| fuel / coffee | Tag "Available In-Store" | `/the-club#fuel` | K | src/data/amenities.ts (fitChef, coffeeShop, fuelCopy) | QA 2026-11-29: `/the-club#fuel` |
| fuel / coffee | Coffeestock.jpg, Coffeestock2.jpg (stock) | replace with Drive FB_9952139, FB_9953860 | X (I-14) | src/data/amenities.ts (fitChef, coffeeShop, fuelCopy) | QA 2026-11-29: n/a (retired; replaced by PL.08 latte, PL.09 smoothie on `/the-club#fuel`) |
| merch | Eyebrow "Rep Your Gym", H2 "Workout Warehouse Merch" | `/the-club#merch` | K | src/data/amenities.ts (merch) | QA 2026-11-29: `/the-club#merch` |
| merch | "We've got caps and Workout Warehouse tees that are perfect for gym sessions, coffee runs, and everything in between. Clean. Comfortable. Local. Pop in and let's see you repping The Workout Warehouse around town." | `/the-club#merch` | K | src/data/amenities.ts (fitChef, coffeeShop, fuelCopy) | QA 2026-11-29: `/the-club#merch` |
| merch | Button "Pop In & Grab Yours" | `/the-club#merch` CTA (→ /contact) | K | src/data/amenities.ts (merch) | QA 2026-11-29: `/the-club#merch` → `/contact` |
| merch | Merch1–3 images | `/the-club#merch` | K | src/data/amenities.ts (merch) | QA 2026-11-29: `/the-club#merch` PL.17–19 |
| reviews | Eyebrow "Google Reviews", H2 "What Our Members Say" | `/` testimonials, `/the-club` | K | src/data/testimonials.ts | QA 2026-11-29: `/` People ("From Google reviews") |
| reviews | Callan Deacon, Google Local Guide: "Great space. Really enjoy the layout and space to do what I want to get done. Thanks guys." | `/` testimonials | K (I-10) | src/data/testimonials.ts | QA 2026-11-29: `/` People (verbatim) |
| reviews | Busy Butterfly, Google Local Guide: "Great variety of equipment…cold plunge and a steam room & a café." | `/` testimonials | K (I-10) | src/data/recovery.ts + membership.ts (recoveryAddOn) | QA 2026-11-29: `/` People (verbatim, incl. "steam room", P-37a) |
| reviews | Craig Rogers, Google Review: "A fantastic gym with excellent, well maintained equipment and professional instructors." | `/` testimonials | K (I-10) | src/data/testimonials.ts | QA 2026-11-29: `/` People (verbatim) |
| reviews | Relative dates "2 months ago" / "3 months ago", 5 stars | drop the relative dates; link to Google | R | src/data/testimonials.ts | QA 2026-11-29: `/` People: dates and stars dropped; "Read reviews on Google" link |
| hours strip | Opening hours table, "Find Us" block, "Get Directions" | `/` visit block → `/contact` | K | src/data/hours.ts | QA 2026-11-29: `/` hero strip, `/contact#hours`, footer "Directions" |

## classes.html

| Original location | Fact / content | Proposed new location | Status | Data file (single source) | Verified on page (QA) |
|---|---|---|---|---|---|
| `<title>` | "Classes — The Workout Warehouse" | `/training` SEO title | R | page frontmatter (BaseLayout title/description) | QA 2026-11-29: `/training` title "Training — The Workout Warehouse" |
| meta | "View the weekly class schedule… Bootcamp, Cardio & Abs, Boxing, Zumba, Pilates and more in Howick, KZN." | `/training` meta | K/R | src/data/classes.ts (classTypes) | QA 2026-11-29: `/training` meta (rewritten) |
| hero | Eyebrow "What's On", H1 "Classes at The Warehouse"; bg Gym4 (stock) | `/training` hero (real photo) | R / X image | src/data/photos.ts (+ heroFilm) | QA 2026-11-29: `/training` hero: "What's on" + H1 "Move with intention." (real photo) |
| timetable | Eyebrow "Weekly Schedule", H2 "Class Timetable" | `/training#timetable` | K | src/data/classes.ts (timetable, timetableNote) | QA 2026-11-29: `/training#timetable` (H2 "Class timetable.", label "Weekly schedule") |
| timetable | Mon Bootcamp 08:00 & 17:15 | `/training#timetable` (typed `classSessions`) | K | src/data/classes.ts (timetable, timetableNote) | QA 2026-11-29: `/training#timetable` |
| timetable | Mon Zumba 17:15 | `/training#timetable` | K | src/data/classes.ts (timetable, timetableNote) | QA 2026-11-29: `/training#timetable` |
| timetable | Tue Cardio & Abs 17:15 | `/training#timetable` | K | src/data/classes.ts (timetable, timetableNote) | QA 2026-11-29: `/training#timetable` |
| timetable | Tue Boxing 05:45–06:30 | `/training#timetable` | K | src/data/classes.ts (timetable, timetableNote) | QA 2026-11-29: `/training#timetable` |
| timetable | Tue Pilates 16:00 & 16:30 | `/training#timetable` | K | src/data/classes.ts (timetable, timetableNote) | QA 2026-11-29: `/training#timetable` |
| timetable | Wed Bootcamp 08:00 & 17:15 | `/training#timetable` | K | src/data/classes.ts (timetable, timetableNote) | QA 2026-11-29: `/training#timetable` |
| timetable | Wed Zumba Step 17:15 | `/training#timetable` | K | src/data/classes.ts (timetable, timetableNote) | QA 2026-11-29: `/training#timetable` |
| timetable | Thu Cardio & Abs 17:15 | `/training#timetable` | K | src/data/classes.ts (timetable, timetableNote) | QA 2026-11-29: `/training#timetable` |
| timetable | Thu Boxing 17:15–18:00 | `/training#timetable` | K | src/data/classes.ts (timetable, timetableNote) | QA 2026-11-29: `/training#timetable` |
| timetable | Thu Pilates 16:00 & 16:30 | `/training#timetable` | K | src/data/classes.ts (timetable, timetableNote) | QA 2026-11-29: `/training#timetable` |
| timetable | Fri Bootcamp 08:00 & 17:15 | `/training#timetable` | K | src/data/classes.ts (timetable, timetableNote) | QA 2026-11-29: `/training#timetable` |
| timetable | Saturday: no classes | `/training#timetable` | K (I-24) | src/data/classes.ts (timetable, timetableNote) | QA 2026-11-29: `/training#timetable` ("No classes. The gym is open.") |
| timetable | "Schedule is subject to change. Follow us on Instagram for updates." | `/training#timetable` note | K | src/data/classes.ts (timetable, timetableNote) | QA 2026-11-29: `/training#timetable` note |
| spotlight | Pilates: "Build core strength, improve flexibility, and enhance posture in a mindful, low-impact environment. Suitable for all fitness levels." | `/training#classes` (Pilates) | K | src/data/classes.ts (classTypes) | QA 2026-11-29: `/training#class-pilates` |
| spotlight | Pilates times Tue/Thu 16h00 & 16h30; Pilates1–3 | `/training#classes` | K | src/data/classes.ts (timetable, timetableNote) | QA 2026-11-29: `/training#class-pilates` (16:00 & 16:30; Pilates1–3 on `/training`, `/journal/pilates`) |
| spotlight | Zumba & Zumba Step: "Dance your way to fitness with high-energy Zumba classes. Fun, fast-paced, and absolutely addictive. No experience needed — just bring the energy!" | `/training#classes` | K | src/data/classes.ts (classTypes) | QA 2026-11-29: `/training#class-zumba` |
| spotlight | Zumba Mon 17h15 / Zumba Step Wed 17h15; Zumba step1–3 | `/training#classes` | K | src/data/classes.ts (timetable, timetableNote) | QA 2026-11-29: `/training#class-zumba` |
| spotlight | Bootcamp: "High-intensity functional training that pushes your limits and builds real-world fitness. Expect sweat, camaraderie, and results." | `/training#classes`, `/training#outdoor` | K | src/data/classes.ts (classTypes) | QA 2026-11-29: `/training#class-bootcamp` |
| spotlight | Bootcamp Mon/Wed/Fri 8h00 & 17h15; images Gym5, Gym2 (stock), Com1 | `/training#classes` (use bootcamp/20260918_*) | K / X stock | src/data/classes.ts (timetable, timetableNote) | QA 2026-11-29: `/training#class-bootcamp` (real bootcamp photos) |
| spotlight | Cardio & Abs: "Burn calories and sculpt your core with this targeted cardio and abs session designed to leave you feeling strong." Tue & Thu 17h15 | `/training#classes` | K | src/data/classes.ts (timetable, timetableNote) | QA 2026-11-29: `/training#class-cardio-abs` |
| spotlight | Boxing: "Learn the fundamentals of boxing in an energetic class format. Great for fitness, stress relief, and building confidence." Tue 5h45–6h30, Thu 17h15–18h00 | `/training#classes` | K | src/data/classes.ts (timetable, timetableNote) | QA 2026-11-29: `/training#class-boxing` (05:45–06:30, 17:15–18:00) |
| coming soon | Bodybuilding | `/training#coming-soon` | K/TBC | src/data/classes.ts (comingSoon) | QA 2026-11-29: `/training#coming-soon` |
| coming soon | Powerlifting | `/training#coming-soon` | K/TBC | src/data/classes.ts (comingSoon) | QA 2026-11-29: `/training#coming-soon` |
| coming soon | Boxing Club | `/training#coming-soon` | K/TBC (I-4) | src/data/classes.ts (comingSoon) | QA 2026-11-29: `/training#coming-soon` |
| coming soon | Recovery Zones | `/training#coming-soon` (likely remove: Recovery Zone is live) | TBC (I-4) | src/data/classes.ts (comingSoon) | QA 2026-11-29: `/training#coming-soon` (kept as given, P-24) |
| coming soon | Rebounding | `/training#coming-soon` | TBC (I-4) | src/data/classes.ts (comingSoon) | QA 2026-11-29: `/training#coming-soon` (kept as given, P-24) |
| CTA | "Ready to Join the Classes?" / "All group classes are included with your monthly membership. From R550/month." | `/training` → `/membership` CTA | K | src/data/navigation.ts | QA 2026-11-29: `/training#timetable` ("Ready to join the classes?", sentence case; body verbatim) |
| CTA | Button "View Membership Options" | "Discover Membership" | R | src/data/navigation.ts | QA 2026-11-29: `/training#timetable` "Discover Membership" |
| flyer Classes.png | "PERSONAL TRAINING AVAILABLE ON REQUEST" | `/training#personal-training` | K (I-7) | src/data/training.ts (personal-training) | QA 2026-11-29: `/training#personal-training`, `/team` |

## membership.html

| Original location | Fact / content | Proposed new location | Status | Data file (single source) | Verified on page (QA) |
|---|---|---|---|---|---|
| `<title>` | "Membership & Pricing — The Workout Warehouse" | `/membership` SEO title | K/R | page frontmatter (BaseLayout title/description) | QA 2026-11-29: `/membership` title (verbatim) |
| meta | "Transparent, affordable membership pricing… Monthly, student, pensioner, day pass, week pass and bundle deals." | `/membership` meta | K | src/data/membership.ts | QA 2026-11-29: `/membership` meta (verbatim) |
| hero | Eyebrow "Pricing", H1 "Invest In Yourself"; bg Gym6 (stock) | `/membership` hero | R / X image | src/data/photos.ts (+ heroFilm) | QA 2026-11-29: `/membership` H1 "Invest in yourself." (real photo) |
| monthly | "All monthly memberships include full gym access, group classes, and use of our private studios." | `/membership` | K | src/data/membership.ts | QA 2026-11-29: `/membership#monthly`, `/training`, `/the-club` close, `/` |
| monthly | Standard R550 per month, "Full gym access + all classes", "Most Popular" | `/membership` (typed `plans`) | K (I-3) | src/data/membership.ts | QA 2026-11-29: `/membership#monthly` (R550, "Full gym access + all classes", "Most Popular"); `/` |
| monthly | Student R450 per month, "Valid student card required" | `/membership` | K | src/data/membership.ts | QA 2026-11-29: `/membership#monthly`; `/` |
| once-off | Joining Fee R200 once-off | `/membership#passes` | K (I-21) | src/data/membership.ts | QA 2026-11-29: `/membership#passes`; `/` |
| once-off | Day Pass R100 per day | `/membership#passes` | K | src/data/membership.ts | QA 2026-11-29: `/membership#passes`; `/` |
| once-off | Gold Day Pass R150 per day | `/membership#passes` | K (I-19) | src/data/membership.ts | QA 2026-11-29: `/membership#passes`; `/` |
| once-off | Week Pass R250 7 days | `/membership#passes` | K | src/data/recovery.ts + membership.ts (recoveryAddOn) | QA 2026-11-29: `/membership#passes`; `/` |
| once-off | Lost Card R100 replacement | `/membership#passes` | K | src/data/membership.ts | QA 2026-11-29: `/membership#passes`; `/` |
| once-off | Eyebrow "Short-Term & Once-Off Options", H3 "Flexible Options" | `/membership#passes` | R | src/data/membership.ts (passes) | QA 2026-11-29: `/membership#passes` |
| bundles | Eyebrow "Save More", H2 "Monthly Bundle Deals", "Lock in longer and save. The more you commit, the more you save." | `/membership#bundles` | K/R | src/data/membership.ts | QA 2026-11-29: `/membership#bundles` |
| bundles | Standard 3 mo R1,350 / 6 mo R2,600 / 1 yr R5,100 | `/membership#bundles` (typed) | K | src/data/membership.ts | QA 2026-11-29: `/membership#bundles`; `/` |
| bundles | Student 3 mo R1,050 / 6 mo R2,000 / 1 yr R4,400 | `/membership#bundles` | K | src/data/membership.ts | QA 2026-11-29: `/membership#bundles`; `/` |
| bundles | Pensioners 3 mo R1,050 / 6 mo R2,000 / 1 yr R4,400 | `/membership#bundles` | K (I-20) | src/data/membership.ts | QA 2026-11-29: `/membership#bundles`; `/` |
| bundles | Badges Top Equipment / Great Atmosphere / Secure Facility | `/membership` | K/R | src/data/membership.ts | QA 2026-11-29: `/membership#bundles` |
| recovery add-on | Eyebrow "Add-On", H2 "Recovery Zone Access" | `/membership#recovery`, `/recovery#pricing` | K | src/data/recovery.ts + membership.ts (recoveryAddOn) | QA 2026-11-29: `/membership#recovery`, `/recovery#access` |
| recovery add-on | "Did you know The Workout Warehouse has its very own Recovery Zone? Training is only half the journey — recovery is where your body gets stronger." | `/recovery` | K | src/data/recovery.ts + membership.ts (recoveryAddOn) | QA 2026-11-29: `/recovery` sheet 04, `/membership#recovery` |
| recovery add-on | "Far-Infrared Sauna — soothe tired muscles and promote relaxation" / "Cold Plunge Bath — reduce inflammation and boost recovery" | `/recovery` | K | src/data/recovery.ts + membership.ts (recoveryAddOn) | QA 2026-11-29: `/recovery` sheet 04 (quoted) |
| recovery add-on | R250 / month — Unlimited Access | `/recovery#pricing`, `/membership#recovery` | K | src/data/recovery.ts + membership.ts (recoveryAddOn) | QA 2026-11-29: `/recovery#access`, `/membership#recovery` |
| recovery add-on | "Give your body the recovery it deserves. Who's ready to take the plunge?" | `/recovery` CTA | K | src/data/recovery.ts + membership.ts (recoveryAddOn) | QA 2026-11-29: `/recovery` sheet 04, `/membership#recovery` |
| CTA | "Ready to Start?" / "Pop in or give us a call. No complicated sign-up process — just show up and become part of the Warehouse family." | `/membership` CTA ("Arrange a visit" allowed here) | K | src/data/membership.ts | QA 2026-11-29: `/membership#enquire`, `/contact#enquire`, `/` |
| CTA | Button "📍 Find Us" | → `/contact` | R | src/data/business.ts (address, directionsUrl, mapsSearchUrl) | QA 2026-11-29: `/membership#enquire` "Arrange a visit" → `/contact` |

## levelup.html

| Original location | Fact / content | Proposed new location | Status | Data file (single source) | Verified on page (QA) |
|---|---|---|---|---|---|
| `<title>` | "Level Up — Events & Challenges \| The Workout Warehouse" | `/training#events` or `/events` SEO | R | src/data/events.ts | QA 2026-11-29: `/training#events` (no separate `/events`; `/events` 301 → `/training#events`) |
| meta | "…Compete, challenge yourself, and level up your fitness journey." | `/events` meta (rewrite: banned phrase) | R (I-25) | src/data/events.ts | QA 2026-11-29: n/a (banned phrase; rewritten) |
| hero | Eyebrow "Compete. Challenge. Conquer.", H1 "Level Up — Push Your Limits."; bg Gym3 (stock) | `/training#events` heading | R / X image | src/data/events.ts | QA 2026-11-29: `/training#events` (H2 "Events and challenges.") |
| events | "Join us for community events, competitions, and more. All levels welcome." | `/training#events` | K | src/data/events.ts (eventsCopy) | QA 2026-11-29: `/training#events`, `/` |
| events | "No upcoming events at the moment. Check back soon!" | `/training#events` empty state | K | src/data/events.ts (eventsCopy) | QA 2026-11-29: `/training#events` |
| challenges | Eyebrow "Challenges", H2 "Active Challenges", "Structured programmes designed to transform your body and mindset over 6 intense weeks." | `/training#events` | K/TBC | src/data/events.ts | QA 2026-11-29: `/training#events` ("The club's challenge"; never labelled active) |
| ONE-80 | Name "ONE-80 Howick" (flyer "ONE80 HOWICK") | `/training#events` (typed `events`) | K (I-5) | src/data/events.ts | QA 2026-11-29: `/training#events` |
| ONE-80 | "6-Week Transformation Challenge · Kicks Off 17 August" | `/training#events` | TBC year | src/data/events.ts | QA 2026-11-29: `/training#events` ("6-week challenge", "17 August") |
| ONE-80 | "Our first ever 6-week challenge is here. Commit to the process, trust the programme, and transform your results. This is not just a fitness challenge — it's a mindset reset." | `/training#events` | K | src/data/events.ts | QA 2026-11-29: `/training#events` (quoted) |
| ONE-80 | Goals Get Stronger / Improve Fitness / Stay Focused / Achieve Results | `/training#events` | K | src/data/events.ts | QA 2026-11-29: `/training#events` |
| ONE-80 | Entry Fee R1,900 | `/training#events` | K | src/data/events.ts | QA 2026-11-29: `/training#events` |
| ONE-80 | Start Date 17 August | `/training#events` | TBC (I-5) | src/data/events.ts | QA 2026-11-29: `/training#events` ("As last published", P-22) |
| ONE-80 | Sign up by phone "Sign Up — 071 504 3101" | `/training#events` CTA (call / Enquire) | K | src/data/events.ts | QA 2026-11-29: `/training#events` ("Call 071 504 3101") |
| ONE-80 | Challenge1.png flyer | archive only; do not display as an image (stock model) | X | src/data/events.ts | QA 2026-11-29: n/a (not displayed, P-44) |
| CTA | "Interested? Let's Talk." / "Call us to enter an event or challenge, or pop in at 29 Bell Street to find out more." | `/training#events` CTA | K | src/data/events.ts | QA 2026-11-29: `/training#events` |
| community | "Our Community" / "We Compete Together." + Com1–5 | `/training#events` | K | src/data/amenities.ts (community) + photos.ts | QA 2026-11-29: `/training#events` (Com3, Com5), `/the-club#community` |
| Event1.png + reel | Hybrid Race: Sat 15 Aug, 8AM, Howick High School, R100, 10 stations + 400 m runs, cash & supplement prizes, Grade 11 Committee co-host, Matric Dance fundraising | `/training#events` past events (or `/journal`) | TBC (I-6) | src/data/events.ts (eventsCopy) | QA 2026-11-29: `/training#events` "Past events" (all facts; P-23) |

## blog.html and articles

| Original location | Fact / content | Proposed new location | Status | Data file (single source) | Verified on page (QA) |
|---|---|---|---|---|---|
| blog `<title>`/meta | "Blog — The Workout Warehouse" / "Fitness tips, training advice, and inspiration from The Workout Warehouse team in Howick, KZN." | `/journal` SEO | R | src/content/journal/*.md (collection in src/content.config.ts) | QA 2026-11-29: `/journal` title "Journal — The Workout Warehouse"; new meta |
| blog hero | Eyebrow "Knowledge is Power", H1 "The Blog — Fuel Your Mind & Body"; bg Gym1 (stock) | `/journal` heading | R / X image | src/data/amenities.ts (fitChef, coffeeShop, fuelCopy) | QA 2026-11-29: `/journal` ("Knowledge is power", H1 "Fuel your mind & body.") |
| blog | Eyebrow "Latest Posts", H2 "Fresh from the Warehouse" | `/journal` | K/R | src/content/journal/*.md (collection in src/content.config.ts) | QA 2026-11-29: `/journal` ("Latest posts", "Fresh from the Warehouse") |
| blog card 1 | Pilates card: title, excerpt, 17 August 2025, 5 min read, Pilates1 | `/journal` list (from frontmatter) | K | src/content/journal/*.md (collection in src/content.config.ts) | QA 2026-11-29: `/journal` (lead) |
| blog card 2 | Cold plunge card: title, excerpt, 5 September 2025, 6 min read, Gym3 (stock) | `/journal` list (replace image) | K / X image | src/data/recovery.ts + membership.ts (recoveryAddOn) | QA 2026-11-29: `/journal` (real photo) |
| blog card 3 | Nutrition card: "You Can't Out-Train a Bad Diet — Here's What to Eat", excerpt, 16 September 2025, 7 min read, Gym5 (stock) | `/journal` list | K (I-13) / X image | src/content/journal/*.md (collection in src/content.config.ts) | QA 2026-11-29: `/journal` (real photo) |
| blog-cold-plunge.html | Full article + CTA "Train Hard. Recover Harder." | `/journal/cold-plunge` (journal/cold-plunge.md) | K | src/data/recovery.ts + membership.ts (recoveryAddOn) | QA 2026-11-29: `/journal/cold-plunge` (body word-for-word identical; CTA) |
| blog-nutrition.html | Full article + CTA "Need Guidance on Your Nutrition?" / "Talk to a Coach" | `/journal/nutrition` | K | src/content/journal/*.md (collection in src/content.config.ts) | QA 2026-11-29: `/journal/nutrition` (body word-for-word identical; CTA) |
| blog-pilates.html | Full article + CTA "Try a Pilates Class…" / "View Class Schedule" | `/journal/pilates` | K | src/content/journal/*.md (collection in src/content.config.ts) | QA 2026-11-29: `/journal/pilates` (body word-for-word identical; CTA → `/training#timetable`) |
| articles | Author line "The Workout Warehouse"; "← Back to Blog" | `/journal/<slug>` | K/R | src/content/journal/*.md (collection in src/content.config.ts) | QA 2026-11-29: `/journal/<slug>` ("By The Workout Warehouse", "Back to the Journal") |

## contact.html

| Original location | Fact / content | Proposed new location | Status | Data file (single source) | Verified on page (QA) |
|---|---|---|---|---|---|
| `<title>` | "Contact — The Workout Warehouse" | `/contact` SEO | K | page frontmatter (BaseLayout title/description) | QA 2026-11-29: `/contact` title (verbatim) |
| meta | "Find The Workout Warehouse at 29 Bell Street, Howick. Call 071 504 3101 or email hmtraining@outlook.com. Open Mon–Fri 5am–7pm, Sat 6–11am." | `/contact` meta | K | src/data/classes.ts (timetable, timetableNote) | QA 2026-11-29: `/contact` meta (24-hour times) |
| hero | Eyebrow "We're Here for You", H1 "Find Us. Train With Us."; bg Gym7 (stock) | `/contact` heading | K/R / X image | src/data/business.ts (address, directionsUrl, mapsSearchUrl) | QA 2026-11-29: `/contact#details` |
| details | Eyebrow "Get In Touch"; address / phone / email cards | `/contact#details` | K | src/data/business.ts (address, directionsUrl, mapsSearchUrl) | QA 2026-11-29: `/contact#details` |
| details | "Car Wash — Contact Vish" 082 094 3350, "29 Bell Street · Book in advance for best availability" | `/contact#details`, `/the-club#while-you-train` | K (I-17) | src/data/carwash.ts (+ contact.ts carWashContact) | QA 2026-11-29: `/contact#details`, `/the-club#car-wash` |
| hours card | Opening hours table | `/contact#hours` | K | src/data/hours.ts | QA 2026-11-29: `/contact#hours` |
| map | Google Maps iframe (placeholder pb), title "The Workout Warehouse — 29 Bell Street, Howick" | `/contact#map` (regenerate the embed) | R (I-16) | src/data/business.ts (address, directionsUrl, mapsSearchUrl) | QA 2026-11-29: `/contact#map` (click-to-load embed from the address) |
| map | "Open in Google Maps" → maps.google.com/?q=29+Bell+Street+Howick+KwaZulu-Natal | `/contact#map` | K | src/data/business.ts (address, directionsUrl, mapsSearchUrl) | QA 2026-11-29: `/contact#map` (verbatim URL) |
| socials | Eyebrow "Follow Along", H2 "Find Us Online", "Stay up to date with class changes, events, challenges, and all the latest from The Workout Warehouse." | `/contact#socials` | K | src/data/events.ts | QA 2026-11-29: `/contact#socials` |
| socials | Buttons Instagram / Facebook / Google Business | `/contact#socials` (no pill buttons) | R | src/data/socials.ts / reels.ts | QA 2026-11-29: `/contact#socials` (ruled list) |
| reels | Eyebrow "See Us In Action", H2 "Instagram Reels", "Catch a glimpse of what's happening at The Workout Warehouse." | `/contact#reels` | K | src/data/socials.ts / reels.ts | QA 2026-11-29: `/contact#reels` |
| reels | Reel embed DbZwTJ8sO0q (Hybrid Race promo, past) | `/contact#reels` | TBC (I-6) | src/data/events.ts (eventsCopy) | QA 2026-11-29: `/contact#reels` ("Hybrid Race · past event", click-to-load) |
| reels | Reel embed DC9po7hN9CB | `/contact#reels` | K | src/data/socials.ts / reels.ts | QA 2026-11-29: `/contact#reels` (click-to-load) |
| reels | Reel embed DTrxm50DJq3 | `/contact#reels` | K | src/data/socials.ts / reels.ts | QA 2026-11-29: `/contact#reels` (click-to-load) |
| (none) | Contact form, which did not exist | `/contact#form` net-new (endpoint TBC) | TBC | components/EnquiryForm.astro + src/pages/api/enquiry.ts (stub, 501) | QA 2026-11-29: `/contact#enquire`, `/membership#enquire`, `/#enquire` (end-to-end tested) |

## Facts found only in images / social

| Original location | Fact / content | Proposed new location | Status | Data file (single source) | Verified on page (QA) |
|---|---|---|---|---|---|
| Car wash prices.jpeg | Classes "Sedans / Hatchbacks" vs "SUVs / Bakkies / Taxis" | `/the-club#while-you-train` table headers | K (I-1) | src/data/carwash.ts (+ contact.ts carWashContact) | QA 2026-11-29: `/the-club#car-wash` table headers |
| Car wash prices.jpeg | Engine Wash R250 | `/the-club#while-you-train` | K | src/data/carwash.ts (+ contact.ts carWashContact) | QA 2026-11-29: `/the-club#car-wash` |
| Car wash prices.jpeg | Undercarriage Half R200 / Full R350 | `/the-club#while-you-train` | K | src/data/carwash.ts (+ contact.ts carWashContact) | QA 2026-11-29: `/the-club#car-wash` |
| Car wash prices.jpeg | Buff/Polish R350 | `/the-club#while-you-train` | K | src/data/carwash.ts (+ contact.ts carWashContact) | QA 2026-11-29: `/the-club#car-wash` ("Buff/ Polish") |
| Car wash prices.jpeg | Vehicle pickup CBD R20 / Ambers/Surrounds R40 | `/the-club#while-you-train` | K (spelling TBC) | src/data/carwash.ts (+ contact.ts carWashContact) | QA 2026-11-29: `/the-club#car-wash` (CBD R20, "Ambers/ Surrounds" R40) |
| Car wash prices.jpeg | Half Valet includes "Full House, Engine Wash and Upholstery" | `/the-club#while-you-train` | K | src/data/carwash.ts (+ contact.ts carWashContact) | QA 2026-11-29: `/the-club#car-wash` (R550 + includes line) |
| Car wash prices.jpeg | Full Valet includes "Full House. Engine Wash, Upholstery, Undercarriage & Buff/Polish" | `/the-club#while-you-train` | K | src/data/carwash.ts (+ contact.ts carWashContact) | QA 2026-11-29: `/the-club#car-wash` (R950 + includes line) |
| Car wash prices.jpeg | "Excessively dirty vehicles may occur a surcharge." (fix sic → "incur"? owner) | `/the-club#while-you-train` note | TBC | src/data/carwash.ts (+ contact.ts carWashContact) | QA 2026-11-29: `/the-club#car-wash` (sic kept) |
| Car wash prices.jpeg | "Please ensure all valuables are removed from your vehicle and indemnity is signed." | `/the-club#while-you-train` note | K | src/data/carwash.ts (+ contact.ts carWashContact) | QA 2026-11-29: `/the-club#car-wash` |
| Carwash1.jpeg (board) | Wash & Dry R70/R80 (conflicting list) | — owner decision | TBC (I-2) | src/data/carwash.ts (+ contact.ts carWashContact) | QA 2026-11-29: not shown (deliberately, P-29) |
| Fees.png | "+27 71 504 3101" international format | JSON-LD `telephone` | K | src/data/contact.ts | QA 2026-11-29: `/contact#details` ("From outside South Africa: +27 71 504 3101"), JSON-LD `+27715043101` |
| FB intro | "…private fitness studios, outdoor training section, bootcamp classes Rebounding and Zumba classes…" | `/the-club#story` source (rewrite) | TBC (I-4) | src/data/classes.ts (comingSoon) | QA 2026-11-29: n/a (source only; not quoted, I-4) |
| FB post 27 Nov 2026 | HYROX Johannesburg Mixed Doubles, trainer and member, 1 h 35 min | `/journal` or `/team` (only with consent) | TBC | not stored (personal data; consent needed) | QA 2026-11-29: not shown (personal data; consent needed) |
| Photos | Facility features: brick, mezzanine, lion mural, Grunt Zone, lifting platforms, Cybex machines, covered turf zone, 2 mirrored pine-floor studios, lounge, café counter | `/the-club#facilities`, `/training` copy | R (true-safe) | src/data/amenities.ts (fitChef, coffeeShop, fuelCopy) | QA 2026-11-29: `/training#floor` schedule of the room, `/the-club#story` |
| Photos | Partner brands: Fit Chef Studio, COLD AS DUCK, Terbodore, USN | — (name only with consent) | TBC (I-28) | src/data/photos.ts (+ heroFilm) | QA 2026-11-29: not named (P-36) |
| Photos | Café "REFUEL" smoothie menu (R50 items) | `/the-club#fuel` | TBC (I-29) | src/data/amenities.ts (fitChef, coffeeShop, fuelCopy) | QA 2026-11-29: not shown as text (menu visible in PL.09 photo only; P-33) |
| — | Team/staff names (badge "KYLE"; staff in polos) | `/team`: **no names, roles or qualifications exist in the original content** | TBC | src/data/staff.ts (placeholder slots only) | QA 2026-11-29: `/team` (three placeholder slots, noindex; P-27) |
| — | Privacy policy (none existed) | `/privacy` net-new | TBC | page content (to be approved) | QA 2026-11-29: `/privacy` (draft, noindex; P-7) |
