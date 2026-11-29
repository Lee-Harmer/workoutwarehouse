/**
 * Site configuration. The ONLY place where environment values are read.
 * PUBLIC_* values are inlined at build time (they are public by design).
 */
import { SITE_URL, SITE_URL_PLACEHOLDER } from './site-url.mjs';

const env = import.meta.env;
const clean = (v: unknown): string | null => (typeof v === 'string' && v.trim() ? v.trim() : null);

export const siteConfig = {
  url: SITE_URL as string,
  /** true while the production domain is unconfirmed. */
  urlIsPlaceholder: SITE_URL === SITE_URL_PLACEHOLDER,
  locale: 'en_ZA',
  lang: 'en-ZA',
  /** Cloudflare Web Analytics token. null = no beacon is rendered. */
  analyticsToken: clean(env.PUBLIC_CF_ANALYTICS_TOKEN),
  /** Optional first-party endpoint that receives conversion beacons ({event, path, t}) via
   *  navigator.sendBeacon. null = events stay in the page (CustomEvent + dataLayer) only. */
  trackEndpoint: clean(env.PUBLIC_TRACK_ENDPOINT),
  /** Cloudflare Turnstile site key. null = no widget is rendered. */
  turnstileSiteKey: clean(env.PUBLIC_TURNSTILE_SITE_KEY),
  /** Whether /api/enquiry is live. While false the form explains itself and offers phone/email. */
  enquiryEnabled: clean(env.PUBLIC_ENQUIRY_ENABLED) === 'true',
  enquiryEndpoint: '/api/enquiry',
  /** Google Search Console meta tag (home page only). */
  googleSiteVerification: 'RuH-sbb2dq-klh28O4FSfZ5-FT_-DdPH-v5T-A6pqK0',
  themeColor: '#13171B',
} as const;
