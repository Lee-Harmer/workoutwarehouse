/**
 * Google Search Console verification file, served byte-for-byte from public/google40f3fc545949a2c8.html.
 * Why a Worker route: Cloudflare's static-asset HTML handling redirects "/…html" to the extensionless
 * path (307), and verification needs a 200 at this exact URL. wrangler.jsonc routes this path to the
 * Worker first. The same file is also copied to dist/client as a static asset.
 */
import type { APIRoute } from 'astro';
import body from '../../public/google40f3fc545949a2c8.html?raw';

export const prerender = false;

export const GET: APIRoute = () =>
  new Response(body, { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
