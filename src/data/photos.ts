import type { ImageMetadata } from 'astro';
import heroPoster from '../assets/film/hero-poster.jpg';

/**
 * Photo registry. Every image used on the site is registered here once, with its alt text,
 * focal point, native size, provenance and consent notes. Masters are produced by
 * `npm run grade` (scripts/grade-photos.mjs) — never edit them by hand.
 *
 * Usage:  <Plate photo={photos.saunaEmpty} … />
 */
export interface Photo {
  src: ImageMetadata;
  alt: string;
  /** CSS object-position, e.g. "62% 62%". */
  focal: string;
  /** Stock imagery — must never depict the facility. */
  stock: boolean;
  /** Stand-in imagery that must be replaced before launch. */
  placeholder: boolean;
  /** Original file name (repo root or Drive). */
  origin: string;
  /** Credit / consent / brand note. */
  credit: string;
}

const g = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.jpg', { eager: true });
const img = (name: string): ImageMetadata => {
  const m = g[`../assets/photos/${name}.jpg`];
  if (!m) throw new Error(`Missing graded photo: ${name}.jpg — run npm run grade`);
  return m.default;
};

const OWNER = 'Owner photograph (The Workout Warehouse).';
const PEOPLE = 'Identifiable people — owner to confirm consent before marketing use.';

function p(name: string, alt: string, focal: string, origin: string, credit = OWNER, extra: Partial<Photo> = {}): Photo {
  return { src: img(name), alt, focal, origin, credit, stock: false, placeholder: false, ...extra };
}

