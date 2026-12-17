import { useState, type FormEvent } from 'react'
import { Navigate, useLocation } from 'react-router'
import { FormField } from '../../components/FormField'
import { isSupabaseConfigured } from '../../lib/supabase'
import { useAuth } from '../auth/authContext'
import { AdminCard } from './AdminLayout'

export function LoginPage() {
  const { session, signIn } = useAuth()
  const location = useLocation()
  const from = (location.state as { from?: string } | null)?.from ?? '/admin'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  if (session) return <Navigate to={from} replace />

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    setError(null)
    setSubmitting(true)
    try {
      await signIn(email.trim(), password)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not sign in.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="mx-auto max-w-md">
      <AdminCard title="Team sign in">
        {!isSupabaseConfigured ? (
          <p>Login isn&rsquo;t configured yet. Add the Supabase keys to .env.local.</p>
        ) : (
          <form onSubmit={onSubmit} className="space-y-4">
            <FormField
              label="Email"
              type="email"
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <FormField
              label="Password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            {error && (
              <p role="alert" className="text-sm font-medium text-red-700">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={submitting}
              className="bg-pine text-cream hover:bg-pine/90 w-full rounded-lg py-2.5 font-semibold disabled:opacity-60"
            >
              {submitting ? 'Signing in…' : 'Sign in'}
            </button>
            <p className="text-ink/60 text-center text-sm">
              Accounts are created by the site admin. There&rsquo;s no public sign-up.
            </p>
          </form>
        )}
      </AdminCard>
    </div>
  )
}
