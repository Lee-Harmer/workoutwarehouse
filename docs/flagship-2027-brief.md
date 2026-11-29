# WORKOUT WAREHOUSE
## Digital Flagship 2027 — Creative Direction, Design System and Engineering Specification

(Verbatim copy of the client brief. Owner overrides are in docs/flagship-2027-plan.md and in the orchestrator instructions. They win where they conflict with this brief: all original content stays, placeholders are allowed, and events get their own section.)

### 01. Your role

Operate as a world-class digital creative studio combining the expertise of:

- An award-winning creative director.
- A luxury brand strategist.
- An editorial graphic designer.
- An architectural photographer.
- A senior UX and conversion specialist.
- A senior frontend engineer.
- An accessibility and performance engineer.

If the development environment supports independent subagents, assign separate creative design and engineering agents. Have them develop competing approaches, critique one another's proposals, and consolidate the strongest decisions before implementation.

Do not approach this project as an ordinary gym website.

The ambition is to create an internationally competitive digital flagship with the visual quality of an award-worthy luxury lifestyle, architecture and hospitality website.

Originality, restraint, usability and execution are equally important.

### 02. Project objective

Design and develop an exceptional website for Workout Warehouse, a premium fitness brand.

The website must communicate an elevated approach to movement, strength, recovery, wellbeing and personal development.

The digital experience must make visitors desire the physical experience of being inside Workout Warehouse.

The brand must feel exclusive through quality, attention to detail and atmosphere, rather than through intimidation or artificial scarcity.

The website must be beautiful enough to establish a strong first impression and practical enough to convert visitors into prospective members.

### 03. Primary creative concept

**THE ART OF STRENGTH.**

Secondary creative expression:

**The beauty of balance.**

Build the entire visual language around two complementary forces.

The industrial:
- Steel
- Concrete
- Structural geometry
- Precision
- Strength
- Movement
- Discipline

The human:
- Natural timber
- Warm light
- Greenery
- Connection
- Recovery
- Stillness
- Wellbeing

Use the supplied photograph as the primary material and colour reference.

The photograph combines industrial charcoal walls, exposed steel beams, warm natural timber, an illuminated sauna, concrete flooring and greenery.

Translate these physical materials into a sophisticated digital design system.

Do not simply copy the photograph's colours. Interpret their relationships, contrasts, temperatures and emotional qualities.

### 04. Creative benchmarks

Draw inspiration from the architectural sophistication of Third Space London, the wellness positioning of Remedy Place, the restraint of Aesop, the editorial presentation of contemporary design publications and the atmosphere of luxury boutique hospitality.

Do not reproduce any existing website layout, wording, branding, imagery or distinctive proprietary elements.

Workout Warehouse must establish its own visual identity.

The site should feel:
- Architectural.
- Cinematic.
- Editorial.
- Tactile.
- Sophisticated.
- Confident.
- Warm.
- Timeless.
- Immersive.
- Human.

### 05. Non-negotiable design principles

Design the website as a composition, not a collection of components.

Every section must contribute to the emotional journey.

Use negative space intentionally.

Establish strong typography hierarchy.

Create contrast through scale, texture, colour temperature and alignment rather than decorative clutter.

Luxury must be communicated through restraint.

Strong photography must carry the visual experience.

The design must never resemble a generic fitness template, SaaS landing page, bodybuilding supplement brand or AI-generated website.

Avoid predictable card grids, excessive rounded corners, neon colours, purple gradients, glassmorphism, unnecessary icon collections, oversized pill buttons and repetitive section layouts.

Do not add an effect simply because it is technically possible.

### 06. Global colour system

Implement semantic CSS design tokens.

```css
:root {
  --color-forged-black: #13171B;
  --color-gunmetal: #20272B;
  --color-limestone: #F1E8DB;
  --color-smoked-oak: #D1A579;
  --color-ember: #F0A55B;
  --color-moss: #66715C;
  --color-weathered-stone: #B8B0A4;
  --color-structural-steel: #384147;

  --background-primary: var(--color-forged-black);
  --background-secondary: var(--color-gunmetal);
  --background-editorial: var(--color-limestone);

  --text-primary: var(--color-limestone);
  --text-secondary: var(--color-weathered-stone);
  --text-on-light: var(--color-forged-black);
  --accent-primary: var(--color-smoked-oak);
  --accent-secondary: var(--color-ember);

  --border-subtle: var(--color-structural-steel);
}
```

