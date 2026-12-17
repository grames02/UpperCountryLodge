import { supabase } from '../../lib/supabase'
import { toSignupRow, type SignupInput } from './validation'

export type SignupResult = 'created' | 'already-signed-up'

const UNIQUE_VIOLATION = '23505'

export async function submitSignup(input: SignupInput): Promise<SignupResult> {
  if (!supabase) throw new Error('Sign-ups are not available right now.')

  // No .select() afterwards: visitors may insert but not read the table
  const { error } = await supabase.from('interest_signups').insert(toSignupRow(input))

  if (error?.code === UNIQUE_VIOLATION) return 'already-signed-up'
  if (error) throw new Error('Something went wrong. Please try again in a moment.')
  return 'created'
}
