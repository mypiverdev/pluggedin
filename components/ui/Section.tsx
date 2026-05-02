import { cn } from '@/lib/utils'
import { Container } from '@/components/layout/Container'

interface SectionProps {
  children: React.ReactNode
  className?: string
  /** 'dark' = navy background; 'light' = off-white; 'slate' = slate-brand */
  variant?: 'light' | 'dark' | 'slate'
  /** Optional id for anchor linking */
  id?: string
  /** Controls inner Container width */
  containerWidth?: 'default' | 'narrow' | 'wide'
  /** Use 'sm' padding for tighter sections */
  padding?: 'default' | 'sm'
  as?: 'section' | 'div' | 'article'
}

/**
 * Section — vertical content block with consistent padding and background.
 * Most page content lives inside a Section > Container hierarchy.
 */
export function Section({
  children,
  className,
  variant = 'light',
  id,
  containerWidth = 'default',
  padding = 'default',
  as: Tag = 'section',
}: SectionProps) {
  return (
    <Tag
      id={id}
      className={cn(
        padding === 'default' ? 'py-section' : 'py-section-sm',
        variant === 'light' && 'bg-off text-ink',
        variant === 'dark' && 'bg-navy text-off',
        variant === 'slate' && 'bg-slate-brand text-off',
        className
      )}
    >
      <Container width={containerWidth}>{children}</Container>
    </Tag>
  )
}