Forged Black is the dominant architectural background.

Gunmetal introduces subtle surface separation without making sections look disconnected.

Natural Limestone introduces warmth, openness and editorial contrast.

Smoked Oak is the signature brand accent and primary conversion colour.

Ember should be used for limited lighting effects and selected highlights.

Botanical Moss should appear selectively in decorative wellness contexts.

Weathered Stone is the supporting text colour on dark backgrounds.

Do not use low-contrast decorative colours for essential text, focus indicators or functional control boundaries.

Use approximately 65–75% dark surfaces, 15–25% warm light surfaces and limited accent colours.

These proportions are directional rather than rigid.

### 07. Typography system

Use three complementary typefaces:

**Archivo Variable:** Primary display typography.

**Instrument Serif:** Selective editorial and emotional typography.

**Manrope:** Body copy, navigation, forms and interface typography.

Self-host properly licensed, optimised WOFF2 font files.

Include suitable fallback font stacks and use font-display: swap.

Use Archivo's native width and weight axes rather than applying CSS transforms to distort letters.

Suggested typography tokens:

```css
:root {
  --font-display: "Archivo", Arial, sans-serif;
  --font-editorial: "Instrument Serif", Georgia, serif;
  --font-body: "Manrope", Arial, sans-serif;

  --type-hero: clamp(3rem, 9vw, 10rem);
  --type-display: clamp(2.75rem, 6.5vw, 7.5rem);
  --type-h2: clamp(2.25rem, 4.5vw, 4.75rem);
  --type-h3: clamp(1.5rem, 2.5vw, 2.5rem);
  --type-body: clamp(1rem, 1.15vw, 1.125rem);
  --type-label: 0.75rem;
}
```

Display typography:
- Weight: approximately 650–800.
- Width axis: approximately 75–90, depending on composition.
- Tight but visually inspected tracking.
- Line height: approximately 0.9–1.05.
- Use uppercase selectively for high-impact statements.

Editorial typography:
- Normal or italic Instrument Serif.
- Use for emotional contrast and short expressive statements.
- Never use for lengthy paragraphs or navigation.
- Avoid excessive repetition.

Body typography:
- Weight 400–500.
- Line height 1.6–1.8.
- Comfortable reading width.
- Use sentence case for natural communication.

Small architectural labels:
- Weight 600–700.
- Letter spacing approximately 0.14–0.2em.
- Use numbered chapters and descriptive section identifiers.

Test all headline compositions on real mobile viewport widths. Never sacrifice readability to preserve a desktop composition.

### 08. Layout architecture

Use a responsive 12-column desktop grid, 8-column tablet grid and 4-column mobile grid.

Set the maximum interior content width to approximately 1600px.

Allow immersive photography and video to extend to the viewport edges.

Use fluid horizontal page margins:

```css
--page-gutter: clamp(1.25rem, 5vw, 6rem);
--section-space: clamp(4.5rem, 10vw, 10rem);
```

Use an 8px-derived spacing system.

The visual composition should alternate between:
- Full-width immersive media.
- Asymmetrical split layouts.
- Oversized editorial statements.
- Architectural image compositions.
- Restrained informational sections.
- Moments of generous negative space.

Avoid repeating the same two-column or three-card structure throughout the website.

Use intentional asymmetry on desktop while maintaining a logical and readable mobile document flow.

### 09. Signature visual device: The Warehouse Frame

Develop an understated architectural framing system inspired by the exposed structural beams of the facility.

The frame may incorporate:
- Thin steel-toned rules.
- Subtle corner brackets.
- Numbered chapter labels.
- Carefully aligned vertical and horizontal lines.
- Small amber or oak highlights.

The frame should feel engineered, not decorative.

Use it selectively around important photography, architectural feature sections, editorial statements and membership features.

Do not surround every component with borders.

The Warehouse Frame should become a recognisable element of the brand's digital identity.

### 10. Surface textures and atmosphere

