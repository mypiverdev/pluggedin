import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Heading } from '@/components/ui/Heading'
import { SectionDivider } from '@/components/ui/SectionDivider'

const pillars = [
  {
    title: 'Senior Practitioners, Accessible',
    body: 'The senior people you meet in the first conversation are the senior people who deliver the work. No bait and switch. No layered teams pushing decisions up a chain you can\'t see. Direct access by structural design — because that\'s how good work happens.',
  },
  {
    title: 'Productized Engagements',
    body: 'We publish scope and price ranges for the engagements that can be productized — sprints, audits, foundation work, investor-ready packages. You know what you\'re getting before the call. The custom work stays custom; the rest moves at the speed of decision.',
  },
  {
    title: 'A Network Behind Every Engagement',
    body: 'Behind every PluggedIn engagement is a global network of senior practitioners, industry specialists, and technology experts we mobilize when the work calls for them. Industry depth, regulatory fluency, technical specialization — accessed quickly, integrated cleanly, and never bolted on at the end. Embedded delivery without the overhead.',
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

        <div className="grid gap-8 sm:grid-cols-3">
          {pillars.map((pillar) => (
            <div key={pillar.title}>
              <div className="w-8 h-px bg-teal mb-4" aria-hidden="true" />
              <h3 className="text-heading-md font-semibold text-ink mb-3">{pillar.title}</h3>
              <p className="text-body text-muted">{pillar.body}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  )
}
