import { useEffect, useState } from 'react'
import type { Testimonial } from '../data/testimonials'

interface TestimonialCarouselProps {
  testimonials: Testimonial[]
  /** Milliseconds between automatic slides. */
  interval?: number
}

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

const arrowClass =
  'text-cream hover:bg-white/15 flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors'

/**
 * Rotating guest quotes in a dark glass card.
 *
 * Accessibility: rotation pauses while the card is hovered or focused, and
 * never starts for users who prefer reduced motion. Screen readers hear
 * slide changes only when the user moves the slides themselves.
 */
export function TestimonialCarousel({ testimonials, interval = 7000 }: TestimonialCarouselProps) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [autoplay] = useState(() => !prefersReducedMotion())
  const count = testimonials.length

  const go = (next: number) => setIndex(((next % count) + count) % count)

  useEffect(() => {
    if (!autoplay || paused || count < 2) return
    const id = window.setInterval(() => setIndex((i) => (i + 1) % count), interval)
    return () => window.clearInterval(id)
  }, [autoplay, paused, count, interval])

  if (count === 0) return null
  const rotating = autoplay && !paused

  return (
    <section
      aria-roledescription="carousel"
      aria-label="What our guests are saying"
      className="glass-dark w-full max-w-xl rounded-2xl px-6 py-4 text-center lg:max-w-[46rem]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false)
      }}
    >
      <h2 className="text-cream mb-2 text-sm font-semibold tracking-[0.2em] uppercase [text-shadow:0_1px_2px_rgb(0_0_0/0.4)]">
        What Our Guests Are Saying
        <span aria-hidden="true" className="bg-sage mx-auto mt-2 block h-0.5 w-12 rounded-full" />
      </h2>

      {/*
        All slides share one grid cell, so the card is always as tall as the
        longest quote (no jumping) and slides can cross-fade.
      */}
      <div className="grid items-center" aria-live={rotating ? 'off' : 'polite'}>
        {testimonials.map((t, i) => (
          <figure
            key={t.quote}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
            aria-hidden={i !== index}
            className={`ease-smooth col-start-1 row-start-1 transition-opacity duration-700 ${
              i === index ? 'opacity-100' : 'pointer-events-none opacity-0'
            }`}
          >
            <blockquote className="text-base text-white/95 italic md:text-lg">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <figcaption className="text-cream/80 mt-2 text-sm">
              &mdash; {t.name}, {t.detail}
            </figcaption>
          </figure>
        ))}
      </div>

      {count > 1 && (
        <div className="mt-2 flex items-center justify-center gap-2">
          <button
            type="button"
            className={arrowClass}
            aria-label="Previous quote"
            onClick={() => go(index - 1)}
          >
            <svg viewBox="0 0 20 20" className="h-5 w-5" fill="currentColor" aria-hidden="true">
              <path d="M12.7 4.3a1 1 0 0 1 0 1.4L8.4 10l4.3 4.3a1 1 0 0 1-1.4 1.4l-5-5a1 1 0 0 1 0-1.4l5-5a1 1 0 0 1 1.4 0z" />
            </svg>
          </button>

          <div className="flex items-center gap-1">
            {testimonials.map((t, i) => (
              <button
                key={t.quote}
                type="button"
                aria-label={`Show quote ${i + 1}`}
                aria-current={i === index ? 'true' : undefined}
                onClick={() => go(i)}
                className="flex h-6 w-6 items-center justify-center"
              >
                <span
                  className={`block h-2 rounded-full transition-all duration-300 ${
                    i === index ? 'bg-cream w-5' : 'w-2 bg-white/40'
                  }`}
                />
              </button>
            ))}
          </div>

          <button
            type="button"
            className={arrowClass}
            aria-label="Next quote"
            onClick={() => go(index + 1)}
          >
            <svg viewBox="0 0 20 20" className="h-5 w-5" fill="currentColor" aria-hidden="true">
              <path d="M7.3 15.7a1 1 0 0 1 0-1.4l4.3-4.3-4.3-4.3a1 1 0 0 1 1.4-1.4l5 5a1 1 0 0 1 0 1.4l-5 5a1 1 0 0 1-1.4 0z" />
            </svg>
          </button>
        </div>
      )}
    </section>
  )
}