The digital experience should feel tactile.

Introduce optional subtle visual textures:
- Fine concrete grain.
- Matte industrial surfaces.
- Natural timber detail through photography.
- Warm directional light.
- Very restrained film grain.

Use textures at low visual intensity and never behind text where readability would be compromised.

Avoid obvious repeating texture patterns.

Prefer optimised static assets or lightweight CSS treatments over continuously animated noise or shader effects.

### 11. Navigation

Create a minimal, confident navigation system.

Desktop navigation should contain:
- Brand identity.
- The Club.
- Training.
- Recovery.
- Membership.
- A prominent enquiry or join CTA.

Include additional relevant links in the footer.

The navigation may begin transparent over the hero, provided text remains readable, and transition to a solid Forged Black background during scrolling.

Use accessible keyboard navigation, visible focus states and clear active page indicators.

The mobile navigation should be beautifully designed, easy to dismiss, keyboard accessible and immediately understandable.

Do not hide essential information behind experimental navigation patterns.

### 12. Website architecture

Create separate, independently routable pages.

Recommended routes:

- `/` — Home
- `/the-club` — Brand story and facility overview
- `/training` — Confirmed training services
- `/recovery` — Confirmed recovery facilities
- `/membership` — Membership information and enquiries
- `/team` — Confirmed trainers and staff
- `/contact` — Contact details, opening hours and location
- `/privacy` — Approved privacy policy

Optional routes, only when corresponding services and content are confirmed:

- `/classes`
- `/timetable`
- `/personal-training`
- `/journal`
- `/book-a-tour`

Every primary page must have its own visual composition, semantic structure, metadata and relevant conversion pathway.

Do not publish empty or thin pages solely to make the site feel larger.

### 13. Homepage: complete creative direction

#### Section A — The arrival

Create a cinematic hero that establishes the physical and emotional atmosphere of Workout Warehouse.

Use full-width architectural photography or a carefully edited short video of the actual facility.

Suggested composition:
- Transparent navigation above the imagery.
- Left-aligned oversized display typography.
- Carefully framed photographic subject on the opposite side.
- Restrained text overlay for readability.
- Small architectural chapter identifier.
- One primary CTA and one secondary CTA.

Suggested copy:

Small label: WORKOUT WAREHOUSE / FITNESS & WELLBEING
Main headline: THE ART OF STRENGTH.
Editorial supporting line: The beauty of balance.
Description: A space to move with purpose, recover with intention and become more.
Primary CTA: Explore the Club
Secondary CTA: Discover Membership

Use a viewport-responsive hero height without forcing all content into a fixed-height container.

The headline and CTAs must appear immediately. Do not delay access behind an animation or loading screen.

#### Section B — The philosophy

Transition from the dark hero into a Natural Limestone editorial section.

Create a spacious asymmetrical layout.

Suggested heading: MORE THAN THE WORKOUT.
Editorial phrase: It's how you live.

Introduce the philosophy of training and wellbeing in a few meaningful sentences.

Include a large documentary-style image that contrasts with the hero.

Avoid generic fitness motivational language.

#### Section C — The work

Return to a darker architectural atmosphere.

Showcase the actual training environment using large immersive photography.

Suggested heading: STRENGTH IN MOTION.

Use photographs of equipment, spaces and people training naturally.

Create distinct visual compositions for confirmed training offerings.

Use two or three large editorial features rather than a collection of small generic service cards.

Provide clear links to the Training page.

#### Section D — The space

Develop an architectural gallery that feels like a tour of a beautifully designed building.

Show the visitor:
- The arrival experience.
- The facility's actual interiors.
- Confirmed training areas.
- Materials and textures.
- Equipment details.
- Confirmed recovery facilities.

Use a mixture of wide architectural photography, vertical portraits and intimate detail shots.

Add subtle chapter identifiers and image captions where useful.

Allow galleries to be navigated with touch, keyboard and accessible controls.

Avoid automatic carousels.

#### Section E — The reset

Create a distinct change of visual temperature.

Use the supplied sauna reference as the inspiration for warm timber tones, amber light, dark surroundings and natural textures.

Suggested headline: THE POWER OF STILLNESS.
Supporting phrase: Recovery has its own strength.