export const photos = {
  // ── Recovery ──────────────────────────────────────────────────────────
  saunaEmpty: p('recovery-sauna-empty', 'The far-infrared sauna in the Recovery Zone, glowing amber among palms and monstera against a charcoal block wall', '62% 58%', 'Drive FB_9822996'),
  saunaMembers: p('recovery-sauna-members', 'Two members relaxing in the far-infrared sauna at The Workout Warehouse Recovery Zone', '45% 55%', 'Recovery zone1.jpeg', `${OWNER} ${PEOPLE}`),
  saunaCorner: p('recovery-sauna-corner', 'The far-infrared sauna in the Recovery Zone, softly lit and surrounded by plants', '60% 60%', 'Recovery Zone2.jpeg'),
  plungeEmpty: p('recovery-plunge-empty', 'The cold plunge bath and its timber step against exposed red brick, a potted plant beside it', '45% 55%', 'Drive FB_9828889', `${OWNER} Tub maker's brand visible.`),
  plungeMember: p('recovery-plunge-member', 'A member smiling in the cold plunge bath against red brick', '65% 45%', 'Recovery Zone3.jpeg', `${OWNER} ${PEOPLE} Tub maker's brand visible.`),

  // ── Details ───────────────────────────────────────────────────────────
  medicineBall: p('detail-medicine-ball-15kg', 'A 15 kg medicine ball racked on steel, bolts and timber in soft focus around it', '62% 50%', 'Drive FB_9941203'),
  wallBalls: p('detail-wall-balls', 'Wall balls, slam balls and sandbags racked against red brick', '50% 45%', 'Drive FB_9943098'),
  hexDumbbells: p('detail-hex-dumbbells', 'A diagonal row of hex dumbbells on the rack, shallow focus', '40% 45%', 'Drive FB_9944812'),
  plateRacks: p('floor-plate-racks', 'Weight plates and barbells racked on the gym floor, dumbbells against brick behind', '70% 50%', 'Drive FB_9937252', `${OWNER} Equipment brand on plates.`),

  // ── Gym floor ─────────────────────────────────────────────────────────
  deadliftSetup: p('floor-deadlift-setup', 'A member sets up a heavy deadlift on the lifting platform beneath the Grunt Zone stairs', '42% 45%', 'Drive FB_9655379', `${OWNER} ${PEOPLE}`),
  deadliftLockout: p('floor-deadlift-lockout', 'A member locks out a deadlift on the platform below the mezzanine', '50% 45%', 'Drive FB_9897901', `${OWNER} ${PEOPLE}`),
  rowMural: p('floor-row-mural', 'A member rows a dumbbell in front of the Warehouse lion mural', '40% 40%', 'Drive FB_9902388', `${OWNER} ${PEOPLE}`),
  latPulldown: p('floor-lat-pulldown', 'A member works the lat pulldown at the cable station, brick and mezzanine behind', '40% 55%', 'Drive FB_9896232', `${OWNER} ${PEOPLE}`),
  cableRow: p('floor-cable-row', 'A seated cable row at the cable tower, the mural and Grunt Zone sign behind', '65% 65%', 'Drive FB_9904510', `${OWNER} ${PEOPLE}`),
  hipMachine: p('floor-hip-machine-lounge', "A member trains on a hip machine with the members' lounge behind", '55% 40%', 'Drive FB_9658816', `${OWNER} ${PEOPLE} Sponsor boards visible.`),
  legExtension: p('floor-leg-extension', 'A member on the leg extension among selectorised machines', '25% 50%', 'Drive FB_9939308', `${OWNER} ${PEOPLE} Machine brand visible.`),
  pushupLine: p('floor-pushup-line', 'A line of members holding push-ups on the gym floor', '50% 60%', 'Drive FB_9660905', `${OWNER} ${PEOPLE} Low resolution (928px).`),
  coachesMural: p('floor-coaches-mural', 'Two Workout Warehouse coaches on the main gym floor under the mural and mezzanine', '50% 45%', 'Drive 20251210_081215', `${OWNER} ${PEOPLE} Do not caption names or roles.`),

  // ── Outdoor ───────────────────────────────────────────────────────────
  weightedPlank: p('outdoor-weighted-plank', 'A member holds a weighted plank on the turf', '40% 45%', 'Drive FB_9935437', `${OWNER} ${PEOPLE}`),
  bootcampWide: p('outdoor-bootcamp-wide', 'Bootcamp under way in the covered outdoor training area: deadlifts, slam balls and an assault bike on the turf', '45% 55%', 'Drive bootcamp 20260918_082927', `${OWNER} ${PEOPLE} Casual phone photograph.`),
  bootcampCoach: p('outdoor-bootcamp-coach', 'A coach leads bootcamp on the turf of the covered outdoor training area', '45% 55%', 'Drive bootcamp 20260918_082958', `${OWNER} ${PEOPLE} Casual phone photograph.`),
  bootcampDeadlift: p('outdoor-bootcamp-deadlift', 'Members deadlifting on the turf during outdoor bootcamp', '55% 45%', 'Drive bootcamp 20260918_083012', `${OWNER} ${PEOPLE} Casual phone photograph.`),
  bootcampGroup: p('outdoor-bootcamp-group', 'The bootcamp group together on the turf after a morning session', '50% 30%', 'Drive bootcamp 20260918_075926', `${OWNER} ${PEOPLE} Casual phone photograph.`),

  // ── Studios ───────────────────────────────────────────────────────────
  pilatesOverhead: p('studio-pilates-overhead', 'A Pilates class reaching overhead on mats in one of the private studios', '45% 45%', 'Pilates1.jpeg', `${OWNER} ${PEOPLE}`),
  pilatesBridge: p('studio-pilates-bridge', 'Members holding glute bridges during a Pilates class', '60% 55%', 'Pilates2.jpeg', `${OWNER} ${PEOPLE}`),
  pilatesLunge: p('studio-pilates-lunge', 'A Pilates class in a kneeling lunge stretch', '50% 55%', 'Pilates3.jpeg', `${OWNER} ${PEOPLE}`),
  stepArms: p('studio-step-arms', 'A Zumba Step class mid-routine in the studio', '55% 55%', 'Zumba step1.jpeg', `${OWNER} ${PEOPLE}`),
  stepWide: p('studio-step-wide', 'A Zumba Step class squatting behind their steps beneath the "You got this!" wall, timber floor and mirrors', '45% 62%', 'Zumba step2.jpeg', `${OWNER} ${PEOPLE}`),
  stepPunch: p('studio-step-punch', 'A Zumba Step class throwing punches in time to the music', '50% 50%', 'Zumba step 3.jpeg', `${OWNER} ${PEOPLE}`),

  // ── Café, fuel, merch ─────────────────────────────────────────────────
  latte: p('cafe-latte', 'A latte in a glass at the coffee shop counter, coffee beans beside it', '35% 60%', 'Drive FB_9952139', `${OWNER} Roaster brand visible.`),
  smoothie: p('cafe-smoothie-refuel', "A smoothie on the café counter beside the coffee shop's Refuel menu", '60% 45%', 'Drive FB_9953860', `${OWNER} Menu prices legible; not confirmed.`),
  fitchefDisplay: p('fuel-fitchef-display', 'FitChef meals displayed in store beside Workout Warehouse tumblers and a cap', '50% 55%', 'Fitchef1.jpeg', `${OWNER} Partner brand.`),
  fitchefCurry: p('fuel-fitchef-curry', 'A FitChef lean beef curry meal', '55% 45%', 'Fitchef2.jpeg', `${OWNER} Partner brand; price label legible.`),
  fitchefBulk: p('fuel-fitchef-bulk', 'A FitChef bulk meal with a Workout Warehouse cap and tumbler', '40% 60%', 'Fitchef3.jpeg', `${OWNER} Partner brand.`),
  fitchefLaunch: p('fuel-fitchef-launch', 'The FitChef partnership at The Workout Warehouse', '50% 40%', 'Fitchef4.jpeg', `${OWNER} ${PEOPLE} A staff first name is visible on a badge.`),
  merchCaps: p('merch-caps-tee', 'Workout Warehouse trucker caps and a lion-print tee', '45% 40%', 'Merch1.jpeg'),
  merchLounge: p('merch-lounge-display', 'Workout Warehouse caps and logo tees displayed in the lounge', '40% 60%', 'Merch2.jpeg'),
  merchRail: p('merch-rail', 'Workout Warehouse merch: caps, a tumbler and a lion tee, tees on the rail behind', '50% 65%', 'Merch3.jpeg'),

  // ── Car wash ──────────────────────────────────────────────────────────
  carwashBoard: p('carwash-board', 'The Workout Warehouse Carwash price board at the entrance', '45% 35%', 'Carwash1.jpeg', `${OWNER} Board prices differ from the published list (I-2).`),
  carwashFoam: p('carwash-foam-hatch', 'A hatchback covered in foam in the wash bay', '50% 55%', 'Carwash2.jpeg', `${OWNER} Number plate blurred by the grade script.`),
  carwashBakkie: p('carwash-bakkie', 'A bakkie being washed while its owner trains', '45% 55%', 'Carwash3.jpeg'),
  carwashTeam: p('carwash-team', 'The Workout Warehouse Carwash team under the carport', '50% 55%', 'Carwash4.jpeg', `${OWNER} ${PEOPLE} Staff.`),

  // ── Community ─────────────────────────────────────────────────────────
  groupFloor: p('community-group-floor', 'A class group laughing together on the gym floor after a session', '50% 55%', 'Drive FB_9956939', `${OWNER} ${PEOPLE} 11 people.`),
  voucherMural: p('community-voucher-mural', 'A member holding a gift voucher on the main gym floor', '45% 40%', 'Drive 20251210_080838', `${OWNER} ${PEOPLE}`),
  eventGroup: p('community-event-group', 'Members of The Workout Warehouse community at an outdoor event', '45% 45%', 'Com1.jpeg', `${OWNER} ${PEOPLE}`),
  eventPair: p('community-event-pair', 'Two members smiling at a community event', '50% 35%', 'Com2.jpeg', `${OWNER} ${PEOPLE}`),
  eventFlag: p('community-event-flag', 'Two members at a community event beside a Workout Warehouse flag', '35% 60%', 'Com3.jpeg', `${OWNER} ${PEOPLE}`),
  eventTrio: p('community-event-trio', 'Three members at an outdoor community event', '55% 60%', 'Com4.jpeg', `${OWNER} ${PEOPLE}`),
  eventWater: p('community-event-water-station', 'The Workout Warehouse team running a water station at a local event', '50% 50%', 'Com5.jpeg', `${OWNER} ${PEOPLE}`),

  // ── STOCK — never to depict the facility (I-14) ───────────────────────
  stockGym1: p('stock-gym-1', 'Athlete holding dumbbells in a dark gym (stock)', '45% 40%', 'Gym1.jpg', 'Stock image. Licence unknown.', { stock: true, placeholder: true }),
  stockGym2: p('stock-gym-2', 'Athlete with hands behind head (stock)', '60% 35%', 'Gym2.jpg', 'Stock image. Licence unknown.', { stock: true, placeholder: true }),
  stockGym3: p('stock-gym-3', 'Athlete in a cap in a gym (stock)', '50% 45%', 'Gym3.jpg', 'Stock image. Licence unknown.', { stock: true, placeholder: true }),
  stockGym4: p('stock-gym-4', 'Athlete holding dumbbells on black (stock)', '55% 45%', 'Gym4.jpg', 'Stock image. Licence unknown.', { stock: true, placeholder: true }),
  stockGym5: p('stock-gym-5', 'Athlete gripping a kettlebell (stock)', '40% 40%', 'Gym5.jpg', 'Stock image. Licence unknown.', { stock: true, placeholder: true }),
  stockGym6: p('stock-gym-6', 'Athlete in a back-bend with dumbbells (stock)', '60% 50%', 'Gym6.jpg', 'Stock image. Licence unknown.', { stock: true, placeholder: true }),
  stockGym7: p('stock-gym-7', 'Hand gripping a barbell (stock)', '50% 45%', 'Gym7.jpg', 'Stock image. Licence unknown.', { stock: true, placeholder: true }),
  stockCoffee1: p('stock-coffee-1', 'Two lattes among monstera leaves (stock)', '50% 45%', 'Coffeestock.jpg', 'Stock image. Licence unknown.', { stock: true, placeholder: true }),
  stockCoffee2: p('stock-coffee-2', 'A latte on coffee beans (stock)', '50% 45%', 'Coffeestock2.jpg', 'Stock image. Licence unknown.', { stock: true, placeholder: true }),
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

/** The hero film (public/video/) — STOCK placeholder, desktop only. */
export const heroFilm = {
  poster: heroPoster,
  mp4: '/video/hero-film.mp4',
  webm: '/video/hero-film.webm',
  width: 720,
  height: 900,
  stock: true,
  placeholder: true,
  caption: 'Film, placeholder footage',
  credit: 'Stock footage (repo Hero.mp4), cut by scripts/cut-hero-film.sh. Replace with facility film before launch.',
} as const;
