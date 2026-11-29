// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import { SITE_URL } from './src/config/site-url.mjs';
import { NOINDEX_PATHS, SITEMAP_EXCLUDE_PREFIXES } from './src/config/indexing.mjs';

// Every page is prerendered to static HTML (output: 'static').
// Only routes that export `prerender = false` (src/pages/api/enquiry.ts) run on the Worker.
export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  // The site uses no Astro sessions. Disabling them stops the adapter from declaring a SESSION KV
  // binding, so a deploy does not need (or auto-provision) a KV namespace.
  session: false,
  adapter: cloudflare({
    // Images are transformed once at build time with sharp; nothing is resized at runtime.
    imageService: 'compile',
    // Prerender static pages in Node (sharp + fs are available there).
    prerenderEnvironment: 'node',
  }),
  integrations: [
    sitemap({
      // Excludes server routes, the verification file and every noindex page (src/config/indexing.mjs).
      filter: (page) => {
        const path = new URL(page).pathname.replace(/\/$/, '') || '/';
        return !SITEMAP_EXCLUDE_PREFIXES.some((p) => path.startsWith(p)) && !NOINDEX_PATHS.includes(path);
      },
    }),
  ],
  image: {
    // Responsive widths are generated per <Plate>; never above the master's native width.
    layout: 'constrained',
  },
  prefetch: false,
  devToolbar: { enabled: false },
});
