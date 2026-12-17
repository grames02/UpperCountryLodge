import { Link } from 'react-router'
import { PageSection } from '../components/PageSection'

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
