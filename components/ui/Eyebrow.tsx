import { cn } from '@/lib/utils'

interface EyebrowProps {
  children: React.ReactNode
  className?: string
  /** Use 'light' on dark backgrounds */
  color?: 'teal' | 'muted' | 'light'
}

/**
 * Eyebrow — small uppercase label that precedes section headings.
 * Always rendered as <p> for semantic correctness (not a heading).
 */
export function Eyebrow({ children, className, color = 'teal' }: EyebrowProps) {
  return (
    <p
      className={cn(
        'text-xs font-semibold uppercase tracking-widest mb-3',
        color === 'teal' && 'text-teal',
        color === 'muted' && 'text-muted',
        color === 'light' && 'text-off/60',
        className
      )}
    >
      {children}
    </p>
  )
}
