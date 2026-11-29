import type { Flagged } from './types';

/** Coffee shop, FitChef, merch and community — original copy verbatim (index.html). */

export const coffeeShop = {
  eyebrow: 'Coffee Shop',
  heading: "It's Not Just a Workout",
  body: "We've got freshly baked extras waiting for you. Because balance looks like smashing your session and treating yourself after.",
  /** Earlier variant of the same copy (screenshots 2026-08-03). Owner to choose (I-9). */
  bodyVariant:
    "We've got freshly baked extras waiting for you. Because balance looks like smashing your session and treating yourself after. Swing by, grab something warm, and make it part of your routine.",
  points: [
    'Great coffee to fuel your morning session',
    'Freshly baked treats daily',
    'The perfect post-workout reward',
    'Swing by and make it part of your routine',
  ],
  tag: 'Available In-Store',
  flags: {
    placeholder: true,
    note: 'Café name, hours and menu unconfirmed (I-29). Roaster brand visible in photos; do not name without consent.',
  } satisfies Flagged,
};

export const fitChef = {
  eyebrow: 'FitChef',
  heading: "You Can't Out-Train a Bad Diet",
  body: "It's the small choices you make every day that actually move the needle. FitChef makes it easy to stay on track.",
  points: [
    'Meals ready in minutes',
    'High protein & balanced',
    'No meal prep stress after a long day',
    'Easy way to stay consistent',
  ],
  tag: 'Available In-Store',
  flags: {
    placeholder: true,
    note: 'Brand naming "FitChef" vs packaging "FIT CHEF STUDIO" unconfirmed (I-28). No partner link.',
  } satisfies Flagged,
};

/** Original "Fuel & Refresh" section heading, verbatim. */
export const fuelCopy = { eyebrow: 'Fuel & Refresh', heading: 'Everything Your Body Needs' };

export const merch = {
  eyebrow: 'Rep Your Gym',
  heading: 'Workout Warehouse Merch',
  body: "We've got caps and Workout Warehouse tees that are perfect for gym sessions, coffee runs, and everything in between. Clean. Comfortable. Local. Pop in and let's see you repping The Workout Warehouse around town.",
  cta: 'Pop In & Grab Yours',
  flags: { placeholder: true, note: 'Items and prices not published; photos also show tumblers.' } satisfies Flagged,
};

/** Original community copy, verbatim. */
export const community = {
  eyebrow: 'Our Community',
  heading: "More Than a Gym — It's a Community.",
  body: 'We compete together, sweat together, and grow together. This is what The Workout Warehouse is all about.',
  eventsHeading: 'We Compete Together.',
};

/** Original "What we offer" heading, verbatim. */
export const offerHeading = { eyebrow: 'Everything You Need', heading: 'More Than Just a Gym' };

/**
 * /the-club#story — the brand story. NOTHING is known about the founder, the year the club opened
 * or the building's history (docs/placeholders.md P-13). The page tells only what is true today
 * (what is under one roof on Bell Street, in the original site's own lines) and reserves a quiet
 * slot for the owner's story. Never fill `ownerStory` with invented history.
 */
export const clubStory = {
  /** Owner's story in their own words: founder, year opened, the building, why Howick. */
  ownerStory: {
    text: null as string | null,
    /** Rendered while `text` is null: a quiet editorial note, not a "TBC". */
    pendingNote:
      'The story of how the Warehouse began, and who began it, will be told here in the owner’s own words.',
    placeholder: true,
    note: 'P-13: founder, year opened, the building’s story and 5–10 sentences in the owner’s own words. Portrait optional.',
  } satisfies Flagged & { text: string | null; pendingNote: string },
};
