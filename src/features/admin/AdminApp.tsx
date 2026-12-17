import { Navigate, Route, Routes } from 'react-router'
import { AuthProvider } from '../auth/AuthProvider'
import { AccountPage } from './AccountPage'
import { AdminLayout } from './AdminLayout'
import { LoginPage } from './LoginPage'
import { RequireTeam } from './RequireTeam'
import { SignupsPage } from './SignupsPage'
import { TeamPage } from './TeamPage'

/** Everything under /admin. Lazy-loaded so public visitors never download it. */
export default function AdminApp() {
  return (
    <AuthProvider>
      <Routes>
        <Route element={<AdminLayout />}>
          <Route path="login" element={<LoginPage />} />
          <Route
            index
            element={
              <RequireTeam>
                <SignupsPage />
              </RequireTeam>
            }
          />
          <Route
            path="team"
            element={
              <RequireTeam adminOnly>
                <TeamPage />
              </RequireTeam>
            }
          />
          <Route
            path="account"
            element={
              <RequireTeam>
                <AccountPage />
              </RequireTeam>
            }
          />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Route>
      </Routes>
    </AuthProvider>
  )
}
