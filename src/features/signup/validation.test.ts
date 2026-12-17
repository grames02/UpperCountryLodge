import { describe, expect, it } from 'vitest'
import { toSignupRow, validateSignup, type SignupInput } from './validation'

const valid: SignupInput = { name: 'Jane Doe', email: 'jane@example.com', phone: '', message: '' }

describe('validateSignup', () => {
  it('accepts a valid sign-up with optional fields empty', () => {
    expect(validateSignup(valid)).toEqual({})
  })

  it('requires a name and a valid email', () => {
    expect(validateSignup({ ...valid, name: '  ', email: 'not-an-email' })).toEqual({
      name: 'Please enter your name.',
      email: 'Please enter a valid email address.',
    })
  })

  it('accepts common phone formats and rejects junk', () => {
    expect(validateSignup({ ...valid, phone: '(435) 555-0123' })).toEqual({})
    expect(validateSignup({ ...valid, phone: '+1 435 555 0123' })).toEqual({})
    expect(validateSignup({ ...valid, phone: 'call me' }).phone).toBeDefined()
  })

  it('limits message length to match the database', () => {
    expect(validateSignup({ ...valid, message: 'x'.repeat(1001) }).message).toBeDefined()
  })
})

describe('toSignupRow', () => {
  it('trims, lowercases email, and turns empty optional fields into null', () => {
    expect(
      toSignupRow({ name: ' Jane ', email: ' Jane@Example.COM ', phone: ' ', message: '' }),
    ).toEqual({ name: 'Jane', email: 'jane@example.com', phone: null, message: null })
  })
})
