import type { Flagged, Weekday } from './types';

export interface OpeningPeriod {
  days: Weekday[];
  /** Label as displayed in compact form. */
  label: string;
  /** Long label ("Monday – Friday"). */
  longLabel: string;
  /** 24-hour "HH:MM", or null when closed. */
  opens: string | null;
  closes: string | null;
}

/** Confirmed on every original page: Mon–Fri 5am–7pm · Sat 6am–11am · Sun closed. */
export const openingHours: OpeningPeriod[] = [
  { days: ['mon', 'tue', 'wed', 'thu', 'fri'], label: 'Mon–Fri', longLabel: 'Monday – Friday', opens: '05:00', closes: '19:00' },
  { days: ['sat'], label: 'Sat', longLabel: 'Saturday', opens: '06:00', closes: '11:00' },
  { days: ['sun'], label: 'Sun', longLabel: 'Sunday', opens: null, closes: null },
];

/** One-line summary: "Mon–Fri 05:00–19:00 · Sat 06:00–11:00 · Sun closed". */
export const hoursSummary = openingHours
  .map((p) => (p.opens ? `${p.label} ${p.opens}–${p.closes}` : `${p.label} closed`))
  .join(' · ');

export const publicHolidayHours: Flagged & { text: null } = {
  text: null,
  placeholder: true,
  note: 'No public-holiday or festive-season hours were ever published. Owner to confirm.',
};

/** Café hours are unknown (I-29); assume nothing. */
export const cafeHours: Flagged & { text: null } = {
  text: null,
  placeholder: true,
  note: 'Coffee shop hours not stated anywhere. Owner to confirm whether they match gym hours.',
};
