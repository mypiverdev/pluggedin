'use client'
import { useEffect, useRef, useState } from 'react'

/**
 * useInView — triggers once when the observed element enters the viewport.
 * Used for scroll-triggered fade-in-up entrance animations on below-fold sections.
 * Disconnects after the first intersection to avoid re-triggering on scroll-up.
 * Respects prefers-reduced-motion via the CSS side (`.animate-on-scroll` / `.in-view`
 * classes) — no JS check needed here; the CSS rule handles the media query.
 */
export function useInView<T extends HTMLElement>(options?: IntersectionObserverInit) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15, ...options }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [options])

  return { ref, inView }
}
