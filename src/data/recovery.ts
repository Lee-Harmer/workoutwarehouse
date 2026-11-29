import type { Flagged } from './types';

/**
 * Recovery Zone. Original copy is kept verbatim where quoted, but NEW copy must make no medical,
 * therapeutic or performance claims (brief §13E). The original lines below contain such claims
 * ("Reduce inflammation…") — they are the owner's published words; show them only as quoted
 * original copy on /recovery, never restate them in the new voice.
 */
export interface RecoveryFacility extends Flagged {
  id: 'sauna' | 'cold-plunge';
  name: string;
  /** New-voice, descriptive, claim-free line (true-safe from photos). */
  description: string;
  /** Original index copy, verbatim. */
  originalIndex: string;
  /** Original membership-page copy, verbatim. */
  originalMembership: string;
}

export const recoveryFacilities: RecoveryFacility[] = [
  {
    id: 'sauna',
    name: 'Far-infrared sauna',
    description: 'A timber cabin in a dark corner, lit amber, with palms and monstera at the glass.',
    originalIndex: 'Soothe tired muscles and promote deep relaxation.',
    originalMembership: 'Far-Infrared Sauna — soothe tired muscles and promote relaxation',
    note: 'Brand, capacity and session rules not supplied.',
  },
  {
    id: 'cold-plunge',
    name: 'Cold plunge',
    description: 'A steel-black tub against exposed brick, with a timber step in and out.',
    originalIndex: 'Reduce inflammation, boost recovery, and feel refreshed.',
    originalMembership: 'Cold Plunge Bath — reduce inflammation and boost recovery',
    note: 'Water temperature, capacity and booking rules not supplied. Tub maker visible in photos; do not name without consent.',
  },
];

/** Original Recovery Zone copy, verbatim (index.html + membership.html). */
export const recoveryOriginal = {
  eyebrow: 'Recovery Zone',
  heading: 'Training Is Only Half the Journey',
  body: "Recovery is where your body gets stronger. Whether you've just crushed a workout, finished a long run, or simply need to reset after a busy day, our Recovery Zone is here to help you bounce back faster.",
  addOnIntro:
    'Did you know The Workout Warehouse has its very own Recovery Zone? Training is only half the journey — recovery is where your body gets stronger.',
  addOnClose: "Give your body the recovery it deserves. Who's ready to take the plunge?",
};

export const recoveryRules: Flagged & { text: null } = {
  text: null,
  placeholder: true,
  note: 'Health and safety wording, session length, booking and non-member access to be supplied/approved by the owner.',
};
