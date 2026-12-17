import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import { navLinks, site } from '../../config/site'
import { useScrolled } from '../../hooks/useScrolled'
import { TreeIcon } from './TreeIcon'

const linkBase =
  'rounded-lg px-5 py-2 text-center text-base font-medium whitespace-nowrap transition-colors duration-200'

function navClass({ isActive }: { isActive: boolean }) {
  return isActive
    ? `${linkBase} bg-pine text-cream shadow-sm`
    : `${linkBase} bg-sage text-ink hover:bg-sage-dark hover:text-cream`
}

/** Shared timing so every part of the header moves together. */
const motion = 'duration-500 ease-smooth'

/**
 * Fixed header. It sits outside the page flow (Layout adds matching top
 * padding), so shrinking it never shifts the page or the scroll position.
 * The cream and glass backgrounds are separate layers that cross-fade,
 * because backdrop-filter itself can't be smoothly animated.
 */
export function Header() {
  const scrolled = useScrolled()
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        aria-hidden="true"
        className={`bg-cream absolute inset-0 transition-opacity ${motion} ${
          scrolled ? 'opacity-0' : 'opacity-100'
        }`}
      />
      <div
        aria-hidden="true"
        className={`glass-cream absolute inset-0 rounded-b-2xl border-t-0 transition-opacity ${motion} ${
          scrolled ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <div className="relative mx-auto max-w-6xl px-4">
        <div
          className={`flex h-16 items-center justify-between md:justify-center md:transition-[height] ${motion} ${
            scrolled ? 'md:h-14' : 'md:h-[6.5rem]'
          }`}
        >
          <Link to="/" className="flex flex-col items-center" onClick={closeMenu}>
            <span
              className={`text-bark font-serif text-2xl md:text-4xl md:transition-transform ${motion} ${
                scrolled ? 'md:scale-[0.7]' : ''
              }`}
            >
              {site.name}
            </span>
            <span
              aria-hidden="true"
              className={`hidden items-center gap-2 overflow-hidden transition-[opacity,max-height,margin] md:flex ${motion} ${
                scrolled ? 'mt-0 max-h-0 opacity-0' : 'mt-1 max-h-10 opacity-100'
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
          className={`${menuOpen ? 'flex' : 'hidden'} flex-col gap-2 pb-4 md:flex md:flex-row md:items-start md:justify-center md:gap-4 md:pb-0 md:transition-[height] lg:gap-8 ${motion} ${
            scrolled ? 'md:h-14' : 'md:h-16'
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
