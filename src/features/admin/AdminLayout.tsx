import type { ReactNode } from 'react'
import { Link, NavLink, Outlet } from 'react-router'
import { site } from '../../config/site'
import { useAuth } from '../auth/authContext'
import { canManageTeam } from './permissions'

function tabClass({ isActive }: { isActive: boolean }) {
  return `rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
    isActive ? 'bg-pine text-cream' : 'text-ink hover:bg-cream-dark'
  }`
}

export function AdminLayout() {
  const { session, profile, signOut } = useAuth()

  return (
    <div className="min-h-screen">
      {/* React 19 hoists these into <head>: keep the admin area out of search results */}
      <title>{`Admin | ${site.name}`}</title>
      <meta name="robots" content="noindex, nofollow" />

      <header className="bg-cream shadow-sm">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <Link to="/" className="text-bark font-serif text-xl">
            {site.name} <span className="text-ink/60 font-sans text-sm">Admin</span>
          </Link>
          {session && profile && (
            <nav aria-label="Admin" className="flex flex-wrap items-center gap-1">
              <NavLink to="/admin" end className={tabClass}>
                Sign-ups
              </NavLink>
              {canManageTeam(profile.role) && (
                <NavLink to="/admin/team" className={tabClass}>
                  Team
                </NavLink>
              )}
              <NavLink to="/admin/account" className={tabClass}>
                Account
              </NavLink>
              <button
                type="button"
                onClick={() => void signOut()}
                className="text-ink hover:bg-cream-dark rounded-lg px-3 py-1.5 text-sm font-medium"
              >
                Sign out
              </button>
            </nav>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  )
}

export function AdminCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl bg-white p-6 shadow-lg">
      <h1 className="text-pine mb-4 text-2xl font-semibold">{title}</h1>
      {children}
    </section>
  )
}
