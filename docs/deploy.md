# Build, preview and deploy

How to build, preview and deploy the site, and how every integration (enquiry endpoint, Turnstile, redirects, headers, analytics) is set up and was tested.

## Stack

- Astro 7 (TypeScript strict) with `output: 'static'` and the `@astrojs/cloudflare` adapter (Workers + static assets).
- Every page is prerendered at build time, in Node, with sharp image transforms (`imageService: 'compile'`).
- Only two routes run on the Worker:
  - `src/pages/api/enquiry.ts` — the enquiry endpoint (see *Enquiry endpoint*).
  - `src/pages/google40f3fc545949a2c8.html.ts` — see *Google verification file* below.
- `@astrojs/sitemap` writes `sitemap-index.xml`. `site` comes from `SITE_URL`, which falls back to the production domain in `src/config/site-url.mjs`.

## Commands

| Command | What it does |
|---|---|
| `npm install` | Installs dependencies (Node 22+; tested on 24.6). |
| `npm run dev` | `astro dev` at http://localhost:4321. |
| `npm run build` | `astro build` into `dist/`. |
| `npm run preview` | `astro preview`: runs the built Worker plus assets locally in workerd (http://localhost:4321; use `npx astro preview --port 4360` for another port). This is the reliable full preview: `/api/enquiry`, `_redirects` and the verification route answer here, and it reads `.dev.vars` if the file exists. **It runs in the background (daemonises) and returns immediately.** Check it with `npx astro preview status`, read its log with `npx astro preview logs`, and stop it with `npx astro preview stop`. Run `npm run build` again (and restart the preview) after every change. |
| `npm run preview:static` | Serves only `dist/client` with `npx serve` on :4322. It does not run the Worker routes, so `/api/enquiry` 404s and the form shows its fallback. |
| `npm run check` | `astro check` (type-checks `.astro` files). |
| `npm run grade` | Regenerates the graded photo masters (needs ffmpeg). |
| `npm run film` | Re-cuts the hero film loop and poster (needs ffmpeg). |
| `npm run shots -- --out <dir> [--base http://localhost:4360] [--routes /,/training] [--widths …] [--reduced-motion] [--no-js]` | Takes full-page screenshots and reports horizontal overflow. Needs a running preview (default `--base` is http://localhost:4321) and Google Chrome. Keep `--out` outside the repo. Note: Chrome cannot capture a single full-page image taller than about 16,384 px; on taller pages (/the-club and /training at 390 px) the bottom of the capture repeats the top of the page. The overflow measurement is not affected. |

## Output layout

```
dist/
  client/                 ← static assets served by Cloudflare (Workers assets "directory")
    index.html            ← prerendered pages: /index.html, /<route>/index.html (build.format: 'directory')
    _astro/               ← hashed CSS, images (AVIF/WebP), fonts — immutable cache headers in _headers
    video/                ← hero film
    favicon.*, google40f3fc545949a2c8.html, sitemap-*.xml, _headers
  server/
    entry.mjs             ← the Worker (API route + verification route)
    wrangler.json         ← generated deploy config (merged from /wrangler.jsonc)
```

Prerendered HTML lands in `dist/client/<route>/index.html`. Deploy with `npm run build && npx wrangler deploy --config dist/server/wrangler.json` (the generated config merges `/wrangler.jsonc`).

**No KV namespace is needed.** `astro.config.mjs` sets `session: false`, so the adapter no longer declares the `SESSION` KV binding (verified: `kv_namespaces: []` in the generated `dist/server/wrangler.json`).

## Domain

- Cloudflare zone: `theworkoutwarehouse.co.za` (nameservers moved from GoDaddy to Cloudflare). Custom domains (`wrangler.jsonc` → `routes`) attach `www.` and the apex to the Worker; Cloudflare creates the DNS records and TLS certificates. **The zone must be Active before `wrangler deploy` can attach them.**
- `www.theworkoutwarehouse.co.za` is canonical (`src/config/site-url.mjs`). The apex is 301-redirected to www with a zone rule: dashboard → the zone → Rules → Templates → "Redirect from root to WWW" (keep query string). Static assets are served before the Worker, so the redirect cannot live in `_redirects` or the Worker.
- After the first deploy, verify the domain property in Google Search Console and submit `/sitemap-index.xml`.

## Environment

Copy `.env.example` to `.env`. All `PUBLIC_*` values are inlined into the static HTML at build time.

| Variable | Effect |
|---|---|
| `SITE_URL` | Canonical, Open Graph and sitemap origin. Defaults to `https://www.theworkoutwarehouse.co.za`. |
| `PUBLIC_CF_ANALYTICS_TOKEN` | Renders the Cloudflare Web Analytics beacon and the `data-track` click hook. Empty means nothing is rendered. |
| `PUBLIC_TURNSTILE_SITE_KEY` | Renders the Turnstile widget in the enquiry form. The secret key must be a Worker secret, never a `PUBLIC_*` value. |
| `PUBLIC_ENQUIRY_ENABLED` | Reserved (`siteConfig.enquiryEnabled`). Unused: the form always posts and shows its fallback unless the endpoint answers `{ ok: true }`. |
| `PUBLIC_TRACK_ENDPOINT` | Optional same-origin URL that receives conversion beacons (see *Conversion events*). Empty means events never leave the page. |

Server-side variables (the enquiry endpoint) are **not** `PUBLIC_*`: see *Enquiry endpoint*.

## Google verification file

`/google40f3fc545949a2c8.html` must return **200 with the exact original bytes**. Cloudflare's static-asset HTML handling would 307-redirect `*.html` to the extensionless path. To prevent that, `wrangler.jsonc` sets `assets.run_worker_first` for that one path, and the Worker route serves the repo-root file's content (`?raw` import). `public/google40f3fc545949a2c8.html` stays as an identical static copy.

Verified with `npm run preview`: the path returns 200, and `cmp` against the original reports the bytes identical.

The `google-site-verification` meta tag is rendered on the home page only (`<BaseLayout googleVerification>`).

## Enquiry endpoint (`POST /api/enquiry`)

Runs on the Worker (`export const prerender = false`), Workers runtime only. In Astro 7 / `@astrojs/cloudflare` 14, `Astro.locals.runtime.env` was removed: the endpoint reads vars, secrets and bindings with `import { env } from 'cloudflare:workers'`, resolved by `src/config/enquiry.ts`.

### Behaviour

| Step | Failure response |
|---|---|
| Method must be POST | 405 `method_not_allowed` |
| `Origin` header must equal the request's own origin (or one in `ENQUIRY_ALLOWED_ORIGINS`); a missing Origin is refused | 403 `forbidden_origin` |
| `Content-Type` must be `application/json` or `application/x-www-form-urlencoded` | 415 `unsupported_media_type` |
| Body ≤ 16 KB | 413 `payload_too_large` |
| Body must parse | 400 `bad_request` |
| Configuration complete (provider + its settings + Turnstile secret or the explicit opt-out) | 503 `not_configured` |
| Honeypot `company` empty | 400 `rejected` |
| Validation: `name` required ≤ 100; `method` ∈ phone/email/whatsapp; `contact` (or `email`/`phone`) a valid email, or a SA (`0XX…`, `27…`) or international (`+…`) phone; `message` ≤ 2000; `privacy` acknowledged | 400 `validation` + `errors: [{ field, code }]` |
| Optional rate limit (binding `ENQUIRY_RATE_LIMITER`) | 429 `rate_limited` |
| Turnstile (when `TURNSTILE_SECRET_KEY` is set): token missing | 400 `turnstile_missing` |
| Turnstile Siteverify not `success`, wrong action (`enquiry`), hostname not in `TURNSTILE_HOSTNAMES`, or Siteverify unreachable (fails closed) | 403 `turnstile_failed` |
| Provider did not accept the message | 502 `provider_failed` |
| **Provider accepted** | **200 `{ ok: true }`** |

The email is plain text. `Reply-To` is the enquirer's email when one was given. Logs contain outcome codes and provider HTTP statuses only, never names, numbers, emails or messages. Nothing is stored by the site.

The form (`src/components/EnquiryForm.astro`) shows success **only** on a 2xx with `{ ok: true }`. Every other status (400/403/413/415/429/502/503), a network error or invalid JSON shows the fallback (phone 071 504 3101, email prefilled with the visitor's message, WhatsApp only once a number is configured). Without JavaScript the form opens the visitor's mail app (`mailto:`). After a failed attempt the Turnstile widget is reset, because tokens are single-use.

### Variables

Set non-secret values as Worker variables (dashboard, or `vars` in `wrangler.jsonc`) and secrets with `npx wrangler secret put NAME --config dist/server/wrangler.json`. Locally, copy `.dev.vars.example` to `.dev.vars`.

| Variable | Secret? | Meaning |
|---|---|---|
| `ENQUIRY_PROVIDER` | no | `resend`, `webhook` or `cloudflare`. Missing → 503. |
| `ENQUIRY_TO` | no | Recipient(s), comma-separated. Empty → the public address `hmtraining@outlook.com` (from `src/data/contact.ts`). |
| `ENQUIRY_FROM` | no | Sender address on a domain verified with the provider (`resend`, `cloudflare`). |
| `ENQUIRY_FROM_NAME` | no | Sender display name (default "Workout Warehouse website"). |
| `RESEND_API_KEY` | **yes** | `resend` only. |
| `ENQUIRY_WEBHOOK_URL` | no | `webhook` only: receives `POST` JSON `{ type: "enquiry", to, subject, text, replyTo, fields }`. Any 2xx counts as accepted. |
| `ENQUIRY_WEBHOOK_SECRET` | **yes** | Optional; sent as `Authorization: Bearer …` to the webhook. |
| `ENQUIRY_EMAIL` (binding) | — | `cloudflare` only: a `send_email` binding (commented example in `wrangler.jsonc`). |
| `TURNSTILE_SECRET_KEY` | **yes** | Turnstile secret. With it set, a token is required. |
| `TURNSTILE_HOSTNAMES` | no | Comma-separated hostnames Siteverify must report (the production domain). Leave empty with Cloudflare's test keys (they report `example.com`). Never list `localhost` in production. |
| `ENQUIRY_ALLOW_NO_TURNSTILE` | no | `true` lets the endpoint run without a Turnstile secret (local testing only). Without the secret **and** this flag → 503. |
| `ENQUIRY_ALLOWED_ORIGINS` | no | Extra origins allowed to POST (e.g. a `*.workers.dev` preview). |
| `ENQUIRY_RATE_LIMITER` (binding) | — | Optional Workers Rate Limiting binding keyed by client IP (commented example in `wrangler.jsonc`). Alternatively add a WAF rate-limiting rule for `/api/enquiry`. |

### Provider set-up

- **Resend** (`ENQUIRY_PROVIDER=resend`): verify a sending domain in Resend (SPF/DKIM DNS records), create an API key with send access, set `RESEND_API_KEY` (secret) and `ENQUIRY_FROM=enquiries@<that-domain>`. The endpoint calls `POST https://api.resend.com/emails` and treats a 2xx as accepted.
- **Webhook** (`ENQUIRY_PROVIDER=webhook`): any HTTPS endpoint you control (an automation tool, a CRM, another Worker). It must answer 2xx only after it has taken the message.
- **Cloudflare Email Sending** (`ENQUIRY_PROVIDER=cloudflare`): onboard the sender domain (`npx wrangler email sending enable <domain>`), uncomment the `send_email` binding named `ENQUIRY_EMAIL` in `wrangler.jsonc`, set `ENQUIRY_FROM`. `send()` throwing counts as a provider failure (502).

### Turnstile set-up

1. In the Cloudflare dashboard → Turnstile, add a widget (managed mode) for the production hostname (plus `localhost` if you want to test the real widget locally).
2. Build with `PUBLIC_TURNSTILE_SITE_KEY=<site key>` (inlined; the widget renders with `data-action="enquiry"`).
3. Set `TURNSTILE_SECRET_KEY` as a Worker secret and `TURNSTILE_HOSTNAMES=<production hostname>`.
4. The CSP in `public/_headers` already allows `https://challenges.cloudflare.com` for script and frame.

Cloudflare's documented test keys: site key `1x00000000000000000000AA` (always passes), secret `1x0000000000000000000000000000000AA` (always passes), secret `2x0000000000000000000000000000000AA` (always fails).

### Local testing

`astro dev` reads `.dev.vars` through the Cloudflare Vite plugin, and so does `astro preview` (verified in QA on 29 November 2026: with a `.dev.vars` pointing at a mock webhook, the built Worker under `npx astro preview` accepted enquiries). `PUBLIC_TURNSTILE_SITE_KEY` is inlined at **build** time, so build with it set (for example `PUBLIC_TURNSTILE_SITE_KEY=1x00000000000000000000AA npm run build`) to see the widget locally. `.dev.vars` is git-ignored; delete it when you are done. For the real Worker + assets + `_redirects` + `_headers` you can also build and run Wrangler:

```sh
npm run build
npx wrangler dev --config dist/server/wrangler.json --port 4344 --env-file .dev.vars
# a throwaway webhook receiver for ENQUIRY_WEBHOOK_URL=http://127.0.0.1:4345/hook is enough to test delivery
curl -i -X POST http://localhost:4344/api/enquiry -H 'Origin: http://localhost:4344' \
  -H 'Content-Type: application/json' \
  -d '{"name":"Test","method":"email","contact":"test@example.com","privacy":true,"company":"","turnstileToken":"XXXX.DUMMY.TOKEN.XXXX"}'
```

Measured on 2026-11-29 (`wrangler dev` 4.169.1, built Worker, mock webhook, real Siteverify with the test secrets):

| Case | Result |
|---|---|
| Valid JSON, no env | 503 `not_configured` |
| Secret unset, `ENQUIRY_ALLOW_NO_TURNSTILE` unset | 503 `not_configured` |
| GET | 405 |
| No `Origin` / `Origin: https://evil.example` | 403 `forbidden_origin` |
| `Content-Type: text/plain` | 415 |
| 20 KB body | 413 |
| Malformed JSON | 400 `bad_request` |
| Empty name + bad email + no privacy | 400 `validation` (name:required, contact:invalid_email, privacy:required) |
| Bad method + 2001-char message | 400 `validation` (method:invalid, contact:required, message:too_long) |
| Phone `12345` | 400 `validation` (contact:invalid_phone) |
| Honeypot filled | 400 `rejected` |
| Secret set, no token | 400 `turnstile_missing` |
| Always-fail secret `2x…` | 403 `turnstile_failed` (Siteverify `invalid-input-response`) |
| Always-pass secret `1x…`, JSON, email | 200 `{ok:true}`; webhook got the plain-text body, `replyTo` = enquirer |
| Always-pass, form-encoded, phone `071 504 3101` | 200 `{ok:true}`; phone normalised to `+27715043101`, no reply-to |
| Webhook answers 500 | 502 `provider_failed` |
| No secret + `ENQUIRY_ALLOW_NO_TURNSTILE=true` | 200 `{ok:true}` |
| Browser, /contact, test site key, under the CSP | Widget issued a token; success message shown; zero console errors |
| Browser, endpoint not configured | Fallback (call/email) shown; no success message |

## Redirects (`public/_redirects`)

Workers static assets evaluate `_redirects` **before** HTML handling, so the old `*.html` URLs get a 301 rather than the asset layer's 307. `/index.html → /`, `/classes.html → /training`, `/membership.html → /membership`, `/levelup.html → /training#events`, `/blog.html → /journal`, `/blog-<slug>.html → /journal/<slug>` (slugs = file names in `src/content/journal`), `/contact.html → /contact`, `/events → /training#events`.

`wrangler.jsonc` sets `assets.html_handling: "drop-trailing-slash"`: pages are built as `/<route>/index.html`, but canonical URLs have no trailing slash. With the default (`auto-trailing-slash`) `/contact` answered 307 → `/contact/`; now `/contact` is 200 and `/contact/` 307s to `/contact`.

Measured with `wrangler dev` on the built output:

| Request | Result |
|---|---|
| `/index.html` | 301 → `/` |
| `/classes.html` | 301 → `/training` |
| `/membership.html` | 301 → `/membership` |
| `/levelup.html` | 301 → `/training#events` |
| `/blog.html` | 301 → `/journal` |
| `/blog-cold-plunge.html` · `/blog-nutrition.html` · `/blog-pilates.html` | 301 → `/journal/cold-plunge` · `/journal/nutrition` · `/journal/pilates` |
| `/contact.html` | 301 → `/contact` |
| `/events` | 301 → `/training#events` |
| `/google40f3fc545949a2c8.html` | 200, 53 bytes, `cmp` identical to the original |
| `/`, `/contact`, `/privacy`, `/training`, `/journal`, `/journal/pilates` | 200 |
| `/contact/`, `/journal/pilates/`, `/contact/index.html` | 307 → no-slash URL |
| `/robots.txt`, `/sitemap-index.xml` | 200 |

## robots.txt and sitemap

- `/robots.txt` is generated at build time by `src/pages/robots.txt.ts` from `siteConfig.url`, so the domain lives only in `src/config/site-url.mjs`. It allows everything except `/api/` and points to `/sitemap-index.xml`.
- The sitemap filter (`astro.config.mjs`) excludes `/api/`, the verification file and every path in `NOINDEX_PATHS` (`src/config/indexing.mjs`: currently `/privacy`, a draft, and `/team`, no profiles yet). **A page that sets `noindex` must be listed there too**, and removed when it drops `noindex`. Verified: the sitemap lists `/`, `/contact`, `/journal` (+3 articles), `/membership`, `/recovery`, `/the-club`, `/training`.
- Every built page has a canonical URL (no trailing slash) and Open Graph tags (`Seo.astro`). HealthClub JSON-LD (`src/lib/jsonld.ts`, confirmed facts only: name, url, telephone, email, address, opening hours, sameAs Instagram/Facebook; no geo, rating or price range) is on `/` and `/contact`.

## Security headers (`public/_headers`)

Applied to every static response; the adapter appends its immutable `Cache-Control` rule for `/_astro/*`. Worker responses (`/api/enquiry`) set `Cache-Control: no-store` and `nosniff` in code.

`X-Content-Type-Options`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, `Strict-Transport-Security` (1 year; add `includeSubDomains`/`preload` only once the domain is final) and a CSP:

```
default-src 'self'; script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://static.cloudflareinsights.com;
style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; media-src 'self';
connect-src 'self' https://cloudflareinsights.com; frame-src https://challenges.cloudflare.com https://www.google.com https://www.instagram.com;
form-action 'self' mailto:; base-uri 'self'; object-src 'none'; frame-ancestors 'none'
```

**CSP gap:** `script-src` needs `'unsafe-inline'` because Astro inlines the small page scripts and `BaseLayout` has an inline bootstrap; hand-maintained hashes would break on every edit, and inline `style="…"` attributes (Plate) rule out hash-only `style-src`. The policy still blocks every external script origin except Turnstile and the analytics beacon. Astro's built-in CSP hashing (`security.csp`) is the route to removing `'unsafe-inline'` later; it needs the inline style attributes moved into classes first. Verified: all ten routes load under this CSP in `wrangler dev` with zero console errors, the Turnstile widget works, and the click-to-load Google map and Instagram reel frames load.

## Conversion events

`src/components/Analytics.astro`:

- **Cloudflare Web Analytics** renders only when `PUBLIC_CF_ANALYTICS_TOKEN` is set. It is cookieless and counts page views and Web Vitals. **It has no custom-event API**, so it cannot report calls, emails or enquiries.
- **The tracker** (always present, sends nothing by itself) turns clicks on `[data-track="call|email|whatsapp|directions|enquiry"]` and a confirmed submission (`enquiry_submit`, fired by the form only after `{ ok: true }`) into `{ event, path, t }`: no link targets, form values or identifiers. Each event is pushed to `window.__wwEvents`, dispatched as a `ww:track` `CustomEvent`, pushed to `window.dataLayer` as `ww_<name>` if a tag manager created it, and sent with `navigator.sendBeacon` to `PUBLIC_TRACK_ENDPOINT` if set (same origin, or add the origin to `connect-src`).
- **For real conversion reporting the owner needs one of:** a tag manager / analytics account (GA4 or similar) consuming the `dataLayer` events, with a consent decision under POPIA; or a small first-party collector at `PUBLIC_TRACK_ENDPOINT` (for example a Worker writing counts to Workers Analytics Engine). Enquiries that reach the inbox are themselves the most reliable conversion count.

## Click-to-load embeds (/contact)

The Google map (`https://www.google.com/maps?q=<address>&output=embed`, built from the confirmed address in `src/data/business.ts`) and the three Instagram reels load only when the visitor presses "Load map" / "Play here". Verified in a headless browser: zero third-party requests before the click. Without JavaScript, "Open in Google Maps" and "Watch on Instagram" links remain.
