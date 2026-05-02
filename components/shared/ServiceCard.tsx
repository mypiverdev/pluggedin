import Image from 'next/image'
import Link from 'next/link'
import { Card } from '@/components/ui/Card'
import { Heading } from '@/components/ui/Heading'
import type { Office } from '@/content/services'

interface ServiceCardProps {
  office: Office
  imageSrc?: string
}

/**
 * ServiceCard — used on home page and Services hub.
 * Shows an optional illustration image above card text, then the office label,
 * headline, sub-areas list, and link.
 */
export function ServiceCard({ office, imageSrc }: ServiceCardProps) {
  return (
    <Card variant="outline" interactive>
      <article>
        {imageSrc && (
          <div className="aspect-[4/3] relative mb-4 -mx-6 -mt-6 overflow-hidden rounded-t-lg">
            <Image
              fill
              src={imageSrc}
              alt=""
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover"
            />
          </div>
        )}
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
