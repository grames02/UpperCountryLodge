import { supabase, type InterestSignup, type Profile, type TeamRole } from '../../lib/supabase'

function client() {
  if (!supabase) throw new Error('Supabase is not configured.')
  return supabase
}

export async function listSignups(): Promise<InterestSignup[]> {
  const { data, error } = await client()
    .from('interest_signups')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw new Error('Could not load sign-ups.')
  return data as InterestSignup[]
}

export async function deleteSignup(id: string): Promise<void> {
  const { error } = await client().from('interest_signups').delete().eq('id', id)
  if (error) throw new Error('Could not remove that sign-up.')
}

export async function listTeam(): Promise<Profile[]> {
  const { data, error } = await client()
    .from('profiles')
    .select('*')
    .order('created_at', { ascending: true })
  if (error) throw new Error('Could not load the team.')
  return data as Profile[]
}

export interface NewTeamMember {
  email: string
  password: string
  fullName: string
  role: TeamRole
}

/** Calls the manage-users Edge Function, which checks the caller is an admin. */
async function manageUsers(body: Record<string, unknown>): Promise<void> {
  const { data, error } = await client().functions.invoke('manage-users', { body })
  if (error) {
    // The function returns { error: "..." } with a 4xx status; surface that message
    const context = (error as { context?: Response }).context
    const details = context ? await context.json().catch(() => null) : null
    throw new Error(details?.error ?? 'Request failed.')
  }
  if (data?.error) throw new Error(data.error)
}

export function createTeamMember(member: NewTeamMember) {
  return manageUsers({ action: 'create', ...member })
}

export function removeTeamMember(userId: string) {
  return manageUsers({ action: 'delete', userId })
}

export async function changePassword(newPassword: string): Promise<void> {
  const { error } = await client().auth.updateUser({ password: newPassword })
  if (error) throw new Error(error.message)
}

/** Turn sign-ups into a CSV file (for a spreadsheet or mailing list). */
export function signupsToCsv(rows: InterestSignup[]): string {
  const escape = (value: string | null) => {
    const v = value ?? ''
    // Quote every field, and neutralize spreadsheet formulas (CSV injection)
    const safe = /^[=+\-@\t\r]/.test(v) ? `'${v}` : v
    return `"${safe.replace(/"/g, '""')}"`
  }
  const header = ['Name', 'Email', 'Phone', 'Message', 'Signed up']
  const lines = rows.map((r) =>
    [r.name, r.email, r.phone, r.message, new Date(r.created_at).toISOString()]
      .map(escape)
      .join(','),
  )
  return [header.map(escape).join(','), ...lines].join('\r\n')
}
