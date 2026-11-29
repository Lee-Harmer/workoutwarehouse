/**
 * POST /api/enquiry — the membership enquiry endpoint (brief §18, §24). Runs on the Cloudflare Worker
 * (the only non-prerendered route besides the Google verification file). Workers runtime only: no
 * Node APIs. Bindings and secrets come from `import { env } from 'cloudflare:workers'` (Astro 7 /
 * @astrojs/cloudflare 14 removed `locals.runtime.env`).
 *
 * Request: JSON or application/x-www-form-urlencoded, max 16 KB.
 *   { name, method: "phone"|"email"|"whatsapp", contact, message?, privacy: true|"yes"|"on",
 *     company: "" (honeypot), turnstileToken? | "cf-turnstile-response"?, page? }
 *   `email` / `phone` may be sent instead of `contact` (at least one must be valid).
 *
 * Order of checks: method (405) → same-origin Origin header (403) → Content-Type (415) →
 * size (413) → parse (400) → configuration (503 not_configured) → honeypot (400) →
 * validation (400 + field codes) → optional rate limit (429) → Turnstile (400 missing / 403 failed) →
 * provider (502 on failure) → 200 { ok: true } ONLY once the provider accepted the message.
 *
 * Logs carry outcome codes and provider HTTP statuses only — never names, numbers, emails or messages.
 */
import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { resolveEnquiryConfig, TURNSTILE_ACTION, type EnquiryConfig } from '../../config/enquiry';

export const prerender = false;

const MAX_BYTES = 16 * 1024;
const LIMITS = { name: 100, message: 2000, contact: 160, page: 200 } as const;
const METHODS = ['phone', 'email', 'whatsapp'] as const;
type Method = (typeof METHODS)[number];

const EMAIL_RE = /^[^\s@<>()[\],;:"]+@[^\s@<>()[\],;:"]+\.[a-z]{2,}$/i;
/** SA local (0XX XXX XXXX), SA without the 0 (27…), or international E.164 (+…). */
const normalisePhone = (raw: string): string | null => {
  const s = raw.replace(/[\s().-]/g, '');
  if (/^0\d{9}$/.test(s)) return `+27${s.slice(1)}`;
  if (/^27\d{9}$/.test(s)) return `+${s}`;
  if (/^\+[1-9]\d{7,14}$/.test(s)) return s;
  if (/^00[1-9]\d{7,14}$/.test(s)) return `+${s.slice(2)}`;
  return null;
};

const json = (body: Record<string, unknown>, status: number, extra: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      ...extra,
    },
  });

const log = (outcome: string, detail?: string | number) =>
  console.log(`[enquiry] ${outcome}${detail !== undefined ? ` ${detail}` : ''}`);

/** Strip control characters (incl. CR/LF, so nothing can inject a header) and trim. */
const clean = (v: unknown, keepNewlines = false): string => {
  if (typeof v !== 'string') return '';
  const s = keepNewlines ? v.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, '') : v.replace(/[\u0000-\u001F\u007F]/g, ' ');
  return s.trim();
};
const truthy = (v: unknown) => v === true || v === 'true' || v === 'yes' || v === 'on' || v === '1';

interface Parsed {
  name: string;
  method: string;
  contact: string;
  email: string;
  phone: string;
  message: string;
  privacy: boolean;
  honeypot: string;
  token: string;
  page: string;
}

function fromRecord(r: Record<string, unknown>): Parsed {
  return {
    name: clean(r.name),
    method: clean(r.method).toLowerCase(),
    contact: clean(r.contact),
    email: clean(r.email),
    phone: clean(r.phone),
    message: clean(r.message, true),
    privacy: truthy(r.privacy),
    honeypot: typeof r.company === 'string' ? r.company : r.company == null ? '' : String(r.company),
    token: clean(r.turnstileToken ?? r['cf-turnstile-response']),
    page: clean(r.page).slice(0, LIMITS.page),
  };
}

type FieldError = { field: string; code: string };

