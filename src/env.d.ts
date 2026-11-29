interface ImportMetaEnv {
  readonly PUBLIC_CF_ANALYTICS_TOKEN?: string;
  readonly PUBLIC_TURNSTILE_SITE_KEY?: string;
  readonly PUBLIC_ENQUIRY_ENABLED?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
