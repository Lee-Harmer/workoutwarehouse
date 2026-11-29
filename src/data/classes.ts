import type { Flagged, Weekday } from './types';

/**
 * Group classes, timetable and descriptions — verbatim from classes.html, cross-checked against
 * the Classes.png flyer (identical). Times are stored as 24-hour "HH:MM"; the original wrote "8h00".
 * Only Boxing has published end times; other durations are unknown (I-23).
 */

export interface ClassType extends Flagged {
  id: 'bootcamp' | 'cardio-abs' | 'boxing' | 'zumba' | 'zumba-step' | 'pilates';
  name: string;
  /** Original spotlight description, verbatim. */
  description: string;
  /** Where it usually runs (true-safe, from photos/copy). */
  space?: 'studio' | 'outdoor' | 'floor';
}

export const classTypes: ClassType[] = [
  {
    id: 'bootcamp',
    name: 'Bootcamp',
    description:
      'High-intensity functional training that pushes your limits and builds real-world fitness. Expect sweat, camaraderie, and results.',
    space: 'outdoor',
  },
  {
    id: 'cardio-abs',
    name: 'Cardio & Abs',
    description:
      'Burn calories and sculpt your core with this targeted cardio and abs session designed to leave you feeling strong.',
  },
  {
    id: 'boxing',
    name: 'Boxing',
    description:
      'Learn the fundamentals of boxing in an energetic class format. Great for fitness, stress relief, and building confidence.',
  },
  {
    id: 'zumba',
    name: 'Zumba',
    description:
      'Dance your way to fitness with high-energy Zumba classes. Fun, fast-paced, and absolutely addictive. No experience needed — just bring the energy!',
    space: 'studio',
  },
  {
    id: 'zumba-step',
    name: 'Zumba Step',
    description:
      'Dance your way to fitness with high-energy Zumba classes. Fun, fast-paced, and absolutely addictive. No experience needed — just bring the energy!',
    space: 'studio',
    note: 'The original site describes Zumba and Zumba Step in one shared spotlight ("Zumba & Zumba Step").',
  },
  {
    id: 'pilates',
    name: 'Pilates',
    description:
      'Build core strength, improve flexibility, and enhance posture in a mindful, low-impact environment. Suitable for all fitness levels.',
    space: 'studio',
  },
];

export interface ClassSession {
  classId: ClassType['id'];
  day: Weekday;
  start: string;
  /** Only published for Boxing. */
  end?: string;
}

export const timetable: ClassSession[] = [
  { classId: 'bootcamp', day: 'mon', start: '08:00' },
  { classId: 'bootcamp', day: 'mon', start: '17:15' },
  { classId: 'zumba', day: 'mon', start: '17:15' },
  { classId: 'cardio-abs', day: 'tue', start: '17:15' },
  { classId: 'boxing', day: 'tue', start: '05:45', end: '06:30' },
  { classId: 'pilates', day: 'tue', start: '16:00' },
  { classId: 'pilates', day: 'tue', start: '16:30' },
  { classId: 'bootcamp', day: 'wed', start: '08:00' },
  { classId: 'bootcamp', day: 'wed', start: '17:15' },
  { classId: 'zumba-step', day: 'wed', start: '17:15' },
  { classId: 'cardio-abs', day: 'thu', start: '17:15' },
  { classId: 'boxing', day: 'thu', start: '17:15', end: '18:00' },
  { classId: 'pilates', day: 'thu', start: '16:00' },
  { classId: 'pilates', day: 'thu', start: '16:30' },
  { classId: 'bootcamp', day: 'fri', start: '08:00' },
  { classId: 'bootcamp', day: 'fri', start: '17:15' },
];

/** Saturday: gym open, no classes (I-24). Sunday: closed. */
export const timetableDays: { day: Weekday; label: string; long: string }[] = [
  { day: 'mon', label: 'Mon', long: 'Monday' },
  { day: 'tue', label: 'Tue', long: 'Tuesday' },
  { day: 'wed', label: 'Wed', long: 'Wednesday' },
  { day: 'thu', label: 'Thu', long: 'Thursday' },
  { day: 'fri', label: 'Fri', long: 'Friday' },
  { day: 'sat', label: 'Sat', long: 'Saturday' },
];

/** Original note under the timetable, verbatim. */
export const timetableNote = 'Schedule is subject to change. Follow us on Instagram for updates.';

/** Original class CTA, verbatim. */
export const classesIncluded = 'All group classes are included with your monthly membership. From R550/month.';

/** Coming soon — kept exactly as given (creative-director decision; I-4 flagged for the owner). */
export const comingSoon: (Flagged & { name: string })[] = [
  { name: 'Bodybuilding' },
  { name: 'Powerlifting' },
  { name: 'Boxing Club' },
  { name: 'Recovery Zones', placeholder: true, note: 'Listed as coming soon although the Recovery Zone is live (I-4).' },
  { name: 'Rebounding', placeholder: true, note: 'Facebook intro calls Rebounding current (I-4).' },
];

export const classById = (id: ClassType['id']) => classTypes.find((c) => c.id === id)!;
export const sessionsFor = (id: ClassType['id']) => timetable.filter((s) => s.classId === id);
