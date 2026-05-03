import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { HeroVideo } from '@/components/brand/HeroVideo'
import { HeroPattern } from '@/components/brand/HeroPattern'
import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Heading } from '@/components/ui/Heading'
import { Lede } from '@/components/ui/Lede'
import { PrincipleBlock } from '@/components/shared/PrincipleBlock'
import { CTABlock } from '@/components/shared/CTABlock'
import { Button } from '@/components/ui/Button'

export const metadata: Metadata = {
  title: 'About — PluggedIn Advisory',
  description:
    'PluggedIn Advisory is an embedded advisory firm. Practitioner teams across finance, technology, and strategy — backed by a deep specialist network and modern delivery infrastructure.',
  openGraph: {
    title: 'About — PluggedIn Advisory',
    description: 'Embedded advisory across finance, technology, and strategy.',
    images: [{ url: '/brand/pluggedin-og-card.png', width: 1200, height: 630 }],
    type: 'website',
  },
}

const standards = [
  {
    number: 1,
    title: 'Practitioners and operators across finance, technology, and strategy.',
    body: 'Three discrete practice offices, connected by shared talent, methodology, and delivery accountability. The work starts where you need it and moves across offices when the engagement demands.',
  },
  {
    number: 2,
    title: 'A team for every layer — leaders, practitioners, support — backed by a deep specialist network.',
    body: 'Engagements are staffed at every level the work requires, with named practitioners before kickoff and network specialists mobilized when scope demands depth beyond the core team.',
  },
  {
    number: 3,
    title: 'Modern delivery infrastructure — current tooling, automation, and a documented method.',
    body: 'We maintain an internal R&D cadence on tooling, delivery methods, and platform changes. What we use in delivery is documented, governed, and current — not legacy by default.',
  },
]