function validate(p: Parsed): { errors: FieldError[]; method: Method; email: string | null; phone: string | null } {
  const errors: FieldError[] = [];
  if (!p.name) errors.push({ field: 'name', code: 'required' });
  else if (p.name.length > LIMITS.name) errors.push({ field: 'name', code: 'too_long' });

  const method = (METHODS as readonly string[]).includes(p.method) ? (p.method as Method) : null;
  if (!method) errors.push({ field: 'method', code: 'invalid' });

  // `contact` is interpreted by the chosen method; `email`/`phone` may also be sent explicitly.
  let email: string | null = null;
  let phone: string | null = null;
  if (p.contact.length > LIMITS.contact || p.email.length > LIMITS.contact || p.phone.length > LIMITS.contact) {
    errors.push({ field: 'contact', code: 'too_long' });
  } else {
    const emailCandidate = p.email || (method === 'email' ? p.contact : '');
    const phoneCandidate = p.phone || (method && method !== 'email' ? p.contact : '');
    if (emailCandidate) email = EMAIL_RE.test(emailCandidate) ? emailCandidate : null;
    if (phoneCandidate) phone = normalisePhone(phoneCandidate);
    if (!emailCandidate && !phoneCandidate) errors.push({ field: 'contact', code: 'required' });
    else if (emailCandidate && !email) errors.push({ field: 'contact', code: 'invalid_email' });
    else if (phoneCandidate && !phone) errors.push({ field: 'contact', code: 'invalid_phone' });
    else if (method === 'email' && !email) errors.push({ field: 'contact', code: 'invalid_email' });
    else if ((method === 'phone' || method === 'whatsapp') && !phone) errors.push({ field: 'contact', code: 'invalid_phone' });
  }

  if (p.message.length > LIMITS.message) errors.push({ field: 'message', code: 'too_long' });
  if (!p.privacy) errors.push({ field: 'privacy', code: 'required' });
  return { errors, method: method ?? 'phone', email, phone };
}

async function verifyTurnstile(cfg: EnquiryConfig, token: string, ip: string | null): Promise<'ok' | 'failed'> {
  const body = new URLSearchParams({ secret: cfg.turnstileSecret!, response: token });
  if (ip) body.set('remoteip', ip);
  try {
    const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
      signal: AbortSignal.timeout(10_000),
    });
    if (!r.ok) {
      log('turnstile_http', r.status);
      return 'failed';
    }
    const result = (await r.json()) as { success?: boolean; action?: string; hostname?: string; 'error-codes'?: string[] };
    if (result.success !== true) {
      log('turnstile_rejected', (result['error-codes'] ?? []).join(','));
      return 'failed';
    }
    // The widget is rendered with data-action="enquiry". Cloudflare's test keys return an empty action.
    if (result.action && result.action !== TURNSTILE_ACTION) {
      log('turnstile_action_mismatch');
      return 'failed';
    }
    if (cfg.turnstileHostnames.size && !cfg.turnstileHostnames.has((result.hostname ?? '').toLowerCase())) {
      log('turnstile_hostname_mismatch');
      return 'failed';
    }
    return 'ok';
  } catch {
    log('turnstile_unreachable'); // fail closed
    return 'failed';
  }
}

interface Outgoing {
  subject: string;
  text: string;
  replyTo: string | null;
  fields: Record<string, string>;
}

/** Provider adapters. Each resolves true only when the provider accepted the message. */
async function deliver(cfg: EnquiryConfig, m: Outgoing): Promise<boolean> {
  const timeout = AbortSignal.timeout(10_000);
  try {
    if (cfg.provider === 'resend') {
      const r = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${cfg.resendApiKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: `${cfg.fromName} <${cfg.from}>`,
          to: cfg.to,
          subject: m.subject,
          text: m.text,
          ...(m.replyTo ? { reply_to: m.replyTo } : {}),
        }),
        signal: timeout,
      });
      log('provider_resend', r.status);
      return r.ok;
    }
    if (cfg.provider === 'webhook') {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (cfg.webhookSecret) headers.Authorization = `Bearer ${cfg.webhookSecret}`;
      const r = await fetch(cfg.webhookUrl!, {
        method: 'POST',
        headers,
        body: JSON.stringify({ type: 'enquiry', to: cfg.to, subject: m.subject, text: m.text, replyTo: m.replyTo, fields: m.fields }),
        signal: timeout,
      });
      log('provider_webhook', r.status);
      return r.ok;
    }
    // Cloudflare Email Sending (send_email binding named ENQUIRY_EMAIL).
    await cfg.emailBinding!.send({
      from: { email: cfg.from, name: cfg.fromName },
      to: cfg.to,
      subject: m.subject,
      text: m.text,
      ...(m.replyTo ? { replyTo: m.replyTo } : {}),
    });
    log('provider_cloudflare', 'accepted');
    return true;
  } catch (err) {
    log(`provider_${cfg.provider}_error`, (err as { code?: string })?.code ?? (err as Error)?.name ?? 'unknown');
    return false;
  }
}

