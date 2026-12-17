import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import App from './App'

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}

describe('App routing', () => {
  it('renders the home page with the main navigation', () => {
    renderAt('/')
    const nav = screen.getByRole('navigation', { name: 'Main' })
    expect(nav).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByText(/What Our Guests Are Saying/i)).toBeInTheDocument()
  })

  it('navigates to the packages page from the nav', async () => {
    renderAt('/')
    await userEvent.click(screen.getByRole('link', { name: 'Lodge Packages' }))
    expect(screen.getByRole('heading', { name: 'Available Packages' })).toBeInTheDocument()
    expect(screen.getByText(/Package 1: Entire Lodge/)).toBeInTheDocument()
  })

  it('opens an FAQ answer when its question is clicked', async () => {
    renderAt('/faq')
    const question = screen.getByText('Are pets allowed?')
    const details = question.closest('details')!
    expect(details).not.toHaveAttribute('open')
    await userEvent.click(question)
    expect(details).toHaveAttribute('open')
  })

  it('shows a not-found page for unknown routes', () => {
    renderAt('/does-not-exist')
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument()
  })
})
