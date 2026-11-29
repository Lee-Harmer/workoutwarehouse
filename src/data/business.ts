import type { Flagged } from './types';

/** Business identity. Address is confirmed; geo coordinates are NOT (the old map embed was hand-made, I-16). */
export const business = {
  /** Name as used on the original site and signage. */
  name: 'The Workout Warehouse',
  /** Short form for the wordmark (brief allows WORKOUT WAREHOUSE). */
  shortName: 'Workout Warehouse',
  wordmark: 'Workout Warehouse',
  /** Original taglines, verbatim. */
  taglines: {
    belong: 'Train. Belong. Become.',
    tomorrow: 'Train today. Be better tomorrow.',
    positioning: "Howick's most complete fitness destination.",
  },
  /** Original footer blurb, verbatim. */
  blurb:
    "Howick's most complete fitness destination. Train hard, recover well, and build a community that keeps you coming back.",
  /** Original index hero lead, verbatim. */
  heroLead: "Howick's most complete fitness destination. Gym. Classes. Recovery. All under one roof.",
  address: {
    street: '29 Bell Street',
    town: 'Howick',
    province: 'KwaZulu-Natal',
    provinceShort: 'KZN',
    postalCode: '3290',
    country: 'South Africa',
    countryCode: 'ZA',
  },
  /** Coordinates are unconfirmed; omitted on purpose (no fake map pin). */
  geo: null as null | { lat: number; lng: number },
  geoFlag: {
    placeholder: true,
    note: 'Map pin not confirmed. The old embed used rounded/hand-made coordinates (I-16). Owner to drop a pin on Google Maps.',
  } satisfies Flagged,
  /** Copyright line — year is rendered dynamically (I-26). */
  copyrightHolder: 'The Workout Warehouse',
} as const;

const a = business.address;
/** "29 Bell Street, Howick, KwaZulu-Natal, 3290, South Africa" */
export const addressOneLine = `${a.street}, ${a.town}, ${a.province}, ${a.postalCode}, ${a.country}`;
/** Footer short form, verbatim from the original: "29 Bell Street" / "Howick, KZN 3290". */
export const addressShort = [a.street, `${a.town}, ${a.provinceShort} ${a.postalCode}`] as const;
/** Contact page form: "29 Bell Street, Howick" / "KwaZulu-Natal, 3290" / "South Africa". */
export const addressFull = [`${a.street}, ${a.town}`, `${a.province}, ${a.postalCode}`, a.country] as const;

/** Directions URL built from the address only (no coordinates). */
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  `${business.name}, ${a.street}, ${a.town}, ${a.province} ${a.postalCode}, ${a.country}`,
)}`;
/** The original "Open in Google Maps" link, verbatim. */
export const mapsSearchUrl = 'https://maps.google.com/?q=29+Bell+Street+Howick+KwaZulu-Natal';

/**
 * Click-to-load map embed (contact page), built from the confirmed address only. The original embed's
 * `pb` string was hand-made (I-16), so it is NOT reused. Loaded only when the visitor asks for it.
 */
export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
  `${business.name}, ${a.street}, ${a.town}, ${a.province} ${a.postalCode}, ${a.country}`,
)}&output=embed`;
/** iframe title, verbatim from the original contact page. */
export const mapTitle = 'The Workout Warehouse — 29 Bell Street, Howick';
