export interface SocialLink {
  id: 'instagram' | 'facebook' | 'google';
  label: string;
  url: string;
  /** Handle for display, where useful. */
  handle?: string;
}

/** Owner-supplied canonical URLs (I-15). Google Business short-link kept from the original site. */
export const socials: SocialLink[] = [
  { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/the.workout.warehouse/', handle: '@the.workout.warehouse' },
  { id: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/wwarehouse' },
  { id: 'google', label: 'Google Business', url: 'https://share.google/mesvVrDXHMTG3f7lh' },
];

export const social = (id: SocialLink['id']) => socials.find((s) => s.id === id)!;

/** Footer credit, as on the original site. */
export const credit = { label: 'Built by', name: 'Leechify', url: 'https://leechify.com' } as const;
