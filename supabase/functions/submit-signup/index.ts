// submit-signup: the only way to add a "notify me" sign-up.
//
// 1. Verifies the Cloudflare Turnstile token with Cloudflare, so the request
//    came from a real browser that passed the (usually invisible) challenge.
// 2. Validates the fields (the database check constraints validate again).
// 3. Inserts with the service role. Visitors have no direct insert access.
//
// POST { name, email, phone?, message?, turnstileToken }
// -> 201 { result: 'created' } | 200 { result: 'already-signed-up' } | 4xx { error }
import { createClient } from 'npm:@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  })
}

const EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]+$/
const PHONE_PATTERN = /^[\d\s()+.-]{7,30}$/

function optional(value: unknown, max: number): string | null {
  const text = typeof value === 'string' ? value.trim() : ''
  return text ? text.slice(0, max) : null
}

async function verifyTurnstile(token: string, ip: string | null): Promise<boolean> {
  const secret = Deno.env.get('TURNSTILE_SECRET_KEY')
  if (!secret) {
    console.error('TURNSTILE_SECRET_KEY is not set')
    return false
  }
  const form = new FormData()
  form.append('secret', secret)
  form.append('response', token)
  if (ip) form.append('remoteip', ip)

  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: form,
  })
  const outcome = (await res.json()) as { success?: boolean }
  return outcome.success === true
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405)

  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return json({ error: 'Invalid request.' }, 400)
  }

  const token = typeof body.turnstileToken === 'string' ? body.turnstileToken : ''
  if (!token || token.length > 2048) {
    return json({ error: 'Please complete the verification and try again.' }, 400)
  }
  const ip = req.headers.get('cf-connecting-ip') ?? req.headers.get('x-forwarded-for')
  if (!(await verifyTurnstile(token, ip))) {
    return json({ error: 'Verification failed. Please refresh the page and try again.' }, 400)
  }

  const name = typeof body.name === 'string' ? body.name.trim() : ''
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
  const phone = optional(body.phone, 30)
  const message = optional(body.message, 1000)

  if (!name || name.length > 100) return json({ error: 'Please enter your name.' }, 400)
  if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return json({ error: 'Please enter a valid email address.' }, 400)
  }
  if (phone && !PHONE_PATTERN.test(phone)) {
    return json({ error: 'Please enter a valid phone number.' }, 400)
  }

  const admin = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
    { auth: { persistSession: false, autoRefreshToken: false } },
  )

  const { error } = await admin.from('interest_signups').insert({ name, email, phone, message })
  if (error?.code === '23505') return json({ result: 'already-signed-up' })
  if (error) {
    console.error('Insert failed', error.code, error.message)
    return json({ error: 'Something went wrong. Please try again in a moment.' }, 500)
  }
  return json({ result: 'created' }, 201)
})
