// Routes that render <meta name="robots" content="noindex"> and are therefore left out of the sitemap.
// Shared by astro.config.mjs (sitemap filter) and the pages themselves, so the two never drift.
// /privacy stays noindex while the policy is a DRAFT pending owner approval; /team until real profiles exist.
// Remove a path here when its page drops `noindex`.
export const NOINDEX_PATHS = ['/privacy', '/team'];

/** Paths never listed in the sitemap (server routes and verification files). */
export const SITEMAP_EXCLUDE_PREFIXES = ['/api/', '/google'];
