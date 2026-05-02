/**
 * AnimatedMark — inline-rendered brand mark with stroke-dashoffset
 * "drawing" animation. Server Component (CSS-only motion, no client JS).
 *
 * The SVG paths are inlined here (not via <Image>) so CSS can target the
 * stroke-dashoffset property on each path. CSS lives in globals.css under
 * the @keyframes draw-mark and the .animated-mark__stroke selector.
 *
 * Usage: drop in any section. Pass theme="dark" for inverted (off-white top stroke).
 */

interface AnimatedMarkProps {
  theme?: 'light' | 'dark'
  className?: string
  /** Width in pixels. Height auto-scales. */
  width?: number
}

export function AnimatedMark({
  theme = 'dark',
  className = '',
  width = 200,
}: AnimatedMarkProps) {
  const topStroke = theme === 'dark' ? '#FFFFFF' : '#0C1A2B'

  return (
    <svg
      viewBox="0 0 120 100"
      width={width}
      height={(width * 100) / 120}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="PluggedIn Advisory mark, animated"
      className={`animated-mark ${className}`}
    >
      <defs>
        <linearGradient id="anim-up" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1D4EDB" />
          <stop offset="100%" stopColor="#00B2A9" />
        </linearGradient>
        <linearGradient id="anim-down" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00B2A9" />
          <stop offset="100%" stopColor="#1D4EDB" />
        </linearGradient>
        <mask id="anim-gap">
          <rect x="0" y="0" width="120" height="100" fill="white" />
          <circle cx="60" cy="50" r="7" fill="black" />
        </mask>
      </defs>

      <g opacity="0.9" mask="url(#anim-gap)">
        <path
          className="animated-mark__stroke animated-mark__stroke--1"
          fill="none"
          strokeWidth={14}
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="url(#anim-up)"
          d="M 15 75 L 35 75 C 48 75, 52 50, 60 50 C 68 50, 72 25, 85 25 L 105 25"
        />
        <path
          className="animated-mark__stroke animated-mark__stroke--2"
          fill="none"
          strokeWidth={14}
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="url(#anim-down)"
          d="M 15 50 L 35 50 C 48 50, 52 50, 60 50 C 68 50, 72 75, 85 75 L 105 75"
        />
        <path
          className="animated-mark__stroke animated-mark__stroke--3"
          fill="none"
          strokeWidth={14}
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke={topStroke}
          d="M 15 25 L 35 25 C 48 25, 52 50, 60 50 C 68 50, 72 50, 85 50 L 105 50"
        />
      </g>
    </svg>
  )
}
