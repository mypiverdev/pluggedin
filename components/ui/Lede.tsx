import { cn } from '@/lib/utils'

interface LedeProps {
  children: React.ReactNode
  className?: string
  color?: 'slate' | 'muted' | 'light'
}

/**
 * Lede — sub-headline / lead paragraph typography.
 * 20–24px, slightly looser line-height for scannability.
 */
export function Lede({ children, className, color = 'slate' }: LedeProps) {
  return (
    <p
      className={cn(
        'text-lede',
        color === 'slate' && 'text-slate-brand',
        color === 'muted' && 'text-muted',
        color === 'light' && 'text-off/80',
        className
      )}
    >
      {children}
    </p>
  )
}
