import { useState, type FormEvent } from 'react'
import { FormField } from '../../components/FormField'
import { Turnstile } from '../../components/Turnstile'
import { turnstileSiteKey } from '../../lib/env'
import { submitSignup, type SignupResult } from './api'
import { validateSignup, type SignupErrors, type SignupInput } from './validation'

const empty: SignupInput = { name: '', email: '', phone: '', message: '' }

type Status =
  | { kind: 'idle' }
  | { kind: 'submitting' }
  | { kind: 'done'; result: SignupResult }
  | { kind: 'error'; message: string }

interface NotifySignupFormProps {
  /** Injectable for tests; defaults to the real Supabase call. */
  submit?: (input: SignupInput, turnstileToken: string) => Promise<SignupResult>
  /** Cloudflare Turnstile site key. */
  siteKey?: string
}

export function NotifySignupForm({
  submit = submitSignup,
  siteKey = turnstileSiteKey,
}: NotifySignupFormProps) {
  const [values, setValues] = useState<SignupInput>(empty)
  const [errors, setErrors] = useState<SignupErrors>({})
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  // Honeypot: hidden from people, but simple spam bots fill in every field
  const [website, setWebsite] = useState('')
  // Turnstile tokens are single-use; bump the key to remount the widget for a new one
  const [token, setToken] = useState<string | null>(null)
  const [captchaKey, setCaptchaKey] = useState(0)

  const update = (field: keyof SignupInput) => (value: string) => {
    setValues((v) => ({ ...v, [field]: value }))
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }))
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    if (website) {
      setStatus({ kind: 'done', result: 'created' }) // pretend it worked
      return
    }
    const found = validateSignup(values)
    setErrors(found)
    if (Object.keys(found).length > 0) return
    if (!token) {
      setStatus({ kind: 'error', message: 'Just a moment, we’re checking you’re not a robot.' })
      return
    }

    setStatus({ kind: 'submitting' })
    try {
      const result = await submit(values, token)
      setStatus({ kind: 'done', result })
      setValues(empty)
    } catch (err) {
      setStatus({
        kind: 'error',
        message: err instanceof Error ? err.message : 'Please try again.',
      })
      setToken(null)
      setCaptchaKey((k) => k + 1)
    }
  }

  if (status.kind === 'done') {
    return (
      <div role="status" className="bg-cream rounded-xl p-6 text-center">
        <h2 className="text-pine text-xl font-semibold">
          {status.result === 'created' ? 'You’re on the list!' : 'You’re already on the list!'}
        </h2>
        <p className="text-base">We’ll email you as soon as reservations open.</p>
      </div>
    )
  }

  const submitting = status.kind === 'submitting'

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      aria-labelledby="notify-heading"
      className="border-sage relative space-y-4 rounded-xl border-2 p-6"
    >
      <div className="text-center">
        <h2 id="notify-heading" className="text-pine text-xl font-semibold">
          Get notified when we open
        </h2>
        <p className="text-base">We’ll only use this to tell you about reservations.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          label="Name"
          name="name"
          autoComplete="name"
          value={values.name}
          onChange={(e) => update('name')(e.target.value)}
          error={errors.name}
          required
        />
        <FormField
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={(e) => update('email')(e.target.value)}
          error={errors.email}
          required
        />
      </div>
      <FormField
        label="Phone (optional)"
        name="phone"
        type="tel"
        autoComplete="tel"
        value={values.phone}
        onChange={(e) => update('phone')(e.target.value)}
        error={errors.phone}
      />
      <FormField
        multiline
        label="Anything we should know? (optional)"
        name="message"
        hint="Group size, dates you have in mind, or which package interests you."
        value={values.message}
        onChange={(e) => update('message')(e.target.value)}
        error={errors.message}
      />

      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          Website
          <input
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </label>
      </div>

      {siteKey && <Turnstile key={captchaKey} siteKey={siteKey} onToken={setToken} />}

      {status.kind === 'error' && (
        <p role="alert" className="text-center text-sm font-medium text-red-700">
          {status.message}
        </p>
      )}

      <div className="text-center">
        <button
          type="submit"
          disabled={submitting}
          className="bg-pine text-cream hover:bg-pine/90 rounded-lg px-6 py-2.5 font-semibold transition-colors disabled:opacity-60"
        >
          {submitting ? 'Signing you up…' : 'Notify me'}
        </button>
      </div>
    </form>
  )
}
