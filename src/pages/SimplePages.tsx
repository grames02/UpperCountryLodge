import { Link } from 'react-router'
import { PageSection } from '../components/PageSection'

export function OurStoryPage() {
  return (
    <PageSection title="Our Story">
      <p>Our family&rsquo;s story is coming soon.</p>
    </PageSection>
  )
}

export function FaqPage() {
  return (
    <PageSection title="Common Questions">
      <p>Answers to common questions are coming soon.</p>
    </PageSection>
  )
}

export function ContactPage() {
  return (
    <PageSection title="Contact Us">
      <p>
        The lodge is still under construction. A sign-up form to get notified when we open is coming
        soon.
      </p>
    </PageSection>
  )
}

export function NotFoundPage() {
  return (
    <PageSection title="Page not found">
      <p>
        We couldn&rsquo;t find that page.{' '}
        <Link to="/" className="text-pine font-medium underline">
          Head back home
        </Link>
        .
      </p>
    </PageSection>
  )
}