Showcase only confirmed recovery offerings.

Use slower visual pacing, softer typography and more generous spacing.

The section should feel like entering a quieter room after training.

Do not make unsupported medical, therapeutic or performance claims.

#### Section F — The people

Humanise the facility.

Use authentic photographs of members and staff, with appropriate consent.

Show moments of concentration, encouragement, effort and connection.

Suggested heading: GOOD ENERGY. SHARED.

Avoid presenting fitness as an intimidating pursuit reserved for elite athletes.

Use genuine member testimonials only when supplied and approved.

Do not fabricate reviews, ratings, membership figures or results.

#### Section G — Membership

Create a sophisticated but highly usable membership section.

Suggested headline: MAKE THIS YOUR SPACE.

Communicate confirmed membership options, benefits and next steps.

Where prices have been supplied, present them transparently.

Where prices have not been supplied, provide a clear membership enquiry pathway.

Do not create fictional pricing tiers or artificial urgency.

Include a strong CTA such as "Discover Membership" or "Arrange a Visit". Use the visit CTA only if visits can actually be arranged.

#### Section H — The final impression

Conclude with a strong visual statement.

Suggested heading: BUILT WITH PURPOSE. / MADE FOR MORE.

Use an immersive full-width photograph, warm accent typography and one clear conversion action.

Make the closing section feel like the end of a brand film.

#### Section I — Footer

Build a spacious editorial footer rather than a dense collection of links.

Include: brand identity, short brand statement, confirmed contact information, opening hours, navigation, social links, privacy information, membership CTA.

Consider an oversized typographic Workout Warehouse wordmark as a visual closing device, provided it does not compromise responsiveness.

### 14. Art direction and photography

Photography is a primary design asset, not filler.

Use the actual facility wherever possible.

Establish a consistent visual grading system: deep charcoal shadows, warm amber highlights, natural skin tones, restrained saturation, rich timber colours, realistic contrast, visible architectural details.

Do not apply excessive orange filters or crush shadows until equipment becomes invisible.

Required photography categories:
- Architecture: wide interior photographs showing spatial proportions, exposed beams and facility layout.
- Training: authentic photographs of real people exercising with controlled, natural movement.
- Details: close-ups of equipment, steel, timber, lighting, handles and tactile surfaces.
- Recovery: warm, calm photographs of confirmed recovery facilities.
- Community: natural interactions between staff and members.
- Portraits: consistent editorial portraits of confirmed team members.

Recommended image ratios: Hero 16:9 or wider. Architectural 3:2. Editorial portraits 4:5. Detail 1:1 or 4:5. Mobile hero alternative: portrait-oriented.

Provide desktop and mobile crop compositions instead of relying on arbitrary centre cropping.

Do not present AI-generated facilities or stock photographs as representations of the real gym.

During development, clearly identify placeholder images and replace them before publication.

### 15. Hero video direction

If suitable footage is available, create a short cinematic hero film.

Suggested sequence: architectural wide shot; detail of steel or equipment; controlled athletic movement; a human moment; warm sauna or recovery lighting; return to an architectural frame.

Keep the video approximately 8–15 seconds where practical. The loop should feel seamless. Use muted playback by default, with no autoplay audio. Provide an accessible pause control. Load a high-quality poster immediately. Disable automatic playback for reduced-motion preferences and consider static imagery for mobile devices or constrained connections. Never make the hero depend on video successfully loading.

### 16. Motion design system

Motion must feel controlled, architectural and purposeful: precision, weight, calmness.

```css
--motion-fast: 180ms;
--motion-normal: 320ms;
--motion-reveal: 650ms;
--motion-cinematic: 900ms;
--ease-premium: cubic-bezier(0.22, 1, 0.36, 1);
```

Implement selected motion treatments: restrained headline entrance reveals, gentle image masking, subtle depth shifts on selected photography, animated directional arrows, smooth navigation background transitions, understated image zoom on desktop hover, controlled staggered reveals.

Keep semantic content available immediately, even when JavaScript or animation fails.

Avoid: scroll hijacking, forced horizontal scrolling, excessive pinned sections, continuous motion across every section, custom cursors that replace the native pointer, introductory loading screens, aggressive magnetic buttons, unnecessary WebGL scenes, motion that delays user interaction.

