import { useEffect, useState } from 'react'

/**
 * True once the page has scrolled past `enterAt` pixels, and stays true until
 * it scrolls back above `exitAt`. The gap (hysteresis) stops the state from
 * flickering when the user stops scrolling right at the threshold.
 */
export function useScrolled(enterAt = 40, exitAt = 12): boolean {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const y = window.scrollY
      setScrolled((prev) => (prev ? y > exitAt : y > enterAt))
    }
    // Read scroll position at most once per animation frame
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [enterAt, exitAt])

  return scrolled
}
