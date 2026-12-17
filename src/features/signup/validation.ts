export interface SignupInput {
  name: string
  email: string
  phone: string
  message: string
}

export type SignupErrors = Partial<Record<keyof SignupInput, string>>

const EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]+$/
// Digits plus common phone punctuation, e.g. (435) 555-0123 or +1 435 555 0123
const PHONE_PATTERN = /^[\d\s()+.-]{7,30}$/

/** Mirrors the database's check constraints, so users get friendly errors first. */
export function validateSignup(input: SignupInput): SignupErrors {
  const errors: SignupErrors = {}
  const name = input.name.trim()
  const email = input.email.trim()
  const phone = input.phone.trim()

  if (!name) errors.name = 'Please enter your name.'
  else if (name.length > 100) errors.name = 'Name must be 100 characters or fewer.'

  if (!email) errors.email = 'Please enter your email address.'
  else if (email.length > 254 || !EMAIL_PATTERN.test(email))
    errors.email = 'Please enter a valid email address.'

  if (phone && !PHONE_PATTERN.test(phone)) errors.phone = 'Please enter a valid phone number.'

  if (input.message.trim().length > 1000)
    errors.message = 'Message must be 1000 characters or fewer.'

  return errors
}

/** Trim values and turn empty optional fields into null for the database. */
export function toSignupRow(input: SignupInput) {
  return {
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
    phone: input.phone.trim() || null,
    message: input.message.trim() || null,
  }
}