Respect `prefers-reduced-motion` throughout the website. Use CSS for straightforward transitions and introduce animation libraries only when they materially improve a specific experience.

### 17. Component design

Buttons: predominantly rectangular with a restrained 2–4px corner radius. Primary: Smoked Oak background with Forged Black text. Secondary: transparent background with a sufficiently contrasting border and readable text. Use a subtle directional arrow where appropriate. Provide distinct hover, focus, active, disabled and loading states.

Forms: minimal visible fields, persistent labels, clear validation, accessible error messages and appropriate input types. Do not use placeholder text as the only label.

Feature components: prefer image-led editorial features with meaningful content.

Icons: consistent, restrained line icons only when they improve comprehension.

Dividers: subtle structural rules to support alignment and visual rhythm. Do not confuse decorative borders with functional controls.

### 18. Membership conversion experience

The site must make membership enquiry exceptionally straightforward.

Primary journey: Homepage → Explore the facility → Membership information → Enquiry.
Alternative journey: Homepage → Membership → Direct contact or enquiry.

Where operationally supported, offer a visit booking or WhatsApp contact pathway.

Short initial enquiry form: name, preferred contact method, email or telephone number, optional message, required privacy acknowledgement where applicable. Do not require unnecessary personal information.

Implement server-side validation, spam protection and clear success or failure states. Never display a successful submission unless the enquiry has actually been accepted. Provide a useful fallback contact method when submission fails. Track meaningful conversion events without collecting unnecessary personal information.

### 19. Responsive experience

Treat mobile as a distinct design experience, not a compressed desktop version.

Design and inspect layouts at approximately 320, 375, 390, 430, 768, 1024, 1440 and 1920px.

Ensure: intentional mobile image crops, no unintended horizontal overflow, comfortable typography, readable hero content, generous touch targets, logical section ordering, accessible mobile navigation, no CTA hidden behind sticky UI, fast initial rendering.

Use touch-friendly galleries and avoid interactions that depend exclusively on hover. The mobile version should feel as premium and considered as desktop.

### 20. Engineering architecture

Inspect the existing repository before choosing frameworks or dependencies. If starting from an empty repository, select a modern, maintainable, TypeScript-based architecture appropriate for a content-driven marketing website. Astro is a strong candidate for a largely static marketing site. Next.js is an appropriate alternative if the project genuinely requires React-based application functionality or server-side features. Do not introduce unnecessary client-side rendering. Prefer statically generated or server-rendered semantic HTML.

Use: a reusable design-token system, modular components, type-safe content structures, shared layouts, reusable SEO metadata utilities, accessible interaction primitives, predictable asset organisation, minimal necessary dependencies.

Keep confirmed business information separate from the presentation layer. Create reusable content models for: business details, membership offerings, training services, recovery facilities, staff, opening hours, contact methods, testimonials, photography metadata. Avoid hardcoded duplicated business information across pages.

If deployment will be on Cloudflare, ensure the selected framework, form handling and build configuration are compatible with the intended hosting environment.

### 21. Performance requirements

Visual quality must never excuse poor performance.

Targets: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 (75th percentile of real users once field data exists). Lighthouse is a lab diagnostic, not proof. Aim for mobile Lighthouse performance ≥ 95 on representative pages where practical, accessibility 100 where possible, best practices and SEO ≥ 95.

Implement: responsive image sources, AVIF or WebP where appropriate, explicit image dimensions and aspect ratios, immediate discovery of the critical hero image, lazy loading for below-the-fold media, font subsetting where appropriate, minimal critical JavaScript, deferred nonessential scripts, efficient caching, limited animation dependencies, static fallbacks for enhanced media.

Initial mobile budget (to test and refine): ~100KB compressed first-load JS, ~250KB critical hero imagery, ~150KB total initial font downloads. Do not sacrifice the quality of a key image merely to reach an arbitrary file size.

### 22. Accessibility

