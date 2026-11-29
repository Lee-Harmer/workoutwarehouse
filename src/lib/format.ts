/** Display helpers. South African conventions: R550, R1,350, 24-hour times "05:00". */

/** 1350 -> "R1,350" (comma thousands, as on the original HTML). */
export function formatRand(amount: number): string {
  return `R${amount.toLocaleString('en-US')}`;
}

/** "05:00"–"19:00" -> "05:00–19:00" with an en dash. */
export function timeRange(open: string, close: string): string {
  return `${open}–${close}`;
}

/** Two-digit plate/chapter numbers: 3 -> "03". */
export function pad2(n: number): string {
  return String(n).padStart(2, '0');
}
