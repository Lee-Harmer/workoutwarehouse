import { social } from './socials';

/**
 * The three Google reviews shown on the original homepage — VERBATIM, attribution exactly as given.
 * Stale relative dates ("2 months ago") are omitted. No star rating or aggregate is shown.
 * Review 2 says "steam room"; the facility is a far-infrared sauna — keep the quote verbatim (I-10).
 */
export interface Testimonial {
  quote: string;
  name: string;
  /** Attribution line as given, minus the stale relative date. */
  source: string;
}

export const testimonials: Testimonial[] = [
  {
    quote: 'Great space. Really enjoy the layout and space to do what I want to get done. Thanks guys.',
    name: 'Callan Deacon',
    source: 'Google Local Guide',
  },
  {
    quote:
      "Great variety of equipment that's well-maintained by staff. It's a large, well-ventilated gym with an upstairs area with even more equipment & 2 studios. The bathrooms are clean. They also have a cold plunge and a steam room & a café.",
    name: 'Busy Butterfly',
    source: 'Google Local Guide',
  },
  {
    quote: 'A fantastic gym with excellent, well maintained equipment and professional instructors.',
    name: 'Craig Rogers',
    source: 'Google Review',
  },
];

/** Original section labels, verbatim. */
export const reviewsCopy = { eyebrow: 'Google Reviews', heading: 'What Our Members Say' };
export const reviewsUrl = social('google').url;
