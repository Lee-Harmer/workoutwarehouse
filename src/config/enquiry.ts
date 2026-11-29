/**
 * Server-side configuration for POST /api/enquiry. Reads Worker vars/secrets only (never PUBLIC_*),
 * so nothing here is inlined into the static HTML. Every variable is documented in docs/deploy.md
 * and .dev.vars.example.
 *
 * Pure function of the env object: the endpoint passes `env` from 'cloudflare:workers'.
 */
import { email as publicEmail } from '../data/contact';

export type ProviderName = 'resend' | 'webhook' | 'cloudflare';

/** Cloudflare Email Sending binding (only the part we use). */
export interface SendEmailBinding {
  send(message: {
    from: string | { email: string; name?: string };
    to: string | string[];
    subject: string;
    text?: string;
    replyTo?: string;
  }): Promise<{ messageId: string }>;
}

/** Workers Rate Limiting binding (optional). */
export interface RateLimitBinding {
  limit(opts: { key: string }): Promise<{ success: boolean }>;
}

export interface EnquiryConfig {
  provider: ProviderName;
  to: string[];
  from: string;
  fromName: string;
  resendApiKey: string | null;
  webhookUrl: string | null;
  webhookSecret: string | null;
  emailBinding: SendEmailBinding | null;
  turnstileSecret: string | null;
  /** Hostnames Turnstile must report (empty = not checked). Never include localhost in production. */
  turnstileHostnames: Set<string>;
  /** Extra origins allowed to POST besides the request's own origin. */
  allowedOrigins: Set<string>;
  rateLimiter: RateLimitBinding | null;
}

export type ConfigResult = { ok: true; config: EnquiryConfig } | { ok: false; missing: string[] };

const str = (v: unknown): string | null => (typeof v === 'string' && v.trim() ? v.trim() : null);
const list = (v: unknown): string[] =>
  (str(v) ?? '').split(',').map((s) => s.trim()).filter(Boolean);

export const TURNSTILE_ACTION = 'enquiry';

export function resolveEnquiryConfig(env: Record<string, unknown>): ConfigResult {
  const missing: string[] = [];
  const provider = str(env.ENQUIRY_PROVIDER)?.toLowerCase() ?? null;
  if (provider !== 'resend' && provider !== 'webhook' && provider !== 'cloudflare') missing.push('ENQUIRY_PROVIDER');

  // The inbox is public (it is printed on every page), so it is the documented default recipient.
  const to = list(env.ENQUIRY_TO);
  const from = str(env.ENQUIRY_FROM);
  const resendApiKey = str(env.RESEND_API_KEY);
  const webhookUrl = str(env.ENQUIRY_WEBHOOK_URL);
  const emailBinding = (env.ENQUIRY_EMAIL as SendEmailBinding | undefined) ?? null;

  if (provider === 'resend') {
    if (!resendApiKey) missing.push('RESEND_API_KEY');
    if (!from) missing.push('ENQUIRY_FROM');
  }
  if (provider === 'webhook' && !webhookUrl) missing.push('ENQUIRY_WEBHOOK_URL');
  if (provider === 'cloudflare') {
    if (!emailBinding || typeof emailBinding.send !== 'function') missing.push('ENQUIRY_EMAIL (send_email binding)');
    if (!from) missing.push('ENQUIRY_FROM');
  }

  const turnstileSecret = str(env.TURNSTILE_SECRET_KEY);
  const allowNoTurnstile = str(env.ENQUIRY_ALLOW_NO_TURNSTILE) === 'true';
  if (!turnstileSecret && !allowNoTurnstile) missing.push('TURNSTILE_SECRET_KEY (or ENQUIRY_ALLOW_NO_TURNSTILE=true)');

  if (missing.length) return { ok: false, missing };
  return {
    ok: true,
    config: {
      provider: provider as ProviderName,
      to: to.length ? to : [publicEmail],
      from: from ?? '',
      fromName: str(env.ENQUIRY_FROM_NAME) ?? 'Workout Warehouse website',
      resendApiKey,
      webhookUrl,
      webhookSecret: str(env.ENQUIRY_WEBHOOK_SECRET),
      emailBinding,
      turnstileSecret,
      turnstileHostnames: new Set(list(env.TURNSTILE_HOSTNAMES).map((h) => h.toLowerCase())),
      allowedOrigins: new Set(list(env.ENQUIRY_ALLOWED_ORIGINS).map((o) => o.replace(/\/$/, '').toLowerCase())),
      rateLimiter: (env.ENQUIRY_RATE_LIMITER as RateLimitBinding | undefined) ?? null,
    },
  };
}
