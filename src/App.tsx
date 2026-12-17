import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router'
import { Layout } from './components/layout/Layout'
import { ContactPage } from './pages/ContactPage'
import { FaqPage } from './pages/FaqPage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { OurStoryPage } from './pages/OurStoryPage'
import { PackagesPage } from './pages/PackagesPage'

// Separate bundle: only downloaded when someone visits /admin
const AdminApp = lazy(() => import('./features/admin/AdminApp'))

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="packages" element={<PackagesPage />} />
        <Route path="our-story" element={<OurStoryPage />} />
        <Route path="faq" element={<FaqPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
      <Route
        path="admin/*"
        element={
          <Suspense fallback={<p className="text-cream p-8 text-center">Loading…</p>}>
            <AdminApp />
          </Suspense>
        }
      />
    </Routes>
  )
}
