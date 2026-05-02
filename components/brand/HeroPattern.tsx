/**
 * HeroPattern — full-width background pattern overlay for dark sections.
 * Renders the brand-delivered pluggedin-hero-pattern.svg via next/image.
 *
 * The SVG was authored on a navy background (it includes the fill).
 * We render it at the specified opacity so the parent navy background
 * shows through at full strength; the pattern sits on top at reduced opacity.
 *
 * opacity prop: 0–1. Page specs call for 0.15 (hero), 0.10 (closing CTAs),
 * 0.18 (ai-principles hero).
 */

import Image from 'next/image'

interface HeroPatternProps {
  /** 0–1 opacity — 0.15 for hero, 0.10 for closing CTA, 0.18 for AI principles */
  opacity?: number
  className?: string
}

export function HeroPattern({ opacity = 0.15, className = '' }: HeroPatternProps) {
  return (
    <div
      className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}
      aria-hidden="true"
      style={{ opacity }}
    >
      <Image
        src="/brand/pluggedin-hero-pattern.svg"
        alt=""
        fill
        className="object-cover"
        priority
        sizes="100vw"
      />
    </div>
  )
}
