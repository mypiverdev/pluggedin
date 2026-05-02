import Link from 'next/link'
import { Card } from '@/components/ui/Card'
import { Heading } from '@/components/ui/Heading'
import type { Audience } from '@/content/audiences'

interface AudienceCardProps {
  audience: Audience
}

/**
 * AudienceCard — used on home page and Who We Serve hub.
 * Links to the audience-specific page.
 */
export function AudienceCard({ audience }: AudienceCardProps) {
  return (
    <Card variant="outline" interactive>
      <article>
        <p className="text-xs font-semibold uppercase tracking-widest text-teal mb-3">
          {audience.label}
        </p>
        <Heading variant="h3" as="h3" className="mb-3">
          {audience.headline}
        </Heading>
        <p className="text-body text-muted mb-5">{audience.blurb}</p>
        <Link
          href={`/who-we-serve/${audience.slug}`}
          className="inline-flex items-center gap-1 text-sm font-medium text-teal hover:underline"
          aria-label={`Learn more about ${audience.label}`}
        >
          Learn more <span aria-hidden="true">→</span>
        </Link>
      </article>
    </Card>
  )
}
