import { describe, expect, it } from 'vitest'
import { signupsToCsv } from './api'

const row = {
  id: '1',
  name: 'Jane "JJ" Doe',
  email: 'jane@example.com',
  phone: null,
  message: 'Family reunion, 20 people',
  created_at: '2026-12-17T12:00:00.000Z',
}

describe('signupsToCsv', () => {
  it('writes a header and quoted, escaped rows', () => {
    const [header, line] = signupsToCsv([row]).split('\r\n')
    expect(header).toBe('"Name","Email","Phone","Message","Signed up"')
    expect(line).toBe(
      '"Jane ""JJ"" Doe","jane@example.com","","Family reunion, 20 people","2026-12-17T12:00:00.000Z"',
    )
  })

  it('neutralizes values that a spreadsheet would run as formulas', () => {
    const csv = signupsToCsv([{ ...row, name: '=HYPERLINK("http://evil")' }])
    expect(csv).toContain(`"'=HYPERLINK(""http://evil"")"`)
  })
})
