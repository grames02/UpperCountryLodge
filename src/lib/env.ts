// Build-time configuration. Kept separate from lib/supabase.ts so pages can
// check what's configured without pulling the Supabase library (~200 KB)
// into the main bundle.

export const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined
export const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as
  string | undefined

export const isSupabaseConfigured = Boolean(supabaseUrl && supabasePublishableKey)

/**
 * Cloudflare's public test key (always passes) is used in local development,
 * so the form works before a real key is set. Production needs a real key.
 */
const TURNSTILE_TEST_SITE_KEY = '1x00000000000000000000AA'

export const turnstileSiteKey: string | undefined =
  (import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined) ||
  (import.meta.env.DEV ? TURNSTILE_TEST_SITE_KEY : undefined)