Target WCAG 2.2 AA across the complete website: semantic heading hierarchy, keyboard-accessible interactions, visible focus indicators, sufficient text and UI contrast, meaningful alt text, proper form labels, accessible validation, reduced-motion support, pause controls for moving media, logical tab order, accessible galleries and dialogs, adequate touch target sizes, correct focus management, a skip-to-content link.

Use automated accessibility tools and manual keyboard testing. Do not treat a perfect automated score as proof of full compliance.

### 23. SEO and discoverability

Implement: unique page titles, unique meta descriptions, semantic headings, clean URLs, canonical tags, XML sitemap, robots.txt, Open Graph metadata, descriptive alt text, internal links between related pages, appropriate structured data based on confirmed business details (consider HealthClub or LocalBusiness).

Support future local SEO based on the verified location. Do not invent addresses, operating hours, services, reviews or geographic keywords. Implement Google Search Console and analytics only using authorised accounts and configuration.

### 24. Privacy and security

Apply privacy-conscious design. For South African deployment, account for POPIA and obtain approved privacy content. Use HTTPS. Keep secrets server-side. Protect public enquiry endpoints against spam and abuse. Do not expose unnecessary personal information. Obtain permissions for member photography, testimonials and analytics. Use consent management where legally or technically required.

### 25. Brand voice

Confident, clear, restrained. Concise statements with genuine meaning.

Approved language: The art of strength. The beauty of balance. Strength in motion. The power of stillness. Built with purpose. Made for more. Make this your space. Move with intention.

Do not write: Unlock your potential. Embark on your fitness journey. Unleash the beast. No pain, no gain. Crush your goals. Revolutionary fitness experience. State-of-the-art equipment (unless verified and meaningful).

Use natural South African English spelling where appropriate.

### 26. Development workflow

Do not immediately generate a complete website without examining the visual direction.

Phase 1, creative exploration: three distinct homepage directions:
- A. Industrial Editorial: strong architectural typography, asymmetrical compositions and highly refined dark surfaces.
- B. Cinematic Hospitality: immersive photography, elegant editorial serif accents and a warmer emotional atmosphere.
- C. Architectural Performance: precision-driven grid systems, structural details and a bold, athletic identity.

Evaluate each against originality, luxury perception, brand alignment, mobile usability, accessibility, conversion clarity, performance and implementation maintainability. Select the strongest direction or combine complementary elements without creating visual inconsistency.

Phase 2, design system: tokens, typography, buttons, navigation, spacing, image treatments, motion rules and reusable layout primitives.

Phase 3, homepage prototype: build the complete homepage, capture desktop and mobile screenshots, critique it as a luxury creative director and a demanding frontend architect (generic sections, unnecessary effects, weak typography, visual repetition, conversion problems), then refine.

Phase 4, remaining pages: each route uses the shared system with its own editorial composition.

Phase 5, integration: forms, contact channels, analytics, SEO and business integrations.

Phase 6, QA: pages, links, forms, viewport widths, animations, keyboard interactions and failure states. Run accessibility and performance audits. Fix significant issues before declaring completion.

### 27. Creative review questions

Does this look like a luxury fitness brand or a gym template? Does the design reflect the physical materials in the reference photograph? Does every section have a clear visual purpose? Is there enough contrast between strength and stillness? Is the typography distinctive? Is it still impressive on mobile? Are we relying too heavily on cards or animation? Would a prospective member know exactly what to do next? Would removing an element make the design stronger? Is every visible business claim accurate? If an answer reveals a weakness, improve the design rather than defending the first implementation.

### 28. Acceptance criteria

The site is acceptable only when:
- It has an original, cohesive identity.
- The reference photograph's qualities are recognisable.
- The homepage is immediately premium.
- Every approved page is individually designed and routable.
- Mobile and desktop are equally polished.
- Membership enquiries are functional.
- Content is accurate and approved.
- Images are optimised and licensed.
- Navigation and forms are accessible.
- Animations are purposeful and optional.
- Performance is tested and documented.
- SEO foundations are in place.
- There are no broken links or fictional content.
- No generic template styling dominates.

### 29. Final instruction

Create a website with atmosphere, depth, identity and emotional impact. Make the visitor feel the contrast between steel and timber, movement and stillness, discipline and recovery. Create an experience that feels like physically entering Workout Warehouse. Every detail matters.
