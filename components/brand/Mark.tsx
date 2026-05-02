/**
 * Mark — the square integration mark standalone.
 * Uses brand-delivered SVGs from public/brand/.
 *
 * theme='navy'     → navy mark on transparent bg (default, light surfaces)
 * theme='light'    → navy on off-white framed bg
 * theme='bare'     → mark only, no fill background
 */

import Image from 'next/image'

interface MarkProps {
  /** Size in pixels (square) */
  size?: number
  theme?: 'navy' | 'light' | 'bare'
  className?: string
}

function getSrc(theme: 'navy' | 'light' | 'bare'): string {
  switch (theme) {
    case 'light':
      return '/brand/pluggedin-mark-light-square.svg'
    case 'bare':
      return '/brand/pluggedin-mark-only.svg'
    case 'navy':
    default:
      return '/brand/pluggedin-mark-navy-square.svg'
  }
}

export function Mark({ size = 40, theme = 'navy', className = '' }: MarkProps) {
  return (
    <Image
      src={getSrc(theme)}
      alt="PluggedIn Advisory mark"
      width={size}
      height={size}
      aria-hidden="true"
      className={className}
    />
  )
}
