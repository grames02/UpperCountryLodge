import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useEffect } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { NotifySignupForm } from './NotifySignupForm'

// Stand-in for the Cloudflare widget: hands back a token right away, unless
// the test uses the "no-token" site key to simulate a pending challenge
vi.mock('../../components/Turnstile', () => ({
  Turnstile({ siteKey, onToken }: { siteKey: string; onToken: (t: string | null) => void }) {
    useEffect(() => {
      if (siteKey !== 'no-token') onToken('test-token')
    }, [siteKey, onToken])
    return null
  },
}))

describe('NotifySignupForm', () => {
  it('shows validation errors and does not submit invalid input', async () => {
    const submit = vi.fn()
    render(<NotifySignupForm submit={submit} siteKey="test" />)

    await userEvent.click(screen.getByRole('button', { name: 'Notify me' }))

    expect(screen.getByText('Please enter your name.')).toBeInTheDocument()
    expect(screen.getByLabelText('Email')).toHaveAttribute('aria-invalid', 'true')
    expect(submit).not.toHaveBeenCalled()
  })

  it('submits valid input and shows a confirmation', async () => {
    const submit = vi.fn().mockResolvedValue('created')
    render(<NotifySignupForm submit={submit} siteKey="test" />)

    await userEvent.type(screen.getByLabelText('Name'), 'Jane Doe')
    await userEvent.type(screen.getByLabelText('Email'), 'jane@example.com')
    await userEvent.click(screen.getByRole('button', { name: 'Notify me' }))

    expect(submit).toHaveBeenCalledWith(
      { name: 'Jane Doe', email: 'jane@example.com', phone: '', message: '' },
      'test-token',
    )
    expect(await screen.findByText('You’re on the list!')).toBeInTheDocument()
  })

  it('tells returning visitors they are already signed up', async () => {
    const submit = vi.fn().mockResolvedValue('already-signed-up')
    render(<NotifySignupForm submit={submit} siteKey="test" />)

    await userEvent.type(screen.getByLabelText('Name'), 'Jane Doe')
    await userEvent.type(screen.getByLabelText('Email'), 'jane@example.com')
    await userEvent.click(screen.getByRole('button', { name: 'Notify me' }))

    expect(await screen.findByText('You’re already on the list!')).toBeInTheDocument()
  })

  it('shows an error message when the request fails', async () => {
    const submit = vi.fn().mockRejectedValue(new Error('Something went wrong.'))
    render(<NotifySignupForm submit={submit} siteKey="test" />)

    await userEvent.type(screen.getByLabelText('Name'), 'Jane Doe')
    await userEvent.type(screen.getByLabelText('Email'), 'jane@example.com')
    await userEvent.click(screen.getByRole('button', { name: 'Notify me' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('Something went wrong.')
  })

  it('waits for the CAPTCHA before submitting', async () => {
    const submit = vi.fn()
    render(<NotifySignupForm submit={submit} siteKey="no-token" />)

    await userEvent.type(screen.getByLabelText('Name'), 'Jane Doe')
    await userEvent.type(screen.getByLabelText('Email'), 'jane@example.com')
    await userEvent.click(screen.getByRole('button', { name: 'Notify me' }))

    expect(await screen.findByRole('alert')).toHaveTextContent(/not a robot/)
    expect(submit).not.toHaveBeenCalled()
  })
})
