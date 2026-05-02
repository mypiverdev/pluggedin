import { Button } from '@/components/ui/Button'
import { Heading } from '@/components/ui/Heading'

interface CTAAction {
  label: string
  href: string
  variant?: 'primary' | 'secondary' | 'tertiary'
}

interface CTABlockProps {
  headline: string
  subheadline?: string
  actions?: CTAAction[]
  /** 'dark' uses navy background */
  variant?: 'light' | 'dark'
}

/**
 * CTABlock — closing call-to-action section.
 * Used at the bottom of most pages to drive contact/consultation bookings.
 */
export function CTABlock({
  headline,
  subheadline,
  actions = [{ label: 'Get in touch', href: '/contact', variant: 'primary' }],
  variant = 'dark',
}: CTABlockProps) {
  return (
    <div
      className={`rounded-xl px-8 py-14 text-center ${variant === 'dark' ? 'bg-navy text-off' : 'bg-slate-brand/10 text-ink'}`}
    >
      <Heading
        variant="h2"
        color={variant === 'dark' ? 'light' : 'dark'}
        className="mb-4 max-w-2xl mx-auto"
      >
        {headline}
      </Heading>

      {subheadline && (
        <p
          className={`text-lede max-w-xl mx-auto mb-8 ${variant === 'dark' ? 'text-off/70' : 'text-muted'}`}
        >
          {subheadline}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-center gap-4">
        {actions.map((action) => (
          <Button
            key={action.href}
            href={action.href}
            variant={action.variant ?? 'primary'}
            size="lg"
          >
            {action.label}
          </Button>
        ))}
      </div>
    </div>
  )
}
