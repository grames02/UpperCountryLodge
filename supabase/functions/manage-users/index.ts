// manage-users: lets an admin add or remove team members.
//
// Creating and deleting logins needs the service role key, which must never
// reach the browser, so this runs on Supabase's servers. Every request is
// checked: the caller must be logged in AND have the 'admin' role.
//
// POST { action: 'create', email, password, fullName?, role? }
// POST { action: 'delete', userId }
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

const MIN_PASSWORD_LENGTH = 10
const EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]+$/

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405)

  // Service-role client: bypasses RLS, so every action below is gated by the admin check
  const admin = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
    { auth: { persistSession: false, autoRefreshToken: false } },
  )

  // 1. Who is calling?
  const token = req.headers.get('Authorization')?.replace(/^Bearer\s+/i, '')
  if (!token) return json({ error: 'Not logged in' }, 401)

  const { data: userData, error: userError } = await admin.auth.getUser(token)
  if (userError || !userData.user) return json({ error: 'Not logged in' }, 401)
  const caller = userData.user

  // 2. Are they an admin?
  const { data: callerProfile } = await admin
    .from('profiles')
    .select('role')
    .eq('id', caller.id)
    .maybeSingle()
  if (callerProfile?.role !== 'admin') return json({ error: 'Admins only' }, 403)

  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return json({ error: 'Invalid JSON' }, 400)
  }

  // 3. Do the requested action
  if (body.action === 'create') {
    const email = String(body.email ?? '')
      .trim()
      .toLowerCase()
    const password = String(body.password ?? '')
    const fullName = body.fullName ? String(body.fullName).trim().slice(0, 100) : null
    const role = body.role === 'admin' ? 'admin' : 'member'

    if (!EMAIL_PATTERN.test(email)) return json({ error: 'Enter a valid email address' }, 400)
    if (password.length < MIN_PASSWORD_LENGTH) {
      return json({ error: `Password must be at least ${MIN_PASSWORD_LENGTH} characters` }, 400)
    }

    // email_confirm: true means no confirmation email is needed. The admin
    // shares the temporary password, and the new user changes it after login.
    const { data: created, error: createError } = await admin.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: { full_name: fullName },
    })
    if (createError || !created.user) {
      return json({ error: createError?.message ?? 'Could not create user' }, 400)
    }

    const { error: profileError } = await admin
      .from('profiles')
      .insert({ id: created.user.id, email, full_name: fullName, role })
    if (profileError) {
      // Don't leave a login without a profile behind
      await admin.auth.admin.deleteUser(created.user.id)
      return json({ error: 'Could not create profile' }, 500)
    }

    return json({ id: created.user.id, email, fullName, role }, 201)
  }

  if (body.action === 'delete') {
    const userId = String(body.userId ?? '')
    if (!userId) return json({ error: 'Missing userId' }, 400)
    if (userId === caller.id) return json({ error: "You can't remove yourself" }, 400)

    // Deleting the auth user cascades to their profile row
    const { error: deleteError } = await admin.auth.admin.deleteUser(userId)
    if (deleteError) return json({ error: deleteError.message }, 400)
    return json({ ok: true })
  }

  return json({ error: 'Unknown action' }, 400)
})
