import { cn } from '@/lib/utils'

interface ContainerProps {
  children: React.ReactNode
  className?: string
  /** Use 'narrow' for prose/article layouts */
  width?: 'default' | 'narrow' | 'wide'
}

/**
 * Container — max-width wrapper with consistent horizontal padding.
 * All page sections should be wrapped in a Container for rhythm.
 */
export function Container({ children, className, width = 'default' }: ContainerProps) {
  return (
    <div
      className={cn(
        'mx-auto w-full px-4 sm:px-6 lg:px-8',
        width === 'default' && 'max-w-container',
        width === 'narrow' && 'max-w-prose',
        width === 'wide' && 'max-w-screen-2xl',
        className
      )}
    >
      {children}
    </div>
  )
}
