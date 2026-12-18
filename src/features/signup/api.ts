import { invokeFunction } from '../../lib/functions'
import { toSignupRow, type SignupInput } from './validation'

export type SignupResult = 'created' | 'already-signed-up'

/**
 * Sign-ups go through the submit-signup Edge Function, which verifies the
 * Turnstile token before saving. Visitors can't insert into the table directly.
 */
export async function submitSignup(input: SignupInput, turnstileToken: string) {
  const data = await invokeFunction<{ result: SignupResult }>('submit-signup', {
    ...toSignupRow(input),
    turnstileToken,
  })
  return data.result
}
