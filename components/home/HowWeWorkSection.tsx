import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Heading } from '@/components/ui/Heading'
import { SectionDivider } from '@/components/ui/SectionDivider'
import { AnimatedGrid } from '@/components/ui/AnimatedGrid'

const pillars = [
  {
    title: 'Direct access to the team that delivers.',
    body: 'The team you meet in the first conversation is the team that delivers the work — engagement letter names every practitioner involved. No bait and switch. No layered teams pushing decisions up a chain you can\'t see.',
  },
  {
    title: 'Productized Engagements',
    body: 'We publish scope and price ranges for the engagements that can be productized — sprints, audits, foundation work, investor-ready packages. Standard scopes can start faster because pricing, deliverables, and assumptions are already defined. Custom work stays custom.',
  },
  {
    title: 'A Network Behind Every Engagement',
    body: 'We bring in vetted specialists when a scope requires industry, technical, or regulatory depth, and define their role in writing before they join the work. Network capacity without the overhead of carrying it.',
  },
]

/**
 * HowWeWorkSection — three-column operating model signals.
 */
export function HowWeWorkSection() {
  return (
    <>
      <SectionDivider />
      <Section variant="light" id="how-we-work">
        <Eyebrow>HOW WE WORK</Eyebrow>
        <Heading variant="h2" className="mb-12 max-w-lg">
          Built for the way work actually gets done now.
        </Heading>

        <AnimatedGrid className="gap-8 sm:grid-cols-3">
          {pillars.map((pillar, i) => (
            <div key={pillar.title}>
              <p className="text-xs font-semibold tracking-widest uppercase text-teal mb-2">
                {String(i + 1).padStart(2, '0')}
              </p>
              <div className="w-12 h-0.5 bg-teal mb-4" aria-hidden="true" />
              <h3 className="text-heading-md font-semibold text-ink mb-3">{pillar.title}</h3>
              <p className="text-body text-muted">{pillar.body}</p>
            </div>
          ))}
        </AnimatedGrid>
      </Section>
    </>
  )
}
