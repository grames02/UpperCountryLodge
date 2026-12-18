import { useEffect, useState, type FormEvent } from 'react'
import { FormField } from '../../components/FormField'
import type { Profile, TeamRole } from '../../lib/supabase'
import { useAuth } from '../auth/authContext'
import { AdminCard } from './AdminLayout'
import { createTeamMember, listTeam, removeTeamMember } from './api'
import { assignableRoles, canRemove, roleLabels } from './permissions'

const roleDescriptions: Record<TeamRole, string> = {
  owner: 'Owner: full control',
  admin: 'Admin: can also add and remove members',
  member: 'Member: can view sign-ups',
}

const MIN_PASSWORD_LENGTH = 10

export function TeamPage() {
  const { profile: me } = useAuth()
  const [team, setTeam] = useState<Profile[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  const [email, setEmail] = useState('')
  const [fullName, setFullName] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState<TeamRole>('member')
  const [submitting, setSubmitting] = useState(false)
  const roleOptions = assignableRoles(me?.role)

  useEffect(() => {
    let active = true
    listTeam()
      .then((data) => active && setTeam(data))
      .catch((err: Error) => active && setError(err.message))
    return () => {
      active = false
    }
  }, [])

  async function onCreate(event: FormEvent) {
    event.preventDefault()
    setError(null)
    setNotice(null)
    if (password.length < MIN_PASSWORD_LENGTH) {
      setError(`The temporary password must be at least ${MIN_PASSWORD_LENGTH} characters.`)
      return
    }
    setSubmitting(true)
    try {
      await createTeamMember({ email: email.trim(), password, fullName: fullName.trim(), role })
      setNotice(
        `Added ${email.trim()}. Share the temporary password with them privately; they can change it under Account.`,
      )
      setEmail('')
      setFullName('')
      setPassword('')
      setRole('member')
      setTeam(await listTeam())
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not add that person.')
    } finally {
      setSubmitting(false)
    }
  }

  async function onRemove(member: Profile) {
    if (!window.confirm(`Remove ${member.email}? They will no longer be able to sign in.`)) return
    setError(null)
    try {
      await removeTeamMember(member.id)
      setTeam((current) => current?.filter((m) => m.id !== member.id) ?? null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not remove that person.')
    }
  }

  return (
    <div className="space-y-6">
      <AdminCard title="Team">
        {error && (
          <p role="alert" className="mb-4 text-sm font-medium text-red-700">
            {error}
          </p>
        )}
        {notice && (
          <p role="status" className="text-pine mb-4 text-sm font-medium">
            {notice}
          </p>
        )}
        {!team ? (
          <p>Loading…</p>
        ) : (
          <ul className="divide-cream-dark divide-y">
            {team.map((member) => (
              <li
                key={member.id}
                className="flex flex-wrap items-center justify-between gap-2 py-3"
              >
                <div>
                  <p className="font-medium">
                    {member.full_name || member.email}
                    {member.id === me?.id && <span className="text-ink/50"> (you)</span>}
                  </p>
                  <p className="text-ink/60 text-sm">
                    {member.email} &middot; {roleLabels[member.role]}
                  </p>
                </div>
                {canRemove(me, member) && (
                  <button
                    type="button"
                    onClick={() => void onRemove(member)}
                    className="text-sm font-medium text-red-700 hover:underline"
                  >
                    Remove
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
      </AdminCard>

      <AdminCard title="Add a team member">
        <form onSubmit={onCreate} className="grid gap-4 sm:grid-cols-2">
          <FormField
            label="Email"
            type="email"
            autoComplete="off"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <FormField
            label="Name (optional)"
            autoComplete="off"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
          <FormField
            label="Temporary password"
            type="password"
            autoComplete="new-password"
            hint={`At least ${MIN_PASSWORD_LENGTH} characters. They can change it after signing in.`}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <div className="space-y-1">
            <label htmlFor="team-role" className="text-ink block text-sm font-semibold">
              Role
            </label>
            <select
              id="team-role"
              value={role}
              onChange={(e) => setRole(e.target.value as TeamRole)}
              className="bg-cream text-ink focus:border-pine w-full rounded-lg border border-transparent px-3 py-2"
            >
              {roleOptions.map((r) => (
                <option key={r} value={r}>
                  {roleDescriptions[r]}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={submitting}
              className="bg-pine text-cream hover:bg-pine/90 rounded-lg px-6 py-2.5 font-semibold disabled:opacity-60"
            >
              {submitting ? 'Adding…' : 'Add team member'}
            </button>
          </div>
        </form>
      </AdminCard>
    </div>
  )
}
