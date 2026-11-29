import type { Flagged } from './types';

export interface PhoneNumber {
  /** As displayed on the original site. */
  display: string;
  /** E.164 for tel: links and JSON-LD. */
  e164: string;
}

export const phone: PhoneNumber = { display: '071 504 3101', e164: '+27715043101' };
/** International display form, as on the Fees flyer. */
export const phoneInternational = '+27 71 504 3101';
export const email = 'hmtraining@outlook.com';

/** WhatsApp is NOT confirmed. Keep null until the owner supplies a WhatsApp Business number. */
export const whatsapp: (Flagged & { e164: string | null; url: string | null }) = {
  e164: null,
  url: null,
  placeholder: true,
  note: 'No WhatsApp number supplied. Owner to confirm a WhatsApp Business number (brief §18).',
};

/** Car wash contact, verbatim from the original: "Vish: 082 094 3350". */
export const carWashContact = {
  name: 'Vish',
  phone: { display: '082 094 3350', e164: '+27820943350' } satisfies PhoneNumber,
};

export const telHref = (p: PhoneNumber) => `tel:${p.e164}`;
export const mailHref = (subject?: string) =>
  `mailto:${email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;