export const POST: APIRoute = async ({ request, clientAddress }) => {
  // 1. Same-origin only. Browsers always send Origin on POST; a missing or foreign one is refused.
  const self = new URL(request.url).origin.toLowerCase();
  const origin = (request.headers.get('Origin') ?? '').replace(/\/$/, '').toLowerCase();
  const cfgResult = resolveEnquiryConfig(env);
  const allowed = cfgResult.ok ? cfgResult.config.allowedOrigins : new Set<string>();
  if (!origin || (origin !== self && !allowed.has(origin))) {
    log('bad_origin');
    return json({ ok: false, code: 'forbidden_origin' }, 403);
  }

  // 2. Content type and size.
  const type = (request.headers.get('Content-Type') ?? '').split(';')[0]!.trim().toLowerCase();
  if (type !== 'application/json' && type !== 'application/x-www-form-urlencoded') {
    return json({ ok: false, code: 'unsupported_media_type' }, 415);
  }
  const declared = Number(request.headers.get('Content-Length') ?? '0');
  if (declared > MAX_BYTES) return json({ ok: false, code: 'payload_too_large' }, 413);
  let raw: string;
  try {
    raw = await request.text();
  } catch {
    return json({ ok: false, code: 'bad_request' }, 400);
  }
  if (new TextEncoder().encode(raw).byteLength > MAX_BYTES) return json({ ok: false, code: 'payload_too_large' }, 413);

  // 3. Parse.
  let record: Record<string, unknown>;
  try {
    if (type === 'application/json') {
      const v = JSON.parse(raw) as unknown;
      if (!v || typeof v !== 'object' || Array.isArray(v)) throw new Error('not an object');
      record = v as Record<string, unknown>;
    } else {
      record = Object.fromEntries(new URLSearchParams(raw));
    }
  } catch {
    return json({ ok: false, code: 'bad_request' }, 400);
  }

  // 4. Configuration. Missing env = the form shows its phone/email fallback.
  if (!cfgResult.ok) {
    log('not_configured', cfgResult.missing.length);
    return json({ ok: false, code: 'not_configured' }, 503);
  }
  const cfg = cfgResult.config;
  const p = fromRecord(record);

  // 5. Honeypot (humans never see the "company" field).
  if (p.honeypot !== '') {
    log('honeypot');
    return json({ ok: false, code: 'rejected' }, 400);
  }

  // 6. Validation.
  const v = validate(p);
  if (v.errors.length) {
    log('validation', v.errors.map((e) => `${e.field}:${e.code}`).join(','));
    return json({ ok: false, code: 'validation', errors: v.errors }, 400);
  }

  const ip = request.headers.get('CF-Connecting-IP') ?? (() => { try { return clientAddress; } catch { return null; } })();

  // 7. Optional Workers Rate Limiting binding (ENQUIRY_RATE_LIMITER).
  if (cfg.rateLimiter && ip) {
    try {
      const { success } = await cfg.rateLimiter.limit({ key: ip });
      if (!success) {
        log('rate_limited');
        return json({ ok: false, code: 'rate_limited' }, 429, { 'Retry-After': '60' });
      }
    } catch {
      /* limiter unavailable: continue */
    }
  }

  // 8. Turnstile (only when a secret is configured; otherwise ENQUIRY_ALLOW_NO_TURNSTILE=true was set).
  if (cfg.turnstileSecret) {
    if (!p.token || p.token.length > 2048) {
      log('turnstile_missing');
      return json({ ok: false, code: 'turnstile_missing' }, 400);
    }
    if ((await verifyTurnstile(cfg, p.token, ip)) !== 'ok') return json({ ok: false, code: 'turnstile_failed' }, 403);
  }

  // 9. Deliver.
  const methodLabel = v.method === 'email' ? 'Email' : v.method === 'whatsapp' ? 'WhatsApp' : 'Phone call';
  const lines = [
    'New enquiry from the website.',
    '',
    `Name: ${p.name}`,
    `Reply by: ${methodLabel}`,
    ...(v.email ? [`Email: ${v.email}`] : []),
    ...(v.phone ? [`Phone: ${v.phone}`] : []),
    `Privacy notice acknowledged: yes`,
    ...(p.page ? [`Sent from page: ${p.page}`] : []),
    '',
    'Message:',
    p.message || '(no message)',
    '',
    '—',
    'Sent by the enquiry form on the Workout Warehouse website. Reply directly to the enquirer; do not forward this email to third parties.',
  ];
  const outgoing: Outgoing = {
    subject: `Website enquiry — ${p.name}`,
    text: lines.join('\n'),
    replyTo: v.email,
    fields: {
      name: p.name,
      method: v.method,
      ...(v.email ? { email: v.email } : {}),
      ...(v.phone ? { phone: v.phone } : {}),
      message: p.message,
      page: p.page,
    },
  };
  if (!(await deliver(cfg, outgoing))) return json({ ok: false, code: 'provider_failed' }, 502);

  log('sent', cfg.provider);
  return json({ ok: true }, 200);
};

export const ALL: APIRoute = async () => json({ ok: false, code: 'method_not_allowed' }, 405, { Allow: 'POST' });
