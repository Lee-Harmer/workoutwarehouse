import type { Flagged } from './types';

/**
 * Journal page copy. Original blog.html labels are kept verbatim here (the page re-voices the
 * headings); article bodies live in src/content/journal and are never edited.
 */
export const journalOriginal = {
  title: 'Blog — The Workout Warehouse',
  meta: 'Fitness tips, training advice, and inspiration from The Workout Warehouse team in Howick, KZN.',
  heroEyebrow: 'Knowledge is Power',
  heroHeading: 'The Blog — Fuel Your Mind & Body',
  listEyebrow: 'Latest Posts',
  listHeading: 'Fresh from the Warehouse',
  readLabel: 'Read Article',
  backLabel: 'Back to Blog',
};

/** Standard note rendered under every article. NEW copy: owner to approve the wording. */
export const articleDisclaimer: Flagged & { text: string } = {
  text: 'General information only, not medical advice. If you have an injury or a health condition, speak to a doctor or another qualified health professional before you change how you train, recover or eat.',
  placeholder: true,
  note: 'New wording added by the build because the articles contain health and nutrition claims. Owner to approve.',
};
