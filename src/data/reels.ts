import type { Flagged } from './types';

/** Instagram reel embeds from contact.html, verbatim src. Like counts are never published. */
export interface Reel extends Flagged {
  id: string;
  embedUrl: string;
  url: string;
  title: string;
  /** Short label for the reel plate. */
  label?: string;
  /** What the reel says, from its public caption or on-screen text (verbatim excerpt, no hashtags). */
  excerpt?: string;
  /** Where `excerpt` comes from. */
  excerptSource?: 'caption' | 'on-screen text';
}

export const reels: Reel[] = [
  {
    id: 'DbZwTJ8sO0q',
    embedUrl: 'https://www.instagram.com/reel/DbZwTJ8sO0q/embed/',
    url: 'https://www.instagram.com/reel/DbZwTJ8sO0q/',
    title: 'Instagram reel: Hybrid Race at Howick High School',
    label: 'Hybrid Race · past event',
    excerpt: 'Are you ready for the challenge? The Hybrid Race is coming to Howick High School! Test your endurance, strength and determination as you take on 10 fitness stations with a 400m run between each station.',
    excerptSource: 'caption',
    placeholder: true,
    note: 'Promotes a past event (I-6). Consider replacing with the owner’s say-so.',
  },
  {
    id: 'DC9po7hN9CB',
    embedUrl: 'https://www.instagram.com/reel/DC9po7hN9CB/embed/',
    url: 'https://www.instagram.com/reel/DC9po7hN9CB/',
    title: 'Instagram reel: members on the gym floor',
    label: 'On the floor',
    excerpt: 'When you\'ve already paid for the trainer, but motivation decided to stay home! Sometimes, showing up is the hardest part, but we push through!',
    excerptSource: 'caption',
  },
  {
    id: 'DTrxm50DJq3',
    embedUrl: 'https://www.instagram.com/reel/DTrxm50DJq3/embed/',
    url: 'https://www.instagram.com/reel/DTrxm50DJq3/',
    title: 'Instagram reel: dumbbell curls',
    label: 'Arm day',
    excerpt: 'Why do you train arms so much? Me: Just in case. Just in case what?',
    excerptSource: 'on-screen text',
  },
];

/** Original iframe attributes, verbatim. */
export const reelIframeAllow = 'autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share';

/** Original copy, verbatim. */
export const reelsCopy = {
  eyebrow: 'See Us In Action',
  heading: 'Instagram Reels',
  body: "Catch a glimpse of what's happening at The Workout Warehouse.",
};
export const socialsCopy = {
  eyebrow: 'Follow Along',
  heading: 'Find Us Online',
  body: 'Stay up to date with class changes, events, challenges, and all the latest from The Workout Warehouse.',
};
