'use client'

import { useEffect, useRef } from 'react'

/**
 * HeroVideo — full-bleed video background for hero sections.
 *
 * - autoplay muted loop playsInline (iOS-safe)
 * - Respects prefers-reduced-motion: pauses video, falls back to poster + dark gradient
 * - Sits absolutely behind parent content; parent must be `relative`
 *
 * Usage on a navy hero:
 *   <section className="relative bg-navy overflow-hidden">
 *     <HeroVideo src="/video/hero-motion-lines.mp4" overlayOpacity={0.7} />
 *     <div className="relative z-10">...content...</div>
 *   </section>
 */

interface HeroVideoProps {
  /** Path to the video file (relative to /public) */
  src: string
  /** Optional WebM source for smaller payload */
  webmSrc?: string
  /** Path to a poster image fallback */
  poster?: string
  /** Dark overlay opacity (0–1). Higher = more navy showing through. Default 0.7. */
  overlayOpacity?: number
  className?: string
}

export function HeroVideo({
  src,
  webmSrc,
  poster,
  overlayOpacity = 0.7,
  className = '',
}: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    // Pause if user prefers reduced motion
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reducedMotion.matches) {
      video.pause()
    }

    const handleChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        video.pause()
      } else {
        video.play().catch(() => {
          // Browser may block autoplay; ignore
        })
      }
    }

    reducedMotion.addEventListener('change', handleChange)
    return () => reducedMotion.removeEventListener('change', handleChange)
  }, [])

  return (
    <div
      className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster={poster}
        className="absolute inset-0 w-full h-full object-cover"
      >
        {webmSrc && <source src={webmSrc} type="video/webm" />}
        <source src={src} type="video/mp4" />
      </video>

      {/* Dark navy overlay for contrast over content */}
      <div
        className="absolute inset-0 bg-navy"
        style={{ opacity: overlayOpacity }}
      />
    </div>
  )
}
