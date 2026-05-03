import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Heading } from '@/components/ui/Heading'
import { ServiceCard } from '@/components/shared/ServiceCard'
import { AnimatedGrid } from '@/components/ui/AnimatedGrid'
import { offices } from '@/content/services'

/**
 * WhatWeDoSection — three Office cards on the home page.
 * Pulls directly from content/services.ts so updates propagate.
 * Cards use AnimatedGrid for scroll-triggered fade-in-up entrance.
 */
export function WhatWeDoSection() {
  return (
    <Section variant="light" id="what-we-do">
      <Eyebrow>WHAT WE DO</Eyebrow>
      <Heading variant="h2" className="mb-4 max-w-lg">
        Three offices. One firm. The full picture.
      </Heading>
      <p className="text-body text-muted max-w-2xl mb-12">
        Most firms make you choose between strategic advisors and the people who execute. We don&apos;t. PluggedIn covers finance, technology, and strategy as three discrete practices — connected by shared talent, methodology, and a documented delivery method when the work crosses functions.
      </p>

      <AnimatedGrid className="gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {offices.map((office) => (
          <ServiceCard key={office.slug} office={office} imageSrc={office.imageSrc} />
        ))}
      </AnimatedGrid>
    </Section>
  )
}
