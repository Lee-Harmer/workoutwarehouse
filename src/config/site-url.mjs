// Production domain (Cloudflare zone theworkoutwarehouse.co.za). www is canonical; the apex
// redirects to it (Cloudflare redirect rule, docs/deploy.md "Domain").
// Override at build time with SITE_URL=https://… npm run build
export const SITE_URL_DEFAULT = 'https://www.theworkoutwarehouse.co.za';
export const SITE_URL = process.env.SITE_URL || SITE_URL_DEFAULT;
