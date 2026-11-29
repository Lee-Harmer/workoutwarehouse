# Design direction — Workout Warehouse Digital Flagship 2027

Status: chosen by the creative director after the Phase 1 pitch (brief §26). This document is the binding art direction for every page.

## 1. The pitch

Three static homepage prototypes were built in parallel, each with the brief's tokens, fonts and real photographs, then judged by an independent jury (a creative director and a frontend architect who saw none of the designers' reasoning).

| Direction | Idea | Jury average (8 criteria of §26) |
|---|---|---|
| A — Industrial Editorial | The page as an architect's section drawing: lettered chapters A–I, dimension-line captions, schedule-style pricing | 6.6 |
| B — Cinematic Hospitality | The club as a run of rooms in a boutique hotel: sauna-led hero, serif "stillness" room on warm umber, a "lintel" frame with one amber light | 6.9 |
| C — Architectural Performance | A set of numbered sheets and plates: datum rule with 12 column ticks, "Sheet 03 / 09", "PL. 05" captions, timetable and tariff as true tables | 7.3 |

Prototypes and screenshots (scratchpad, not in the repo):
`/private/tmp/claude-501/-Users-richardbromilow-Desktop-dev-workoutwarehouse/4208c43e-b0cd-4c25-8a8e-dec403968e9e/scratchpad/flagship/directions/{a,b,c}/` — `index.html`, `hero-1440.png`, `hero-390.png`, `shot-1440.png`, `shot-390.png`.

## 2. Decision: "The Drawing Set" — C's system, B's warmth, A's best moments

No single prototype was good enough. C has the only authored system (it looks least like a template), B has the only true change of temperature (it reads most like hospitality), A has the boldest single image and the best sign-off. The final direction is a precise synthesis, not a blend of everything.

**The idea.** The website is the drawing set of a building you want to be inside. Steel-cool, measured and numbered where the work happens; warm, serif and unhurried where the recovery happens. The contrast between the two registers is the brand: the art of strength, the beauty of balance.

### What we take

- **From C:** the datum rule (chapter number, label, steel rule with 12 column ticks, sheet counter), plate captions ("PL. 05 — Far-infrared sauna"), the timetable as a real table with oak marks, the tariff-style rate card, the pause control and poster handling.
- **From B:** the mobile hero (the lit sauna, full-bleed, fading into the headline), the Reset set in large Instrument Serif on a warm umber ground, italic serif numerals for the three training features, the single amber "lamp" on the frame.
- **From A:** the offset "It's how you live." line, alternating asymmetrical training features, the full-bleed 15 kg detail as the closing image, the hours/address strip under the hero, the drawing sign-off in the footer.

### What we fix (weaknesses the jury found in all three)

1. **The bracket was on everything.** Corner brackets and the amber lamp are now reserved for three or four hero-level plates per page. Other photographs sit plain, with a plate caption only.
2. **Every photo had the same 4:5 box.** Each page mixes plate formats: tall portrait, 3:2 landscape, square detail, one full-bleed moment. Crops are art-directed per breakpoint.
3. **Ungraded photographs fought the palette.** One grade for every image: lifted charcoal shadows, warm highlights, greens and yellows tamed, natural skin.
4. **A formula under every heading.** The italic serif line appears at most once per section and not in every section.
5. **Repetition.** The timetable, the R250 add-on and "Discover Membership" each appear once on the homepage.
6. **Invisible footer wordmark, no enquiry path on the homepage.** The wordmark is set Gunmetal-on-Forged-Black at full width and is legible. The membership section carries the enquiry form.
7. **Template furniture** (tag chips, boxed promo banners, orange placeholder chips) is removed. Events are set as a ruled line of type.

## 3. The system

### Warehouse Frame

Three parts, used with discipline:

