/**
 * Minimal ambient type for the Workers runtime module used by server routes.
 * (@cloudflare/workers-types is not installed; we only need the env object and the bindings we use.)
 * Astro 7 + @astrojs/cloudflare 14: `Astro.locals.runtime.env` was removed — read bindings with
 * `import { env } from 'cloudflare:workers'`.
 */
declare module 'cloudflare:workers' {
  export const env: Record<string, unknown>;
}
