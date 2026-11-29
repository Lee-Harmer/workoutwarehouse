import type { Flagged } from './types';

export type EventStatus = 'upcoming' | 'past' | 'unconfirmed';

export interface WarehouseEvent extends Flagged {
  id: string;
  name: string;
  /** Alternative spelling seen on artwork. */
  altName?: string;
  kind: 'challenge' | 'race';
  /** Date exactly as published — no year was ever given. */
  dateAsGiven: string;
  /** Inferred year, for internal sorting only. Never render as fact. */
  inferredYear?: number;
  time?: string;
  venue: string;
  fee: number;
  status: EventStatus;
  summary: string;
  /** Verbatim original copy. */
  body?: string;
  points?: string[];
  details?: string[];
  host?: string;
  enquiry?: string;
}

export const events: WarehouseEvent[] = [
  {
    id: 'one-80-howick',
    name: 'ONE-80 Howick',
    altName: 'ONE80 HOWICK',
    kind: 'challenge',
    dateAsGiven: '17 August',
    inferredYear: 2026,
    venue: '29 Bell Street, Howick',
    fee: 1900,
    status: 'unconfirmed',
    summary: '6-Week Transformation Challenge · Kicks Off 17 August',
    body: "Our first ever 6-week challenge is here. Commit to the process, trust the programme, and transform your results. This is not just a fitness challenge — it's a mindset reset.",
    points: ['Get Stronger', 'Improve Fitness', 'Stay Focused', 'Achieve Results'],
    enquiry: 'Sign Up — 071 504 3101',
    placeholder: true,
    note: 'Year never published; most likely 17 Aug 2026 (past). End date, inclusions, eligibility unknown. Owner to confirm status / next intake (I-5).',
  },
  {
    id: 'hybrid-race',
    name: 'Hybrid Race',
    kind: 'race',
    dateAsGiven: 'Saturday 15 August',
    inferredYear: 2026,
    time: '8AM',
    venue: 'Howick High School',
    fee: 100,
    status: 'past',
    summary: '10 fitness stations with a 400 meter run in between each station',
    host: 'Hosted by the Grade 11 Committee & The Workout Warehouse',
    details: [
      'Cash & supplement prizes for the fastest times',
      'Come & enjoy a morning of fitness & competition',
      'In aid of Matric Dance fundraising',
    ],
    note: 'From the Event1.png flyer and Instagram reel only; never on the old HTML (I-6). 15 Aug is a Saturday in 2026, so past.',
  },
];

/** Original events copy, verbatim (levelup.html). */
export const eventsCopy = {
  intro: 'Join us for community events, competitions, and more. All levels welcome.',
  empty: 'No upcoming events at the moment. Check back soon!',
  challengesIntro: 'Structured programmes designed to transform your body and mindset over 6 intense weeks.',
  ctaHeading: "Interested? Let's Talk.",
  ctaBody: 'Call us to enter an event or challenge, or pop in at 29 Bell Street to find out more.',
};

export const upcomingEvents = events.filter((e) => e.status === 'upcoming');
export const pastEvents = events.filter((e) => e.status === 'past');
export const eventById = (id: string) => events.find((e) => e.id === id)!;

/**
 * Further original ONE-80 / Level Up wording, verbatim (levelup.html, index challenge banner,
 * Challenge1.png flyer). Kept as the published record. The "Active Challenge" labels are NOT to be
 * rendered as a status: the year was never published and the date has most likely passed (I-5).
 * Added by the /training builder (append only).
 */
export const levelUpOriginal = {
  heroEyebrow: 'Compete. Challenge. Conquer.',
  heroHeading: 'Level Up — Push Your Limits.',
  eventsHeading: 'Upcoming Events',
  challengesHeading: 'Active Challenges',
  challengeTag: 'Active Challenge',
  /** Labels beside the fee and date on levelup.html. */
  feeLabel: 'Entry Fee',
  dateLabel: 'Start Date',
  banner: {
    heading: 'Our First 6-Week Challenge Kicks Off 17 August!',
    body: 'Get stronger. Improve fitness. Stay focused. Achieve results. Entry fee: R1900',
  },
  /** Challenge1.png, as printed. */
  flyer: ['17 AUGUST', 'OUR FIRST 6-WEEK CHALLENGE Kicks Off!', 'ONE80 HOWICK', '6 WEEK CHALLENGE', 'STARTS 17 AUGUST', 'ENTRY FEE R1900'],
};
