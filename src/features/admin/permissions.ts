import type { TeamRole } from '../../lib/supabase'

/**
 * Who can do what in the admin area. These mirror the manage-users Edge
 * Function, which is what actually enforces them; the UI uses these only to
 * decide which buttons and options to show.
 */

/** Owners and admins can open the Team page. */
export function canManageTeam(role: TeamRole | undefined): boolean {
  return role === 'owner' || role === 'admin'
}

/** Roles this person may give to a new team member. */
export function assignableRoles(role: TeamRole | undefined): TeamRole[] {
  if (role === 'owner') return ['member', 'admin']
  if (role === 'admin') return ['member']
  return []
}

/** Whether `me` may remove `target` from the team. */
export function canRemove(
  me: { id: string; role: TeamRole } | null,
  target: { id: string; role: TeamRole },
): boolean {
  if (!me || me.id === target.id || target.role === 'owner') return false
  if (me.role === 'owner') return true
  return me.role === 'admin' && target.role === 'member'
}

export const roleLabels: Record<TeamRole, string> = {
  owner: 'Owner',
  admin: 'Admin',
  member: 'Member',
}
