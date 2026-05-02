import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Heading } from '@/components/ui/Heading'
import { ServiceCard } from '@/components/shared/ServiceCard'
import { offices } from '@/content/services'

/**
 * WhatWeDoSection — three Office cards on the home page.
 * Pulls directly from content/services.ts so updates propagate.
 */
export function WhatWeDoSection() {
  return (
    <Section variant="light" id="what-we-do">
      <Eyebrow>WHAT WE DO</Eyebrow>
      <Heading variant="h2" className="mb-4 max-w-lg">
        Three offices. One firm. The full picture.
      </Heading>
      <p className="text-body text-muted max-w-2xl mb-12">
        Most professional services questions sit at the intersection of finance and technology, with
        strategy as the connective tissue. We&apos;re built so a single engagement can move across
        all three offices when the work demands it.
      </p>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {offices.map((office) => (
          <ServiceCard key={office.slug} office={office} imageSrc={office.imageSrc} />
        ))}
      </div>
    </Section>
  )
}
