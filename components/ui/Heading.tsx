import { cn } from '@/lib/utils'

type HeadingVariant = 'display' | 'h1' | 'h2' | 'h3' | 'h4'
type HeadingAs = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span'

interface HeadingProps {
  children: React.ReactNode
  variant?: HeadingVariant
  /** Override the rendered HTML element */
  as?: HeadingAs
  className?: string
  /** Use 'light' on dark backgrounds */
  color?: 'dark' | 'light' | 'slate'
  id?: string
}

const variantClasses: Record<HeadingVariant, string> = {
  display: 'text-hero font-bold tracking-tight',
  h1: 'text-display font-semibold tracking-tight',
  h2: 'text-heading-xl font-semibold tracking-tight',
  h3: 'text-heading-lg font-semibold',
  h4: 'text-heading-md font-semibold',
}

const colorClasses: Record<string, string> = {
  dark: 'text-ink',
  light: 'text-off',
  slate: 'text-slate-brand',
}

const defaultAs: Record<HeadingVariant, HeadingAs> = {
  display: 'h1',
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  h4: 'h4',
}

/**
 * Heading — typed heading component with variant/as separation.
 * Use 'variant' for visual scale, 'as' to override semantic element.
 */
export function Heading({
  children,
  variant = 'h2',
  as,
  className,
  color = 'dark',
  id,
}: HeadingProps) {
  const Tag = as ?? defaultAs[variant]

  return (
    <Tag
      id={id}
      className={cn(variantClasses[variant], colorClasses[color], 'text-balance', className)}
    >
      {children}
    </Tag>
  )
}
