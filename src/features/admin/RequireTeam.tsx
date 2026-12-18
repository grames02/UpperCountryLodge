import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router'
import { useAuth } from '../auth/authContext'
import { canManageTeam } from './permissions'

interface RequireTeamProps {
  children: ReactNode
  /** Only allow admins (not regular members). */
  adminOnly?: boolean
}

/**
 * Route guard for the admin area. This is for the user experience only:
 * the real protection is Row Level Security and the Edge Function's admin
 * check, which apply no matter what the browser does.
 */
export function RequireTeam({ children, adminOnly = false }: RequireTeamProps) {
  const { loading, session, profile } = useAuth()
  const location = useLocation()

  if (loading) {
    return <p className="text-cream p-8 text-center">Loading…</p>
  }
  if (!session) {
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />
  }
  if (!profile) {
    return (
      <p className="text-cream p-8 text-center">
        This account doesn&rsquo;t have access to the admin area.
      </p>
    )
  }
  if (adminOnly && !canManageTeam(profile.role)) {
    return <Navigate to="/admin" replace />
  }
  return children
}
