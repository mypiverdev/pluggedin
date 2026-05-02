import Link from 'next/link'
import { Card } from '@/components/ui/Card'
import { Heading } from '@/components/ui/Heading'
import type { Office } from '@/content/services'

interface ServiceCardProps {
  office: Office
}

/**
 * ServiceCard — used on home page and Services hub.
 * Shows the office label, headline, sub-areas list, and link.
 */
export function ServiceCard({ office }: ServiceCardProps) {
  return (
    <Card variant="outline" interactive>
      <article>
        <p className="text-xs font-semibold uppercase tracking-widest text-teal mb-3">
          {office.label}
        </p>
        <Heading variant="h3" as="h3" className="mb-3">
          {office.headline}
        </Heading>
        <ul className="space-y-1 mb-5" role="list">
          {office.subAreas.map((area) => (
            <li key={area} className="flex items-center gap-2 text-sm text-muted">
              {/* Teal dash accent */}
              <span className="w-3 h-px bg-teal flex-shrink-0" aria-hidden="true" />
              {area}
            </li>
          ))}
        </ul>
        <Link
          href={`/services/${office.slug}`}
          className="inline-flex items-center gap-1 text-sm font-medium text-teal hover:underline"
          aria-label={`Learn more about ${office.label}`}
        >
          Explore <span aria-hidden="true">→</span>
        </Link>
      </article>
    </Card>
  )
}
