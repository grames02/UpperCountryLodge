import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import { navLinks, site } from '../../config/site'
import { useScrolled } from '../../hooks/useScrolled'
import { TreeIcon } from './TreeIcon'

const linkBase =
  'rounded-lg px-5 py-2 text-center text-base font-medium transition-colors whitespace-nowrap'

function navClass({ isActive }: { isActive: boolean }) {
  return isActive
    ? `${linkBase} bg-pine text-cream shadow-sm`
    : `${linkBase} bg-sage text-ink hover:bg-sage-dark hover:text-cream`
}

export function Header() {
  const scrolled = useScrolled()
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass rounded-b-2xl border-t-0' : 'bg-cream'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4">
        <div
          className={`flex items-center justify-between transition-all duration-300 md:flex-col md:justify-center ${
            scrolled ? 'py-2' : 'py-3 md:pt-4 md:pb-2'
          }`}
        >
          <Link to="/" className="group flex flex-col items-center" onClick={closeMenu}>
            <span
              className={`text-bark font-serif transition-all duration-300 ${
                scrolled ? 'text-xl md:text-2xl' : 'text-2xl md:text-4xl'
              }`}
            >
              {site.name}
            </span>
            <span
              className={`flex items-center gap-2 transition-all duration-300 ${
                scrolled ? 'hidden' : 'mt-1 hidden md:flex'
              }`}
            >
              <span className="bg-sage h-0.5 w-40 rounded-full lg:w-60" />
              <TreeIcon className="text-pine h-8 w-10" />
              <span className="bg-sage h-0.5 w-40 rounded-full lg:w-60" />
            </span>
          </Link>

          <button
            type="button"
            className="text-bark hover:bg-cream-dark/60 rounded-lg p-2 md:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-7 w-7"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              {menuOpen ? (
                <path strokeLinecap="round" d="M6 6l12 12M18 6 6 18" />
              ) : (
                <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>

        <nav
          id="site-nav"
          aria-label="Main"
          className={`${menuOpen ? 'flex' : 'hidden'} flex-col gap-2 pb-4 md:flex md:flex-row md:justify-center md:gap-4 lg:gap-8 ${
            scrolled ? 'md:pb-2' : 'md:pb-4'
          }`}
        >
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} end className={navClass} onClick={closeMenu}>
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
