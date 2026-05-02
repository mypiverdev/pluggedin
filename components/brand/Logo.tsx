/**
 * Logo — horizontal lockup or mark-only, in navy or inverted themes.
 *
 * variant='horizontal' → mark + wordmark (default, header use)
 * variant='mark'       → square mark only
 *
 * theme='navy'     → navy on transparent (light bg)
 * theme='inverted' → inverted/light wordmark (dark bg)
 * theme='light'    → alias for inverted
 *
 * Uses brand-delivered SVGs from public/brand/.
 */

import Image from 'next/image'

interface LogoProps {
  variant?: 'horizontal' | 'mark'
  theme?: 'navy' | 'inverted' | 'light'
  height?: number
  className?: string
}

// Horizontal: viewBox 500×150 → aspect 500/150 ≈ 3.333 (per canonical SVG)
const HORIZONTAL_ASPECT = 500 / 150

// Mark: viewBox 150×150 → square (per canonical SVG)

export function Logo({
  variant = 'horizontal',
  theme = 'navy',
  height = 32,
  className = '',
}: LogoProps) {
  const isDark = theme === 'inverted' || theme === 'light'

  if (variant === 'mark') {
    // Pick the right mark file
    let src: string
    if (isDark) {
      // light mark — navy on off-white bg
      src = '/brand/pluggedin-mark-light-square.svg'
    } else {
      // navy mark on transparent
      src = '/brand/pluggedin-mark-navy-square.svg'
    }

    return (
      <Image
        src={src}
        alt="PluggedIn Advisory mark"
        width={height}
        height={height}
        className={className}
        priority
      />
    )
  }

  // Horizontal
  const src = isDark
    ? '/brand/pluggedin-logo-horizontal-inverted.svg'
    : '/brand/pluggedin-logo-horizontal-navy.svg'

  const width = Math.round(height * HORIZONTAL_ASPECT)

  return (
    <Image
      src={src}
      alt="PluggedIn Advisory"
      width={width}
      height={height}
      className={className}
      priority
    />
  )
}
