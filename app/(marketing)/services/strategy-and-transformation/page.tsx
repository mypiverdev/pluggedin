import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { HeroMotion } from '@/components/brand/HeroMotion'
import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Heading } from '@/components/ui/Heading'
import { Lede } from '@/components/ui/Lede'
import { CTABlock } from '@/components/shared/CTABlock'

export const metadata: Metadata = {
  title: 'Strategy & Transformation — PluggedIn Advisory',
  description:
    'The work that changes the shape of the business. Direction-setting, transitions, risk, and operating model transformation — with the delivery fluency to see it through.',
  openGraph: {
    title: 'Strategy & Transformation — PluggedIn Advisory',
    description: 'The work that changes the shape of the business.',
    images: [{ url: '/brand/pluggedin-og-card.png', width: 1200, height: 630 }],
    type: 'website',
  },
}

export default function StrategyTransformationPage() {
  return (
    <>
      {/* Section 1 — Hero */}
      <section className="relative overflow-hidden bg-navy py-24 md:py-32 text-white">
        <div className="relative mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.82fr]">
            <div>
              <Eyebrow color="light">STRATEGY &amp; TRANSFORMATION</Eyebrow>
              <Heading variant="h1" color="light" className="mb-6 max-w-2xl">
                The work that changes the shape of the business.
              </Heading>
              <Lede color="light" className="max-w-2xl">
                Direction-setting. Transitions through pivotal moments. Risk management across the
                enterprise. Operating model redesign. The work that doesn&apos;t fit neatly into
                finance or technology — and that requires fluency in both to execute well. We do
                this work with delivery accountability, not just advisory distance.
              </Lede>
              <div className="flex flex-wrap gap-4 mt-8">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-teal text-navy text-sm font-semibold hover:bg-teal/90 transition-colors"
                >
                  Start a Conversation
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded border border-off/30 text-off text-sm font-medium hover:bg-off/10 transition-colors"
                >
                  See how we work
                </Link>
              </div>
            </div>
            <HeroMotion variant="strategy" />
          </div>
        </div>
      </section>

      {/* Section 2 — Why Strategy & Transformation Together */}
      <Section variant="light">
        <div className="max-w-prose mx-auto">
          <Eyebrow>WHY THIS FRAMING</Eyebrow>
          <Heading variant="h2" className="mb-8">
            Strategy without transformation is a document. Transformation without strategy is
            motion without direction.
          </Heading>
          <div className="space-y-5 text-body text-muted">
            <p>
              The professional services industry tends to separate strategy from transformation.
              Strategy firms produce the vision; implementation firms execute it. The gap between
              the two is where most strategic initiatives fail — not because the strategy was wrong,
              but because the people who designed it weren&apos;t accountable for landing it.
            </p>
            <p>
              PluggedIn organizes Strategy &amp; Transformation as one practice because the work
              demands it. Setting direction is only valuable if you can execute the transition.
              Managing a transformation is only meaningful if the direction is right. The
              practitioners who set the strategy are the same ones who steer the execution.
            </p>
            <p>
              This practice draws on the Office of the CFO and the Office of the CIO when the work
              demands it. A growth strategy has financial architecture implications. A digital
              transformation has technology delivery implications. Strategy &amp; Transformation is
              the practice that holds the whole picture when the work crosses all three.
            </p>
          </div>
        </div>
      </Section>

      {/* Section 3 — Four Sub-Areas */}
      <Section variant="light">
        <Eyebrow>WHAT WE DELIVER</Eyebrow>
        <Heading variant="h2" className="mb-12">
          Four sub-areas. One practice.
        </Heading>

        <div className="space-y-16">
          {/* Set the Direction */}
          <div id="set-the-direction" className="scroll-mt-20">
            <div className="w-10 h-px bg-teal mb-4" aria-hidden="true" />
            <h3 className="text-heading-md font-semibold text-ink mb-4">Set the Direction</h3>
            <p className="text-body text-muted mb-4 max-w-2xl">
              Strategic planning and direction-setting. Business strategy, growth strategy, market
              positioning, competitive analysis, scenario planning, and the work of figuring out
              where the business goes next and why. Not just the slide deck — the thinking that
              survives contact with reality.
            </p>
            <p className="text-sm text-muted italic">
              Strategy engagements $40K–$150K fixed-scope. Ongoing strategic partnership $8K–$25K/month.
              Board preparation and investor narrative support priced per engagement.
            </p>
          </div>

          {/* Steer the Transition */}
          <div id="steer-the-transition" className="scroll-mt-20">
            <div className="w-10 h-px bg-teal mb-4" aria-hidden="true" />
            <h3 className="text-heading-md font-semibold text-ink mb-4">Steer the Transition</h3>
            <p className="text-body text-muted mb-4 max-w-2xl">
              Program management and transformation leadership for the pivotal moments: a
              leadership transition, a market expansion, a post-merger integration, a platform
              migration, a restructuring. The work of navigating through without losing what
              matters.
            </p>
            <p className="text-sm text-muted italic">
              Transformation program leadership typically $15K–$50K/month depending on scope and
              team depth. Post-merger integration $150K–$400K depending on complexity.
            </p>
          </div>

          {/* Manage the Risk */}
          <div id="manage-the-risk" className="scroll-mt-20">
            <div className="w-10 h-px bg-teal mb-4" aria-hidden="true" />
            <h3 className="text-heading-md font-semibold text-ink mb-4">Manage the Risk</h3>
            <p className="text-body text-muted mb-4 max-w-2xl">
              Enterprise risk management and governance. Risk frameworks, audit readiness,
              regulatory compliance, and the discipline of knowing what the business is exposed to
              before exposure becomes an event. Not just a risk register — an operating practice
              that keeps the business ahead of its risks.
            </p>
            <p className="text-sm text-muted italic">
              Risk framework build-outs $30K–$100K fixed. Ongoing risk advisory $5K–$15K/month.
              Regulatory readiness and audit support priced per engagement.
            </p>
          </div>

          {/* Transform the Operating Model */}
          <div id="transform-the-operating-model" className="scroll-mt-20">
            <div className="w-10 h-px bg-teal mb-4" aria-hidden="true" />
            <h3 className="text-heading-md font-semibold text-ink mb-4">
              Transform the Operating Model
            </h3>
            <p className="text-body text-muted mb-4 max-w-2xl">
              Operating model design and implementation. Organizational structure, process
              redesign, talent architecture, and the work of rebuilding how the business actually
              operates — not just how it&apos;s drawn on an org chart. This is where strategy
              becomes reality.
            </p>
            <p className="text-sm text-muted italic">
              Operating model assessments $40K–$120K. Design and implementation programs $150K–$400K.
              Ongoing advisory during implementation $10K–$30K/month.
            </p>
          </div>
        </div>
      </Section>

      {/* Section 4 — Connective Tissue */}
      <Section variant="light">
        <div className="max-w-prose mx-auto">
          <Eyebrow>HOW THIS PRACTICE CONNECTS</Eyebrow>
          <Heading variant="h2" className="mb-8">
            Strategy &amp; Transformation is where the offices connect.
          </Heading>
          <div className="space-y-5 text-body text-muted">
            <p>
              Most engagements that start in Strategy &amp; Transformation eventually pull in the
              Office of the CFO, the Office of the CIO, or both. A growth strategy requires a
              financial model that can be stress-tested. A digital transformation requires
              technology architecture decisions. An operating model redesign requires both.
            </p>
            <p>
              When that happens, the work stays in one firm. The same team that set the direction
              is accountable for the financial architecture and the technology delivery. There are
              no handoffs to other vendors. There is no context lost in translation between the
              strategy and the implementation.
            </p>
            <p>
              This is the structural advantage of organizing around three offices under one roof.
              Strategy &amp; Transformation engagements that cross into finance or technology do
              so with fewer handoffs, a named accountable lead, and explicit scope boundaries.
            </p>
          </div>
        </div>
      </Section>

      {/* Photo divider before Engagement Models */}
      <div className="relative w-full aspect-[16/7] overflow-hidden">
        <Image
          src="/photos/team-04-strategy-multiracial-data.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
          aria-hidden="true"
        />
      </div>

      {/* Section 5 — Engagement Models */}
      <Section variant="light">
        <Eyebrow>HOW WE STRUCTURE WORK</Eyebrow>
        <Heading variant="h2" className="mb-10">
          Three engagement shapes for transformation work.
        </Heading>
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            {
              title: 'Project Engagement',
              body: 'Defined scope, defined timeline, defined outcome. Common for strategy sprints, risk framework builds, and bounded transformation programs with a clear deliverable.',
            },
            {
              title: 'Fractional Partnership',
              body: 'Senior practitioner embedded into your leadership cadence on an ongoing basis. Common for strategic advisory, ongoing risk oversight, and long-arc transformation guidance.',
            },
            {
              title: 'Managed Delivery',
              body: 'Operational ownership of a transformation program or initiative — full program management, team coordination, vendor management, and delivery accountability with a service-level commitment.',
            },
          ].map((shape) => (
            <div key={shape.title}>
              <div className="w-8 h-px bg-teal mb-4" aria-hidden="true" />
              <h3 className="text-heading-md font-semibold text-ink mb-3">{shape.title}</h3>
              <p className="text-body text-muted">{shape.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Section 6 — Closing CTA */}
      <section className="relative bg-navy overflow-hidden py-section">
        <div className="relative z-10 mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <CTABlock
            headline="Tell us what needs to change and what you&apos;ve already tried."
            subheadline="Strategy & Transformation engagements start with a frank conversation about what the business needs to become, what's gotten in the way, and what the realistic options are. We'll tell you within one conversation whether we're the right partner."
            actions={[
              { label: 'Start a Conversation', href: '/contact', variant: 'primary' },
            ]}
          />
          <p className="text-center text-sm text-off/50 mt-4">
            Or explore{' '}
            <Link href="/services/office-of-the-cfo" className="text-teal hover:underline">
              Office of the CFO
            </Link>{' '}
            and{' '}
            <Link href="/services/office-of-the-cio" className="text-teal hover:underline">
              Office of the CIO
            </Link>{' '}
            to see the full picture.
          </p>
        </div>
      </section>
    </>
  )
}
