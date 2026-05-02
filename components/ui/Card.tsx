import { cn } from '@/lib/utils'

interface CardProps {
  children: React.ReactNode
  className?: string
  /** 'outline' = border only; 'filled' = off-white fill; 'dark' = slate-brand bg */
  variant?: 'outline' | 'filled' | 'dark'
  /** Makes the card interactive with hover state */
  interactive?: boolean
}

/**
 * Card — generic content container.
 * Content components (AudienceCard, ServiceCard, etc.) compose this.
 */
export function Card({ children, className, variant = 'outline', interactive = false }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-lg p-6',
        variant === 'outline' && 'border border-slate-brand/20 bg-off',
        variant === 'filled' && 'bg-off',
        variant === 'dark' && 'bg-slate-brand text-off',
        interactive &&
          'cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:border-teal/40',
        className
      )}
    >
      {children}
    </div>
  )
}
