import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { Testimonial } from '../data/testimonials'
import { TestimonialCarousel } from './TestimonialCarousel'

const quotes: Testimonial[] = [
  { quote: 'First quote', name: 'A', detail: 'x' },
  { quote: 'Second quote', name: 'B', detail: 'y' },
  { quote: 'Third quote', name: 'C', detail: 'z' },
]

/** The visible slide is the one not hidden from assistive tech. */
function currentQuote() {
  return screen
    .getAllByRole('group', { hidden: true })
    .find((el) => el.getAttribute('aria-hidden') !== 'true')
    ?.querySelector('blockquote')?.textContent
}

afterEach(() => {
  vi.useRealTimers()
})

describe('TestimonialCarousel', () => {
  it('moves forward and backward with the arrows, wrapping around', () => {
    render(<TestimonialCarousel testimonials={quotes} />)
    expect(currentQuote()).toContain('First quote')

    fireEvent.click(screen.getByRole('button', { name: 'Next quote' }))
    expect(currentQuote()).toContain('Second quote')

    fireEvent.click(screen.getByRole('button', { name: 'Previous quote' }))
    fireEvent.click(screen.getByRole('button', { name: 'Previous quote' }))
    expect(currentQuote()).toContain('Third quote')
  })

  it('jumps to a quote from its dot', () => {
    render(<TestimonialCarousel testimonials={quotes} />)
    fireEvent.click(screen.getByRole('button', { name: 'Show quote 3' }))
    expect(currentQuote()).toContain('Third quote')
    expect(screen.getByRole('button', { name: 'Show quote 3' })).toHaveAttribute(
      'aria-current',
      'true',
    )
  })

  it('advances automatically, and pauses while hovered', () => {
    vi.useFakeTimers()
    render(<TestimonialCarousel testimonials={quotes} interval={1000} />)

    act(() => vi.advanceTimersByTime(1000))
    expect(currentQuote()).toContain('Second quote')

    fireEvent.mouseEnter(screen.getByRole('region', { name: 'What our guests are saying' }))
    act(() => vi.advanceTimersByTime(3000))
    expect(currentQuote()).toContain('Second quote')
  })
})