1. **Datum** — opens each chapter: small ember square, two-digit chapter number, label in wide Archivo, a 1px steel rule carrying 12 column ticks, and the sheet counter at the right ("Sheet 03 / 09"). On mobile the ticks drop to 4.
2. **Plate** — any photograph. Caption below in the label style: `PL. 05` in oak, then a plain description. Placeholder imagery is disclosed here, quietly ("PL. 00 — Film, placeholder footage").
3. **Beam ends** — two opposing oak corner brackets plus, on the most important plate of a page, one amber lamp on the top rule. Maximum three or four per page.

### Typography

- Archivo Variable with both axes. Display: weight 700–800, width 78–85, uppercase, tracking −0.02em, line-height 0.92–1.0. Labels: weight 600–700, width 110–125, uppercase, 0.16em tracking, 12px. The contrast between condensed display and wide labels is the typographic signature.
- Instrument Serif: italic for one emotional line per section at most; roman at display size only in the Reset and on /recovery.
- Manrope 400–500 for body, navigation and forms.

### Colour temperature map

Forged Black is the default. Limestone marks editorial pauses (philosophy, people, journal reading). Gunmetal separates the gallery. A warm umber (#1F1814 to #2A1E16, derived from Smoked Oak over Forged Black) is used only for the Reset and /recovery. Ember is light, never fill: lamp dots, datum squares, timetable marks. Moss appears only in wellness contexts.

### Hero

- **Desktop (≥ 1024px, motion allowed, no Save-Data):** headline and CTAs left on Forged Black; on the right a tall film plate, bleeding to the top and right edge, plays a 10-second loop of the supplied footage cropped to portrait. The footage is never shown full-bleed or upscaled, and its caption discloses that it is placeholder film. Pause control on the plate.
- **Mobile, reduced motion, Save-Data:** no video is requested. The real sauna photograph fills the plate (mobile: full-bleed behind the headline, fading to black).
- A strip under the hero carries hours and address.

### Motion

CSS only. Headline line-reveal and image mask at 650ms with `--ease-premium`, a restrained stagger, hover zoom on desktop plates, nav background transition. Content is visible without JavaScript; everything is disabled under `prefers-reduced-motion`.

### Components

Rectangular buttons, 2px radius; primary Smoked Oak on Forged Black, secondary 1px limestone-toned border. Ruled lists and tables instead of cards. Gallery: scroll-snap track with arrow buttons, counter and keyboard support, no autoplay.

## 4. Homepage, section by section

| § | Section | Ground | Composition |
|---|---|---|---|
| A | The arrival | Forged Black | Split hero described above; hours/address strip |
| B | The philosophy | Limestone | Headline top-left, "It's how you live." offset right, one large documentary plate bleeding to the left edge, short body, link to The Club |
| C | The work | Forged Black | Three alternating features (gym floor, studios, outdoors) with italic numerals i–iii, different plate formats, one link to the timetable on /training |
| D | The space | Gunmetal | A walk-through in plan order (arrival → floor → studios → yard → coffee → recovery), mixed plate widths, scroll-snap, arrows, counter |
| E | The reset | Umber | Centred serif headline, sauna and plunge at native size, R250 add-on once, link to /recovery. Slower, quieter |
| F | The people | Limestone | Community photographs at modest size, the three original Google reviews verbatim with attribution, ONE-80 as a ruled line of type linking to /training#events |
| G | Membership | Forged Black | Tariff-style rate card with every headline price, link to /membership, short enquiry form with honest states |
| H | The final impression | Photograph | The 15 kg detail full-bleed (within native quality), "Built with purpose. Made for more.", one CTA |
| I | Footer | Forged Black | Visit block, hours, navigation, socials, privacy, Leechify credit, legible full-width wordmark, drawing sign-off |

## 5. Why this direction

- It gives the brand a device no competitor has (sheets, plates, datum), drawn from the building itself, so it will survive the arrival of professional photography.
- It respects what we actually have: 1080px portraits become deliberate plates rather than stretched backgrounds.
- It makes the strength/stillness contrast visible in type, colour and pace, which is the brief's core idea.
- It converts: prices are shown as a rate card, with the enquiry form and phone number beside them.
