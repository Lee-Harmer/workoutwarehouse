import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Journal — the three original blog articles, bodies VERBATIM (verified word-for-word against the
 * original HTML). Title = article H1; `dek` = the original listing-card title (creative-director
 * decision on I-13). Dates are as published. Health/science claims are the owner's published text:
 * never edit the body; a general "not medical advice" note may be rendered by the page.
 */
const journal = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/journal' }),
  schema: z.object({
    title: z.string(),
    /** Display line breaks of the original H1. */
    titleLines: z.array(z.string()),
    /** Original listing-card title, used as the dek. */
    dek: z.string(),
    seoTitle: z.string(),
    description: z.string(),
    /** ISO date for sorting/metadata; `dateDisplay` is how it was published. */
    date: z.coerce.date(),
    dateDisplay: z.string(),
    author: z.string(),
    category: z.string(),
    readTime: z.string(),
    /** Key into src/data/photos.ts, or null. */
    heroPhoto: z.string().nullable(),
    originalUrl: z.string(),
    /** Listing order on the original blog page. */
    order: z.number(),
    cta: z.object({
      heading: z.string(),
      body: z.string(),
      label: z.string(),
      href: z.string(),
    }),
  }),
});

export const collections = { journal };
