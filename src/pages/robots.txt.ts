/**
 * /robots.txt — generated at build time so the sitemap URL comes from the configured site URL
 * (src/config/site-url.mjs, SITE_URL env). Allow all; the Worker-only /api/ route is disallowed.
 */
import type { APIRoute } from 'astro';
import { siteConfig } from '../config/site';

export const prerender = true;

export const GET: APIRoute = () => {
  const base = siteConfig.url.replace(/\/$/, '');
  const body = ['User-agent: *', 'Allow: /', 'Disallow: /api/', '', `Sitemap: ${base}/sitemap-index.xml`, ''].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
