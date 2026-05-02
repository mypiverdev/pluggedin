import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Heading } from '@/components/ui/Heading'
import { AudienceCard } from '@/components/shared/AudienceCard'
import { audiences } from '@/content/audiences'

/**
 * WhoWeServeSection — four audience cards in 2×2 grid on home page.
 * Pulls from content/audiences.ts.
 */
export function WhoWeServeSection() {
  return (
    <Section variant="light" id="who-we-serve">
      <Eyebrow>WHO WE SERVE</Eyebrow>
      <Heading variant="h2" className="mb-4 max-w-lg">
        Built for leaders with consequential work on the table.
      </Heading>
      <p className="text-body text-muted max-w-2xl mb-12">
        Every business has its own gravity. The leadership team of a mid-market manufacturer, the
        founder of an AI-built SaaS product, the executive director of a CDFI, and the CFO of an
        enterprise running a transformation — they need different things from a partner. We&apos;re
        built to serve each one.
      </p>

      <div className="grid gap-6 sm:grid-cols-2">
        {audiences.map((audience) => (
          <AudienceCard key={audience.slug} audience={audience} />
        ))}
      </div>
    </Section>
  )
}
