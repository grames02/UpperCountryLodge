import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { Footer } from './Footer'
import { Header } from './Header'

export function Layout() {
  const { pathname } = useLocation()

  // Start each page at the top, like a normal site navigation would
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="bg-cream text-pine sr-only z-[60] rounded px-4 py-2 focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        Skip to content
      </a>
      <Header />
      {/* Top padding matches the fixed header's full (unscrolled) height */}
      <main id="main" className="flex-1 pt-16 md:pt-[10.5rem]">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