export default function AboutPage() {
  return (
    <>
      {/* Section 1 — Hero */}
      <section className="relative bg-navy overflow-hidden py-24 md:py-32">
        <HeroVideo src="/video/hero-blue-particles.mp4" overlayOpacity={0.74} />
        <div className="relative z-10 mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <Heading variant="h1" color="light" className="mb-6 max-w-2xl">
            Built to do the work.
          </Heading>
          <Lede color="light" className="max-w-2xl">
            An embedded advisory firm built around three offices — finance, technology, and strategy
            — delivered by practitioner teams with the depth to advise, build, and run.
          </Lede>
        </div>
      </section>

      {/* Section 2 — Our Philosophy */}
      <Section variant="light">
        <div className="max-w-prose mx-auto">
          <Eyebrow>OUR PHILOSOPHY</Eyebrow>
          <Heading variant="h2" className="mb-8">
            How we work.
          </Heading>
          <div className="space-y-5 text-body text-muted">
            <p>
              We believe the best professional services work happens when domain expertise, the
              right team at every layer, and modern delivery infrastructure show up together. The
              firms above us in size are too institutional to move fast. The firms beside us in
              scale are mostly choosing one capability at a time. We chose to do all three,
              deliberately and from day one.
            </p>
            <p>
              What that looks like in practice: practitioner teams hold every decision. Modern
              delivery infrastructure — including AI tooling under documented governance —
              accelerates the parts of the work where speed, pattern-matching, and scale matter
              more than judgment. The line between what the tools do and what the practitioners
              decide is drawn intentionally, communicated clearly, and never crossed without you
              knowing.
            </p>
            <p>
              That&apos;s what we mean when we say we plug into the system and make it work.
            </p>
          </div>
        </div>
      </Section>

      {/* Section 3 — Our Approach */}
      <Section variant="light">
        <div className="max-w-prose mx-auto">
          <Eyebrow>OUR APPROACH</Eyebrow>
          <Heading variant="h2" className="mb-6">
            Customized engagements, never cookie-cutter.
          </Heading>
          <p className="text-body text-muted mb-8">
            Every business has its own gravity. A mid-market manufacturer with a finance-systems gap
            doesn&apos;t need the same engagement as a CDFI delivering technical assistance to its
            borrowers, or a founder with an AI-built product trying to scale into enterprise
            contracts. The fundamentals of good work are constant — clarity of scope, senior people,
            real accountability — but the shape of the engagement should fit the situation.
          </p>
          <p className="text-sm font-semibold text-ink mb-6">We work three ways:</p>
          <div className="space-y-6">
            <div>
              <div className="w-8 h-px bg-teal mb-3" aria-hidden="true" />
              <h3 className="text-heading-md font-semibold text-ink mb-2">Project Engagement</h3>
              <p className="text-body text-muted">
                Defined scope, defined timeline, defined outcome. Productized where the work is
                repeatable, custom where it isn&apos;t.
              </p>
            </div>
            <div>
              <div className="w-8 h-px bg-teal mb-3" aria-hidden="true" />
              <h3 className="text-heading-md font-semibold text-ink mb-2">
                Fractional Leadership
              </h3>
              <p className="text-body text-muted">
                Embedded alongside your team for the long arc, scaling our involvement up and down
                as the business needs.
              </p>
            </div>
            <div>
              <div className="w-8 h-px bg-teal mb-3" aria-hidden="true" />
              <h3 className="text-heading-md font-semibold text-ink mb-2">Full Engagement</h3>
              <p className="text-body text-muted">
                Operational ownership of a function, with a service-level commitment and a clear
                handback plan when you&apos;re ready.
              </p>
            </div>
          </div>
          <p className="text-body text-muted mt-8 italic">
            Integration without chaos. Structure without rigidity. Movement with control.
          </p>
          <p className="text-body text-muted mt-4">
            Every engagement starts with a conversation about which of these fits, and a written
            scope before any work begins. No surprise pricing. No expanding teams. No bait and
            switch.
          </p>
        </div>
      </Section>

      {/* Section 4 — R&D and Innovation */}
      <Section variant="light">
        <div className="max-w-prose mx-auto">
          <Eyebrow>R&amp;D AND INNOVATION</Eyebrow>
          <Heading variant="h2" className="mb-6">
            The firm we are tomorrow depends on the work we do today.
          </Heading>
          <p className="text-body text-muted mb-4">
            We maintain an internal R&amp;D cadence for AI tooling, delivery methods, platform
            changes, and regulatory signals that affect client work — so we&apos;re not learning
            on the engagement.
          </p>
          <p className="text-sm font-semibold text-ink mb-6">
            This isn&apos;t research for its own sake. It&apos;s how we stay ahead of three things
            that matter to the people we work with:
          </p>
          <div className="space-y-6">
            <div>
              <div className="w-8 h-px bg-teal mb-3" aria-hidden="true" />
              <h3 className="text-heading-md font-semibold text-ink mb-2">
                What&apos;s actually working in modern delivery.
              </h3>
              <p className="text-body text-muted">
                The space is moving fast. The tooling that produces real practitioner uplift in a
                given quarter isn&apos;t always the tooling that was best the quarter before. We
                test continuously, measure honestly, and adopt only what earns its place.
              </p>
            </div>
            <div>
              <div className="w-8 h-px bg-teal mb-3" aria-hidden="true" />
              <h3 className="text-heading-md font-semibold text-ink mb-2">
                What&apos;s about to become a problem.
              </h3>
              <p className="text-body text-muted">
                Regulatory shifts, security threats, technical debt patterns in AI-generated code,
                compliance posture for enterprise AI deployments — these all surface faster in deep
                practitioner work than in industry analysis. When we see it first, we tell you
                first.
              </p>
            </div>
            <div>
              <div className="w-8 h-px bg-teal mb-3" aria-hidden="true" />
              <h3 className="text-heading-md font-semibold text-ink mb-2">
                What our four audiences need next.
              </h3>
              <p className="text-body text-muted">
                Enterprises, growing businesses, funded businesses, and AI-empowered builders all
                face different versions of the same underlying questions. R&amp;D is how we keep all
                four practices sharp simultaneously.
              </p>
            </div>
          </div>
          <p className="text-body text-muted mt-6">
            When something we learn is worth sharing, we publish it. Our{' '}
            <Link href="/insights" className="text-teal hover:underline">
              Insights
            </Link>{' '}
            are where that thinking lives.
          </p>
        </div>
      </Section>

      {/* Photo divider before Our Network */}
      <div className="relative w-full aspect-[16/7] overflow-hidden">
        <Image
          src="/photos/team-02-about-uk-black-tech-meeting.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
          aria-hidden="true"
        />
        <p className="absolute bottom-3 right-4 text-xs text-white/50 italic">
          Senior practitioners, embedded delivery.
        </p>
      </div>

      {/* Section 5 — Our Network */}
      <Section variant="light">
        <div className="max-w-prose mx-auto">
          <Eyebrow>OUR NETWORK</Eyebrow>
          <Heading variant="h2" className="mb-8">
            A vetted specialist network, brought in under our accountability.
          </Heading>
          <div className="space-y-5 text-body text-muted">
            <p>
              Behind every PluggedIn engagement is a network of senior practitioners, industry
              specialists, and technology experts we mobilize when the work calls for them. The
              network spans finance, technology, security, regulatory, and industry-specific depth
              across multiple geographies.
            </p>
            <p>
              What this means for clients: when an engagement needs depth that goes beyond the
              practitioners in the room, we don&apos;t slow down to hire it or hand it off. We bring
              it in. The network is structural, not aspirational — built over years of working
              alongside trusted specialists who deliver to our standard. Network capacity without
              the overhead.
            </p>
            <p>
              What this also means: PluggedIn stays lean by design. We don&apos;t carry overhead we
              don&apos;t need. The network gives us reach without the overhead.
            </p>
          </div>
        </div>
      </Section>

      {/* Section 6 — Our Model */}
      <Section variant="light">
        <div className="max-w-prose mx-auto">
          <Eyebrow>OUR MODEL</Eyebrow>
          <Heading variant="h2" className="mb-8">
            One firm. Three offices. Four audiences.
          </Heading>
          <div className="space-y-5 text-body text-muted">
            <p>
              PluggedIn is structured around connected service practices — Office of the CFO,
              Office of the CIO, and Office of Strategy &amp; Transformation — and four distinct
              audiences who buy our work in different ways. Many advisory firms specialize in one
              function. We staff across the boundary so a single engagement can move where the work
              actually goes.
            </p>
            <p>
              The structure isn&apos;t accidental. Most professional services questions sit at the
              intersection of finance and technology, with strategy as the connective tissue. A
              finance transformation rarely stays purely a finance project. A technology rollout
              almost always has financial implications. The firm is built so that when an engagement
              crosses functions, the same senior team holds the integration — not a second vendor
              you have to onboard mid-engagement.
            </p>
            <p>
              The four audiences — enterprises, growing businesses, funded businesses, and
              AI-empowered builders — share talent, methodology, and IP, but each gets a delivery
              model tailored to its buyer, scale, and pace. Same standard of work, different shape
              of engagement.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 mt-8">
            <Button href="/services" variant="primary">
              Explore our Services
            </Button>
            <Button href="/who-we-serve" variant="secondary">
              Explore Who We Serve
            </Button>
          </div>
        </div>
      </Section>

      {/* Section 7 — Our Standard */}
      <Section variant="dark">
        <div className="max-w-2xl mx-auto">
          <Eyebrow color="light">OUR STANDARD</Eyebrow>
          <Heading variant="h2" color="light" className="mb-4">
            What we won&apos;t compromise on.
          </Heading>
          <p className="text-body text-off/70 mb-10">
            Three things hold across every engagement, every audience, every office:
          </p>
          <div className="space-y-8">
            {standards.map((s) => (
              <PrincipleBlock key={s.number} {...s} />
            ))}
          </div>
          <p className="mt-10 text-sm text-off/60">
            Read our{' '}
            <Link href="/ai-principles" className="text-teal hover:underline">
              AI Principles
            </Link>{' '}
            →
          </p>
        </div>
      </Section>

      {/* Section 8 — Memberships and Recognition */}
      <Section variant="light">
        <div className="max-w-prose mx-auto">
          <Eyebrow>MEMBERSHIPS AND RECOGNITION</Eyebrow>
          {/* Implementation note: build this section to render badges as a horizontal
              logo strip when added. For launch, render as muted-text paragraph.
              accede.dev is the first active partner badge (verified).
              Microsoft Partner badge pending approval; SOC 2 readiness program active;
              industry associations listed as confirmed. */}
          <p className="text-body text-muted">
            Accede — Technology Partner <em>(active)</em>. Microsoft Partner{' '}
            <em>(badge once approved)</em>. SOC 2 readiness program <em>(in progress)</em>.
            Active membership in industry associations supporting our work in financial services,
            energy, technical assistance, and AI delivery <em>(populated as confirmed)</em>.
          </p>
        </div>
      </Section>

      {/* Section 9 — Closing CTA */}
      <section className="relative bg-navy overflow-hidden py-section">
        <HeroPattern opacity={0.1} />
        <div className="relative z-10 mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <CTABlock
            headline="Want to see if we're the right partner?"
            subheadline="The fastest way to find out is a conversation. We'll tell you within one call whether we're a fit — and if we're not, we'll often know who is. If we are, we'll plug in and make it work."
            actions={[
              { label: 'Start a Conversation', href: '/contact', variant: 'primary' },
            ]}
          />
          <p className="text-center text-sm text-off/50 mt-4">
            Or read our{' '}
            <Link href="/ai-principles" className="text-teal hover:underline">
              AI Principles
            </Link>{' '}
            to see exactly how we work.
          </p>
        </div>
      </section>
    </>
  )
}
