import Link from 'next/link'
import { cn } from '@/lib/utils'

type ButtonVariant = 'primary' | 'secondary' | 'tertiary'
type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonBaseProps {
  children: React.ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
  disabled?: boolean
}

interface ButtonAsButtonProps extends ButtonBaseProps {
  href?: undefined
  onClick?: React.MouseEventHandler<HTMLButtonElement>
  type?: 'button' | 'submit' | 'reset'
}

interface ButtonAsLinkProps extends ButtonBaseProps {
  href: string
  onClick?: undefined
  type?: undefined
}

type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps

const variantClasses: Record<ButtonVariant, string> = {
  // Primary: teal fill, navy text — main CTAs
  primary:
    'bg-teal text-navy font-semibold hover:bg-teal/90 active:bg-teal/80',
  // Secondary: navy outline — secondary actions on light backgrounds
  secondary:
    'border border-navy text-navy font-medium hover:bg-navy hover:text-off active:bg-navy/90',
  // Tertiary: text-link with inline arrow — subtle actions
  tertiary:
    'text-teal font-medium underline-offset-2 hover:underline',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-4 py-1.5 text-sm rounded',
  md: 'px-6 py-2.5 text-sm rounded-md',
  lg: 'px-8 py-3.5 text-base rounded-md',
}

/**
 * Button — renders as <button> or <Link> depending on whether href is provided.
 * Three variants: primary (teal fill), secondary (navy outline), tertiary (text link).
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  disabled,
  ...rest
}: ButtonProps) {
  const baseClasses = cn(
    'inline-flex items-center gap-1.5 transition-colors duration-150 focus-visible:ring-2 ring-teal/50 ring-offset-1',
    variantClasses[variant],
    sizeClasses[size],
    disabled && 'opacity-50 pointer-events-none',
    className
  )

  if ('href' in rest && rest.href !== undefined) {
    return (
      <Link href={rest.href} className={baseClasses}>
        {children}
        {variant === 'tertiary' && (
          <span aria-hidden="true" className="translate-x-0 group-hover:translate-x-0.5 transition-transform">
            →
          </span>
        )}
      </Link>
    )
  }

  return (
    <button
      type={rest.type ?? 'button'}
      onClick={rest.onClick}
      disabled={disabled}
      className={baseClasses}
    >
      {children}
      {variant === 'tertiary' && (
        <span aria-hidden="true">→</span>
      )}
    </button>
  )
}
