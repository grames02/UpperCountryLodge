import { useState, type FormEvent } from 'react'
import { FormField } from '../../components/FormField'
import { useAuth } from '../auth/authContext'
import { AdminCard } from './AdminLayout'
import { changePassword } from './api'
import { roleLabels } from './permissions'

const MIN_PASSWORD_LENGTH = 10

export function AccountPage() {
  const { profile } = useAuth()
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [saved, setSaved] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    setError(null)
    setSaved(false)
    if (password.length < MIN_PASSWORD_LENGTH) {
      setError(`Use at least ${MIN_PASSWORD_LENGTH} characters.`)
      return
    }
    if (password !== confirm) {
      setError('The passwords don’t match.')
      return
    }
    setSubmitting(true)
    try {
      await changePassword(password)
      setSaved(true)
      setPassword('')
      setConfirm('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not change your password.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="mx-auto max-w-md">
      <AdminCard title="Your account">
        <p className="text-ink/70 mb-4">
          Signed in as <strong>{profile?.email}</strong> ({profile ? roleLabels[profile.role] : ''})
        </p>
        <form onSubmit={onSubmit} className="space-y-4">
          <FormField
            label="New password"
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <FormField
            label="Confirm new password"
            type="password"
            autoComplete="new-password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            required
          />
          {error && (
            <p role="alert" className="text-sm font-medium text-red-700">
              {error}
            </p>
          )}
          {saved && (
            <p role="status" className="text-pine text-sm font-medium">
              Password changed.
            </p>
          )}
          <button
            type="submit"
            disabled={submitting}
            className="bg-pine text-cream hover:bg-pine/90 w-full rounded-lg py-2.5 font-semibold disabled:opacity-60"
          >
            {submitting ? 'Saving…' : 'Change password'}
          </button>
        </form>
      </AdminCard>
    </div>
  )
}
