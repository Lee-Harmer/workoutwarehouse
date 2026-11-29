/**
 * Google Search Console verification file, served byte-for-byte from the original repo-root file.
 * Why a Worker route: Cloudflare's static-asset HTML handling redirects "/…html" to the extensionless
 * path (307), and verification needs a 200 at this exact URL. wrangler.jsonc routes this path to the
 * Worker first. public/google40f3fc545949a2c8.html remains as an identical static copy.
 */
import type { APIRoute } from 'astro';
import body from '../../google40f3fc545949a2c8.html?raw';

export const prerender = false;

export const GET: APIRoute = () =>
  new Response(body, { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
