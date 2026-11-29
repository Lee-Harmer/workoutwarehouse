import type { Flagged } from './types';
import { carWashContact } from './contact';

/**
 * Car wash — the published price GRAPHIC ("Car wash prices.jpeg", images.md §B1) is the source
 * (creative-director decision). The physical board at the gate differs (Wash & Dry R70/R80, I-2):
 * see `boardDiscrepancy`. Text is transcribed exactly, including "Ambers/ Surrounds" and the
 * original "occur" (sic) in the surcharge note.
 */

export const vehicleClasses = {
  small: 'Sedans / Hatchbacks',
  large: 'SUVs / Bakkies / Taxis',
} as const;

export interface WashService {
  name: string;
  /** Price per vehicle class. */
  small: number;
  large: number;
}

export const washServices: WashService[] = [
  { name: 'Wash & Go', small: 50, large: 60 },
  { name: 'Interior Only', small: 50, large: 60 },
  { name: 'Full House', small: 90, large: 110 },
];

export interface FlatService {
  name: string;
  price: number;
  /** Optional option label ("Half", "CBD"). */
  option?: string;
  /** "Includes: …" line, verbatim. */
  includes?: string;
}

export const singlePrice: FlatService[] = [
  { name: 'Bikes', price: 60 },
  { name: 'Quantum', price: 150 },
];

export const valets: FlatService[] = [
  { name: 'Half Valet', price: 550, includes: 'Includes: Full House, Engine Wash and Upholstery' },
  { name: 'Full Valet', price: 950, includes: 'Includes: Full House. Engine Wash, Upholstery, Undercarriage & Buff/Polish' },
];

export const extras: FlatService[] = [
  { name: 'Engine Wash', price: 250 },
  { name: 'Undercarriage', option: 'Half', price: 200 },
  { name: 'Undercarriage', option: 'Full', price: 350 },
  { name: 'Buff/ Polish', price: 350 },
  { name: 'Vehicle Pickup', option: 'CBD', price: 20 },
  { name: 'Vehicle Pickup', option: 'Ambers/ Surrounds', price: 40 },
];

/** Footer notes on the graphic, verbatim (including "occur", sic). */
export const notes = [
  'Excessively dirty vehicles may occur a surcharge.',
  'Please ensure all valuables are removed from your vehicle and indemnity is signed.',
];

/** Original index copy, verbatim. */
export const carWashCopy = {
  eyebrow: 'Car Wash',
  heading: 'We Like Our Cars Like Our Workouts… Clean & Shiny!',
  body: 'Swing by The Workout Warehouse Car Wash and let us give your ride a glow-up it deserves. No extra stops. No waiting around. Just convenience that actually makes sense.',
  offerCard: "While you train, we'll clean your ride. Professional, insured, and totally convenient.",
  points: ['Professional service', 'Fully insured for peace of mind', 'Quick, convenient & totally worth it'],
  /** contact.html line, verbatim. */
  booking: '29 Bell Street · Book in advance for best availability',
};

export const contact = carWashContact;

export const boardDiscrepancy: Flagged = {
  placeholder: true,
  note: 'The physical board (Carwash1.jpeg) lists Wash & Dry R70/R80, omits Interior Only, Bikes, Quantum and extras (I-2). Owner to confirm the current list. "Insured" claim vs indemnity also to confirm (I-22). "Ambers" spelling to confirm.',
};
