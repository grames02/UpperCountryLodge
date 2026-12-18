import { render, screen } from '@testing-library/react'
import type { Session } from '@supabase/supabase-js'
import { MemoryRouter, Route, Routes } from 'react-router'
import { describe, expect, it } from 'vitest'
import type { Profile } from '../../lib/supabase'
import { AuthContext, type AuthState } from '../auth/authContext'
import { RequireTeam } from './RequireTeam'

const session = { user: { id: 'u1' } } as Session
const member: Profile = {
  id: 'u1',
  email: 'member@example.com',
  full_name: null,
  role: 'member',
  created_at: '2026-12-17T00:00:00Z',
}

function renderGuarded(auth: Partial<AuthState>, adminOnly = false) {
  const value: AuthState = {
    loading: false,
    session: null,
    profile: null,
    signIn: async () => {},
    signOut: async () => {},
    ...auth,
  }
  return render(
    <AuthContext value={value}>
      <MemoryRouter initialEntries={['/admin/team']}>
        <Routes>
          <Route path="/admin/login" element={<p>Login page</p>} />
          <Route path="/admin" element={<p>Dashboard</p>} />
          <Route
            path="/admin/team"
            element={
              <RequireTeam adminOnly={adminOnly}>
                <p>Secret team page</p>
              </RequireTeam>
            }
          />
        </Routes>
      </MemoryRouter>
    </AuthContext>,
  )
}

describe('RequireTeam', () => {
  it('sends logged-out visitors to the login page', () => {
    renderGuarded({})
    expect(screen.getByText('Login page')).toBeInTheDocument()
  })

  it('blocks logged-in accounts that are not on the team', () => {
    renderGuarded({ session })
    expect(screen.getByText(/doesn.t have access/)).toBeInTheDocument()
    expect(screen.queryByText('Secret team page')).not.toBeInTheDocument()
  })

  it('lets team members in', () => {
    renderGuarded({ session, profile: member })
    expect(screen.getByText('Secret team page')).toBeInTheDocument()
  })

  it('keeps members out of admin-only pages', () => {
    renderGuarded({ session, profile: member }, true)
    expect(screen.getByText('Dashboard')).toBeInTheDocument()
  })

  it('lets the owner into admin-only pages', () => {
    renderGuarded({ session, profile: { ...member, role: 'owner' } }, true)
    expect(screen.getByText('Secret team page')).toBeInTheDocument()
  })

  it('lets admins into admin-only pages', () => {
    renderGuarded({ session, profile: { ...member, role: 'admin' } }, true)
    expect(screen.getByText('Secret team page')).toBeInTheDocument()
  })
})
