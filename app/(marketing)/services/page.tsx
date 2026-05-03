import type { Metadata } from 'next'
import Link from 'next/link'
import { HeroMotion } from '@/components/brand/HeroMotion'
import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Heading } from '@/components/ui/Heading'
import { Lede } from '@/components/ui/Lede'
import { ServiceCard } from '@/components/shared/ServiceCard'
import { CTABlock } from '@/components/shared/CTABlock'
import { offices } from '@/content/services'

export const metadata: Metadata = {
  title: 'Services — PluggedIn Advisory',
  description:
    'Three offices, one firm. Office of the CFO, Office of the CIO, and Strategy & Transformation. Embedded advisory across finance, technology, and strategy.',
  openGraph: {
    title: 'Services — PluggedIn Advisory',
    description: 'Three offices. One firm. The full picture.',
    images: [{ url: '/brand/pluggedin-og-card.png', width: 1200, height: 630 }],
    type: 'website',
  },
}

const engagementShapes = [
  {
    title: 'Project Engagement',
    body: "Defined scope, defined timeline, defined outcome. Productized where the work is repeatable, custom where it isn't. Best when the work is bounded and the deliverable is clear.",
  },
  {
    title: 'Fractional Leadership',
    body: "Embedded alongside your team for the long arc. Scaling our involvement up and down as the business needs. Best when senior expertise needs to be present on an ongoing cadence but not at full-time scale.",
  },
  {
    title: 'Full Engagement',
    body: 'Operational ownership of a function or initiative, with a service-level commitment and a clear handback plan. Best when the business needs full operational coverage of a function, often temporarily.',
  },
]

export default function ServicesPage() {
  return (
    <>
      {/* Section 1 — Hero */}
      <section className="relative overflow-hidden bg-navy py-24 md:py-32 text-white">
        <div className="relative mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.82fr]">
            <div>
              <Heading variant="h1" color="light" className="mb-6 max-w-2xl">
                Three practices. Three engagement shapes.
              </Heading>
              <Lede color="light" className="max-w-2xl">
                PluggedIn covers finance, technology, and strategy as three connected practices.
                Whatever the question — a finance system that&apos;s hit its ceiling, a technology
                stack that needs to scale, a transition that has to land — practitioner teams move
                across the offices when the work crosses functions.
              </Lede>
            </div>
            <HeroMotion variant="services" />
          </div>
        </div>
      </section>

      {/* Section 2 — How the Offices Work */}
      <Section variant="light">
        <div className="max-w-prose mx-auto">
          <Eyebrow>HOW THIS WORKS</Eyebrow>
          <Heading variant="h2" className="mb-8">
            Why the work crosses functions, and why the firm is built that way.
          </Heading>
          <div className="space-y-5 text-body text-muted">
            <p>
              Most professional services questions sit at the intersection of finance and technology.
              A finance transformation rarely stays purely a finance project. A technology rollout
              almost always has financial implications. A strategic shift demands changes to both.
            </p>
            <p>
              We built PluggedIn around that reality. Three offices share talent, methodology, and
              senior practitioners — but each office holds the depth required for serious work in
              its domain. When an engagement starts in one office and discovers it needs another,
              the handoff happens inside the firm. No second vendor to onboard, no scope-of-work
              negotiations across firms, no orphaned context.
            </p>
            <p>
              This is what &ldquo;embedded advisory&rdquo; looks like in practice. Finance,
              technology, and strategy as one operating system, mobilized for your business as the
              engagement requires.
            </p>
          </div>
        </div>
      </Section>

      {/* Section 3 — The Three Offices */}
      <Section variant="light">
        <Eyebrow>WHAT WE DO</Eyebrow>
        <Heading variant="h2" className="mb-12">
          The work, by office.
        </Heading>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {offices.map((office) => (
            <ServiceCard key={office.slug} office={office} />
          ))}
        </div>
      </Section>

      {/* Section 4 — Engagement Models */}
      <Section variant="light">
        <Eyebrow>ENGAGEMENT MODELS</Eyebrow>
        <Heading variant="h2" className="mb-6 max-w-lg">
          Three ways we work.
        </Heading>
        <p className="text-body text-muted mb-10 max-w-2xl">
          Every engagement at PluggedIn fits into one of three shapes. The right shape depends on
          what the work needs — not on what&apos;s easiest to sell.
        </p>
        <div className="grid gap-6 sm:grid-cols-3">
          {engagementShapes.map((shape) => (
            <div key={shape.title}>
              <div className="w-8 h-px bg-teal mb-4" aria-hidden="true" />
              <h3 className="text-heading-md font-semibold text-ink mb-3">{shape.title}</h3>
              <p className="text-body text-muted">{shape.body}</p>
            </div>
          ))}
        </div>
        <p className="text-body text-muted mt-10 max-w-2xl">
          Most of our engagements settle into one shape, then evolve. A Project Engagement sometimes
          becomes a Fractional Leadership arrangement. A Fractional Leadership arrangement sometimes
          graduates into a Full Engagement. We adjust as the work tells us to.
        </p>
      </Section>

      {/* Section 5 — Closing CTA */}
      <section className="relative bg-navy overflow-hidden py-section">
        <div className="relative z-10 mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <CTABlock
            headline="Not sure which office fits your situation?"
            subheadline="Tell us where you are and what's stuck. We'll tell you within one conversation which office to start in — and whether the work crosses into others."
            actions={[
              { label: 'Start a Conversation', href: '/contact', variant: 'primary' },
            ]}
          />
          <p className="text-center text-sm text-off/50 mt-4">
            Or read about{' '}
            <Link href="/who-we-serve" className="text-teal hover:underline">
              who we serve
            </Link>{' '}
            to find your audience track.
          </p>
        </div>
      </section>
    </>
  )
}
