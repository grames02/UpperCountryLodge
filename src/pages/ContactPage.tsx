import { PageSection } from '../components/PageSection'
import { site } from '../config/site'
import { lazy, Suspense } from 'react'
import { isSupabaseConfigured, turnstileSiteKey } from '../lib/env'

// Loaded on demand, so the Supabase library isn't in the main bundle
const NotifySignupForm = lazy(() =>
  import('../features/signup/NotifySignupForm').then((m) => ({ default: m.NotifySignupForm })),
)

// TODO: placeholder details. Add real contact info before launch.
const details = [
  { label: 'Location', value: `${site.location}, in the Uinta Basin` },
  { label: 'Status', value: 'Under construction. Opening date coming soon.' },
  { label: 'Response time', value: 'We usually reply within one or two days.' },
]

export function ContactPage() {
  return (
    <PageSection title="Contact Us">
      <p>
        The lodge is still under construction, but we would love to hear from you. Leave your
        contact information and we will let you know as soon as reservations open.
      </p>

      <dl className="grid gap-4 sm:grid-cols-3">
        {details.map((d) => (
          <div key={d.label} className="bg-cream rounded-xl p-4">
            <dt className="text-pine text-sm font-semibold tracking-wide uppercase">{d.label}</dt>
            <dd className="mt-1 text-base">{d.value}</dd>
          </div>
        ))}
      </dl>

      {isSupabaseConfigured && turnstileSiteKey ? (
        <Suspense fallback={<div className="border-sage min-h-96 rounded-xl border-2" />}>
          <NotifySignupForm />
        </Suspense>
      ) : (
        <div className="border-sage rounded-xl border-2 border-dashed p-6 text-center">
          <h2 className="text-pine text-xl font-semibold">Get notified when we open</h2>
          <p className="text-base">The sign-up form is coming soon.</p>
        </div>
      )}

      <h2 className="text-pine pt-2 text-2xl font-semibold">Planning a group stay?</h2>
      <p>
        Family reunions, church retreats, and hunting or fishing groups are what the lodge was made
        for. When you reach out, tell us your group size, the dates you have in mind, and which
        package interests you, and we will help you find the right fit.
      </p>
    </PageSection>
  )
}
