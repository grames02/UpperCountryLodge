import { createClient, type SupabaseClient } from '@supabase/supabase-js'

export type TeamRole = 'owner' | 'admin' | 'member'

export interface Profile {
  id: string
  email: string
  full_name: string | null
  role: TeamRole
  created_at: string
}

export interface InterestSignup {
  id: string
  name: string
  email: string
  phone: string | null
  message: string | null
  created_at: string
}

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined

/**
 * The browser client, or null when the env vars aren't set (CI, or a fresh
 * clone). The publishable key is safe to ship: Row Level Security in the
 * database decides what each request may do.
 */
export const supabase: SupabaseClient | null = url && key ? createClient(url, key) : null

export const isSupabaseConfigured = supabase !== null
