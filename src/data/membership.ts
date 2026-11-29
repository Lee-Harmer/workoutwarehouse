import type { Flagged, Price } from './types';

/**
 * Membership prices — verbatim from membership.html + Fees/MonthlyBundle flyers (they agree).
 * Plan name "Standard" (creative-director decision on I-3; flyer says "NORMAL").
 */

export interface Plan extends Flagged {
  id: string;
  name: string;
  price: Price;
  /** Original note line, verbatim. */
  note: string;
  /** Original badge, verbatim (rendered as plain text, never as a chip). */
  badge?: string;
}

export const monthlyPlans: Plan[] = [
  { id: 'standard', name: 'Standard', price: { amount: 550, per: 'per month' }, note: 'Full gym access + all classes', badge: 'Most Popular' },
  { id: 'student', name: 'Student', price: { amount: 450, per: 'per month' }, note: 'Valid student card required' },
];

/** Original line, verbatim. */
export const monthlyIncludes =
  'All monthly memberships include full gym access, group classes, and use of our private studios.';

export const pensionerMonthly: Flagged & { price: null } = {
  price: null,
  placeholder: true,
  note: 'No monthly pensioner rate was ever published (pensioners appear only in bundles, I-20). Eligibility rules unknown.',
};

export interface OnceOff extends Flagged {
  id: string;
  name: string;
  price: Price;
}

export const joiningFee: OnceOff = {
  id: 'joining-fee',
  name: 'Joining Fee',
  price: { amount: 200, per: 'once-off' },
  note: 'Unclear whether it applies to students, bundles or passes (I-21).',
};

export const passes: OnceOff[] = [
  { id: 'day-pass', name: 'Day Pass', price: { amount: 100, per: 'per day' } },
  {
    id: 'gold-day-pass',
    name: 'Gold Day Pass',
    price: { amount: 150, per: 'per day' },
    placeholder: true,
    note: 'What the Gold Day Pass includes is not stated anywhere (I-19). Show the name and price only.',
  },
  { id: 'week-pass', name: 'Week Pass', price: { amount: 250, per: '7 days' } },
  { id: 'lost-card', name: 'Lost Card', price: { amount: 100, per: 'replacement' } },
];

export type BundleTerm = 3 | 6 | 12;
export const bundleTerms: { months: BundleTerm; label: string }[] = [
  { months: 3, label: '3 Months' },
  { months: 6, label: '6 Months' },
  { months: 12, label: '1 Year' },
];

export interface BundleTier {
  id: 'standard' | 'student' | 'pensioner';
  name: string;
  prices: Record<BundleTerm, number>;
}

export const bundles: BundleTier[] = [
  { id: 'standard', name: 'Standard', prices: { 3: 1350, 6: 2600, 12: 5100 } },
  { id: 'student', name: 'Student', prices: { 3: 1050, 6: 2000, 12: 4400 } },
  { id: 'pensioner', name: 'Pensioners', prices: { 3: 1050, 6: 2000, 12: 4400 } },
];

/** Original bundle copy, verbatim. */
export const bundleCopy = {
  eyebrow: 'Save More',
  heading: 'Monthly Bundle Deals',
  body: 'Lock in longer and save. The more you commit, the more you save.',
  /** Flyer/HTML badges, verbatim. Render as a ruled line of type, not chips. */
  badges: ['Top Equipment', 'Great Atmosphere', 'Secure Facility'],
};

/** The Recovery Zone add-on. Render the price ONCE per page. */
export const recoveryAddOn = {
  id: 'recovery-add-on',
  name: 'Recovery Zone Access',
  price: { amount: 250, per: 'per month' } satisfies Price,
  /** Original suffix, verbatim: "/ month — Unlimited Access". */
  terms: 'Unlimited Access',
  note: 'Whether non-members can buy it, or a single-session price exists, is not stated.',
  placeholder: false,
} as const;

/** Original CTA copy, verbatim (membership.html). "Arrange a visit" is allowed here because it says pop in or call. */
export const joinCopy = {
  heading: 'Ready to Start?',
  body: 'Pop in or give us a call. No complicated sign-up process — just show up and become part of the Warehouse family.',
};

export const contractTerms: Flagged & { text: null } = {
  text: null,
  placeholder: true,
  note: 'Contract terms (month-to-month, debit order, notice, freeze) never published. Owner to supply.',
};

export const pricesValidity: Flagged = {
  placeholder: true,
  note: 'Prices are as published on the original site; owner to confirm they hold for 2027.',
};

/* ── Added by the /membership page build (append-only) ─────────────────────────────────── */

/** Original membership.html headings and labels, verbatim (re-voiced on the page where marketing). */
export const membershipOriginal = {
  title: 'Membership & Pricing — The Workout Warehouse',
  meta: 'Transparent, affordable membership pricing at The Workout Warehouse in Howick. Monthly, student, pensioner, day pass, week pass and bundle deals.',
  heroEyebrow: 'Pricing',
  heroHeading: 'Invest In Yourself',
  monthlyEyebrow: 'Monthly Membership',
  monthlyHeading: 'Choose Your Plan',
  passesEyebrow: 'Short-Term & Once-Off Options',
  passesHeading: 'Flexible Options',
  recoveryEyebrow: 'Add-On',
  recoveryHeading: 'Recovery Zone Access',
  /** Original button "Find Us" → contact.html. */
  findUs: { label: 'Find Us', href: '/contact' },
};

/** How payment works (cash, card, EFT, debit order) was never published. */
export const paymentMethods: Flagged & { text: null } = {
  text: null,
  placeholder: true,
  note: 'How members pay (card, EFT, debit order, cash) and when (upfront for bundles?) never published. Owner to supply.',
};

/**
 * Arithmetic comparison of a bundle with paying the published monthly rate for the same months.
 * Pure maths on published prices; NOT a savings figure the original site stated (it only said
 * "Lock in longer and save"). Returns null where no monthly rate exists (pensioners).
 */
export function bundleComparison(tier: BundleTier['id'], months: BundleTerm) {
  const monthly = monthlyPlans.find((p) => p.id === tier);
  const bundle = bundles.find((b) => b.id === tier);
  if (!monthly || !bundle) return null;
  const atMonthly = monthly.price.amount * months;
  return { monthlyRate: monthly.price.amount, atMonthly, bundle: bundle.prices[months], difference: atMonthly - bundle.prices[months] };
}
