import { useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase, type Profile } from '../../lib/supabase'
import { AuthContext, type AuthState } from './authContext'

async function fetchProfile(userId: string): Promise<Profile | null> {
  if (!supabase) return null
  const { data } = await supabase.from('profiles').select('*').eq('id', userId).maybeSingle()
  return (data as Profile | null) ?? null
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(supabase !== null)
  const [session, setSession] = useState<Session | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)

  useEffect(() => {
    if (!supabase) return

    let currentUserId: string | null | undefined // undefined = not checked yet
    let cancelled = false

    // Fires once on startup with the stored session, then on login, logout,
    // and token refreshes
    const { data } = supabase.auth.onAuthStateChange((_event, next) => {
      setSession(next)
      const userId = next?.user.id ?? null
      if (userId === currentUserId) return // e.g. a token refresh: profile unchanged
      currentUserId = userId

      // Hold "loading" until the profile matches the new user, so a fresh
      // login never briefly looks like "no access"
      setLoading(true)
      // Don't await Supabase calls inside this callback (it can deadlock); defer instead
      setTimeout(async () => {
        const nextProfile = userId ? await fetchProfile(userId) : null
        if (cancelled || currentUserId !== userId) return
        setProfile(nextProfile)
        setLoading(false)
      }, 0)
    })
    return () => {
      cancelled = true
      data.subscription.unsubscribe()
    }
  }, [])

  const value = useMemo<AuthState>(
    () => ({
      loading,
      session,
      profile,
      async signIn(email, password) {
        if (!supabase) throw new Error('Login is not available right now.')
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw new Error('Incorrect email or password.')
      },
      async signOut() {
        await supabase?.auth.signOut()
      },
    }),
    [loading, session, profile],
  )

  return <AuthContext value={value}>{children}</AuthContext>
}
