import type { Flagged } from './types';

/**
 * Team — NO names, roles or qualifications exist in the original content. These are empty role
 * slots for the /team layout only. Never fill them with invented people. A staff first name is
 * visible on a badge in one photo (Fitchef4) — do not use it without consent.
 */
export interface StaffMember extends Flagged {
  id: string;
  /** null until supplied. */
  name: string | null;
  /** Generic slot label, not a claimed title. */
  role: string;
  bio: string | null;
  qualifications: string[];
  placeholder: true;
}

export const staff: StaffMember[] = [
  { id: 'slot-1', name: null, role: 'Coach', bio: null, qualifications: [], placeholder: true, note: 'Name, role, qualifications, bio, portrait and consent needed.' },
  { id: 'slot-2', name: null, role: 'Coach', bio: null, qualifications: [], placeholder: true, note: 'Name, role, qualifications, bio, portrait and consent needed.' },
  { id: 'slot-3', name: null, role: 'Class instructor', bio: null, qualifications: [], placeholder: true, note: 'Name, role, qualifications, bio, portrait and consent needed.' },
];
