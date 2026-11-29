/**
 * Shared types for the content models in src/data/.
 * Rule: every fact lives in exactly one data file. Anything not confirmed by the owner
 * carries `placeholder: true` and a `note` that says what is missing (see docs/placeholders.md).
 */

/** Marks a value that is unconfirmed, inferred or stand-in. Never render it as a confirmed fact. */
export interface Flagged {
  placeholder?: boolean;
  /** Why it is flagged and what the owner needs to supply. Internal; not rendered. */
  note?: string;
}

/** Where a fact came from on the original site (for docs/content-audit.md). */
export type Source = string;

/** A rand amount. `amount` is whole rand; use formatRand() for display ("R1,350"). */
export interface Price {
  amount: number;
  /** Suffix shown after the amount, verbatim from the original ("per month", "once-off"). */
  per?: string;
}

export type Weekday = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';
