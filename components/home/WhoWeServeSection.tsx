import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Heading } from '@/components/ui/Heading'
import { AudienceCard } from '@/components/shared/AudienceCard'
import { AnimatedGrid } from '@/components/ui/AnimatedGrid'
import { audiences } from '@/content/audiences'

/**
 * WhoWeServeSection — four audience cards in 2×2 grid on home page.
 * Pulls from content/audiences.ts.
 * Cards use AnimatedGrid for scroll-triggered fade-in-up entrance.
 */
export function WhoWeServeSection() {
  return (
    <Section variant="light" id="who-we-serve">
      <Eyebrow>WHO WE SERVE</Eyebrow>
      <Heading variant="h2" className="mb-4 max-w-lg">
        Built for leaders running real work — across distinct audiences.
      </Heading>
      <p className="text-body text-muted max-w-2xl mb-12">
        A mid-market manufacturer, an AI-built SaaS founder, a CDFI delivering capital to small
        businesses, and an enterprise CFO running a transformation do not need the same
        advisory model. Same delivery standard. Different shape of engagement.
      </p>

      <AnimatedGrid className="gap-6 sm:grid-cols-2">
        {audiences.map((audience) => (
          <AudienceCard key={audience.slug} audience={audience} />
        ))}
      </AnimatedGrid>
    </Section>
  )
}
