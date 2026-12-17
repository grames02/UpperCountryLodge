import { Link } from 'react-router'
import { site } from '../../config/site'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="bg-sage text-ink">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p>
          &copy; {year} {site.name} &middot; {site.location}
        </p>
        <Link to="/contact" className="font-medium underline-offset-4 hover:underline">
          Contact us
        </Link>
      </div>
    </footer>
  )
}
