import type { Metadata } from 'next'
import Link from 'next/link'
import { HeroMotion } from '@/components/brand/HeroMotion'
import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Heading } from '@/components/ui/Heading'
import { Lede } from '@/components/ui/Lede'
import { AudienceCard } from '@/components/shared/AudienceCard'
import { CTABlock } from '@/components/shared/CTABlock'
import { audiences } from '@/content/audiences'

export const metadata: Metadata = {
  title: 'Who We Serve — PluggedIn Advisory',
  description:
    'Built for leaders with consequential work on the table. PluggedIn serves enterprises, growing businesses, funded businesses, and AI-empowered builders.',
  openGraph: {
    title: 'Who We Serve — PluggedIn Advisory',
    description: 'Built for leaders with consequential work on the table.',
    images: [{ url: '/brand/pluggedin-og-card.png', width: 1200, height: 630 }],
    type: 'website',
  },
}

export default function WhoWeServePage() {
  return (
    <>
      {/* Section 1 — Hero */}
      <section className="relative overflow-hidden bg-navy py-24 md:py-32 text-white">
        <div className="relative mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.82fr]">
            <div>
              <Heading variant="h1" color="light" className="mb-6 max-w-2xl">
                Built for leaders with consequential work on the table.
              </Heading>
              <Lede color="light" className="max-w-2xl">
                PluggedIn is built to serve four distinct audiences, each with its own buying
                motion, scale, and urgency. The voice stays consistent. The standard of work stays
                consistent. The shape of the engagement adapts to fit.
              </Lede>
            </div>
            <HeroMotion variant="audience" />
          </div>
        </div>
      </section>

      {/* Section 2 — Why Four */}
      <Section variant="light">
        <div className="max-w-prose mx-auto">
          <Eyebrow>WHY FOUR AUDIENCES</Eyebrow>
          <Heading variant="h2" className="mb-8">
            Why one firm serves four very different audiences.
          </Heading>
          <div className="space-y-5 text-body text-muted">
            <p>
              Most firms claim to serve &ldquo;businesses of all sizes.&rdquo; That phrasing is
              usually a sign that the firm hasn&apos;t thought hard about who it actually serves.
              The leadership team of a $300M industrial company, the founder of an AI-built SaaS
              product, the executive director of a CDFI delivering capital to small businesses, and
              the CFO of a public-company subsidiary running a transformation are not interchangeable
              buyers. They sit in different chairs, face different questions, buy in different ways.
            </p>
            <p>
              We chose to be explicit about who we work for. Four audiences, named directly. Each
              gets a delivery model tailored to its scale, urgency, and buying process — but all
              four share the same talent, the same methodology, and the same standard of senior
              practitioner work.
            </p>
            <p>
              The four audiences also share one thing: they&apos;re moving forward, not standing
              still. Whether scaling, transitioning, deploying capital, or building, they need
              partners who do the work — not consultants who tell them what to do.
            </p>
          </div>
        </div>
      </Section>

      {/* Section 3 — The Four Audiences */}
      <Section variant="light">
        <Eyebrow>THE AUDIENCES</Eyebrow>
        <Heading variant="h2" className="mb-12">
          Find your track.
        </Heading>
        <div className="grid gap-6 sm:grid-cols-2">
          {audiences.map((audience) => (
            <AudienceCard key={audience.slug} audience={audience} />
          ))}
        </div>
      </Section>

      {/* Section 4 — The Common Thread */}
      <Section variant="light">
        <Eyebrow>WHAT THEY SHARE</Eyebrow>
        <Heading variant="h2" className="mb-8">
          What every audience gets.
        </Heading>
        <p className="text-body text-muted mb-10 max-w-2xl">
          Different audiences. Different shapes of engagement. The same standard of work.
        </p>
        <div className="grid gap-8 sm:grid-cols-3">
          {[
            {
              title: 'Senior practitioners do the work',
              body: 'Across every audience, the people you meet are the people who deliver. No bait and switch. No layered teams. The senior judgment you need most is the senior judgment you actually get.',
            },
            {
              title: 'Three offices, integrated',
              body: 'Every audience can pull from all three offices — finance, technology, strategy — within a single engagement. Most engagements move across at least two. The integration happens inside the firm, not at your project-management overhead.',
            },
            {
              title: 'AI in our toolkit, judgment in our chair',
              body: 'Every engagement uses our AI-amplified delivery model by default — or our AI-free delivery on request. The choice is yours. The same data protection, the same senior practitioners, applies in either mode.',
            },
          ].map((block) => (
            <div key={block.title}>
              <div className="w-8 h-px bg-teal mb-4" aria-hidden="true" />
              <h3 className="text-heading-md font-semibold text-ink mb-3">{block.title}</h3>
              <p className="text-body text-muted">{block.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-body text-muted">
          See our{' '}
          <Link href="/ai-principles" className="text-teal hover:underline">
            AI Principles
          </Link>{' '}
          for how the delivery posture works in practice.
        </p>
      </Section>

      {/* Section 5 — Closing CTA */}
      <section className="relative bg-navy overflow-hidden py-section">
        <div className="relative z-10 mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <CTABlock
            headline="Not sure which audience track fits?"
            subheadline="The audiences are guides, not boxes. Some clients fit cleanly into one. Others sit at the intersection of two. Tell us where you are — we'll tell you which track makes sense and how the engagement would shape up."
            actions={[
              { label: 'Start a Conversation', href: '/contact', variant: 'primary' },
            ]}
          />
          <p className="text-center text-sm text-off/50 mt-4">
            Or{' '}
            <Link href="/services" className="text-teal hover:underline">
              explore our services
            </Link>{' '}
            to see what we deliver.
          </p>
        </div>
      </section>
    </>
  )
}
