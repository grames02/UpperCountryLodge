import { describe, expect, it } from 'vitest'
import { assignableRoles, canManageTeam, canRemove } from './permissions'

const owner = { id: 'o', role: 'owner' as const }
const admin = { id: 'a', role: 'admin' as const }
const admin2 = { id: 'a2', role: 'admin' as const }
const member = { id: 'm', role: 'member' as const }

describe('team permissions', () => {
  it('lets owners and admins manage the team, not members', () => {
    expect(canManageTeam('owner')).toBe(true)
    expect(canManageTeam('admin')).toBe(true)
    expect(canManageTeam('member')).toBe(false)
  })

  it('only lets the owner create admins, and nobody create owners', () => {
    expect(assignableRoles('owner')).toEqual(['member', 'admin'])
    expect(assignableRoles('admin')).toEqual(['member'])
    expect(assignableRoles('member')).toEqual([])
  })

  it('never allows removing the owner, or yourself', () => {
    expect(canRemove(admin, owner)).toBe(false)
    expect(canRemove(owner, owner)).toBe(false)
    expect(canRemove(admin, admin)).toBe(false)
  })

  it('lets the owner remove admins and members', () => {
    expect(canRemove(owner, admin)).toBe(true)
    expect(canRemove(owner, member)).toBe(true)
  })

  it('lets admins remove members but not other admins', () => {
    expect(canRemove(admin, member)).toBe(true)
    expect(canRemove(admin, admin2)).toBe(false)
  })

  it('does not let members remove anyone', () => {
    expect(canRemove(member, { id: 'm2', role: 'member' })).toBe(false)
  })
})
