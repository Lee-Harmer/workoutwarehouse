import type { Flagged } from './types';

/**
 * Training areas — original "What we offer" card copy, verbatim, plus the personal-training line
 * from the Classes flyer. "top-of-the-range" is the owner's own published wording (keep verbatim
 * where quoted; do not paraphrase into new superlatives).
 */
export interface TrainingArea extends Flagged {
  id: 'gym-floor' | 'studios' | 'outdoor' | 'personal-training';
  name: string;
  /** Original card title, verbatim. */
  originalTitle: string;
  /** Original description, verbatim. */
  description: string;
  /** Anchor on /training. */
  href: string;
}

export const trainingAreas: TrainingArea[] = [
  {
    id: 'gym-floor',
    name: 'The gym floor',
    originalTitle: 'Commercial Gym',
    description: 'Fully equipped with top-of-the-range machines, free weights, and dedicated training zones.',
    href: '/training#gym-floor',
  },
  {
    id: 'studios',
    name: 'Two private studios',
    originalTitle: 'Private Studios',
    description: 'Two private fitness studios for classes, personal training sessions, and focused workouts.',
    href: '/training#studios',
  },
  {
    id: 'outdoor',
    name: 'The outdoor area',
    originalTitle: 'Outdoor Training',
    description: 'A dedicated outdoor training section for fresh-air workouts and functional fitness.',
    href: '/training#outdoor',
  },
  {
    id: 'personal-training',
    name: 'Personal training',
    originalTitle: 'Personal Training',
    description: 'Personal training available on request.',
    href: '/training#personal-training',
    placeholder: true,
    note: 'Only "PERSONAL TRAINING AVAILABLE ON REQUEST" exists (Classes flyer). No prices, trainers or packages (I-7).',
  },
];

/** Original group-classes card, verbatim. */
export const groupClassesBlurb =
  'Bootcamp, Cardio & Abs, Boxing, Zumba, Pilates and more — something for everyone.';

/** Original offer intro, verbatim. */
export const offerIntro =
  'A fully equipped commercial gym, expert classes, recovery zone, car wash and more — all at 29 Bell Street, Howick.';

/**
 * Facility features visible in the owner's photographs — true-safe descriptive material
 * (images.md, Part C). Use for copy, never as numbered claims.
 */
export const observedFeatures = [
  'red-brick and charcoal-block walls',
  'a steel mezzanine with a glass balustrade',
  'a lion and barbell mural',
  '"Grunt Zone" stair signage',
  'rubber flooring and lifting platforms',
  'cable towers and selectorised machines',
  'a covered outdoor turf area behind a screened palisade',
  'two mirrored studios with timber floors',
  "a members' lounge with a merch rail",
  'a café counter',
] as const;

export const trainingArea = (id: TrainingArea['id']) => trainingAreas.find((t) => t.id === id)!;
