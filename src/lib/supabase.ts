import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { isSupabaseConfigured, supabasePublishableKey, supabaseUrl } from './env'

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

/**
 * The browser client, or null when the env vars aren't set (CI, or a fresh
 * clone). The publishable key is safe to ship: Row Level Security in the
 * database decides what each request may do.
 */
export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabasePublishableKey!)
  : null

export { isSupabaseConfigured }
