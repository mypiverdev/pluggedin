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
  title: 'Office of the CIO — PluggedIn Advisory',
  description:
    'Technology that runs the business and AI that grows it. Architecture, security, IT operations, software engineering, and AI adoption — embedded delivery, not just advisory.',
  openGraph: {
    title: 'Office of the CIO — PluggedIn Advisory',
    description: 'Technology that runs the business and AI that grows it.',
    images: [{ url: '/brand/pluggedin-og-card.png', width: 1200, height: 630 }],
    type: 'website',
  },
}

export default function OfficeCIOPage() {
  return (
    <>
      {/* Section 1 — Hero */}
      <section className="relative overflow-hidden bg-navy py-24 md:py-32 text-white">
        <div className="relative mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.82fr]">
            <div>
              <Eyebrow color="light">OFFICE OF THE CIO</Eyebrow>
              <Heading variant="h1" color="light" className="mb-6 max-w-2xl">
                Technology that runs the business and AI that grows it.
              </Heading>
              <Lede color="light" className="max-w-2xl">
                We build the stack you&apos;ll scale on, secure the business so customers and
                regulators trust you, run the operation day to day, ship the product faster, and
                bring AI agents into the work where they earn their place. Embedded delivery, not
                just advisory.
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
            <HeroMotion variant="technology" />
          </div>
        </div>
      </section>

      {/* Section 2 — Why Office of the CIO */}
      <Section variant="light">
        <div className="max-w-prose mx-auto">
          <Eyebrow>WHY THIS FRAMING</Eyebrow>
          <Heading variant="h2" className="mb-8">
            Technology is too important to advise without delivering.
          </Heading>
          <div className="space-y-5 text-body text-muted">
            <p>
              The Office of the CIO at most professional services firms is an advisory function.
              They produce roadmaps, target operating models, vendor recommendations, and strategy
              decks. The implementation goes to a different vendor — usually a systems integrator or
              a staff-augmentation shop — and the strategy doesn&apos;t always survive contact with
              the implementation.
            </p>
            <p>
              We organize the Office of the CIO around delivery. Architecture, security, IT
              operations, product engineering, and AI adoption — all five disciplines staffed with
              senior practitioners who can advise and build. The strategy and the build come from the
              same team. The accountability stays with one firm.
            </p>
            <p>
              This matters more in technology than almost anywhere else in the business. The
              decisions are too consequential and the gap between strategy and execution is where
              most technology programs fail.
            </p>
          </div>
        </div>
      </Section>

      {/* Section 3 — Five Sub-Areas */}
      <Section variant="light">
        <Eyebrow>WHAT WE DELIVER</Eyebrow>
        <Heading variant="h2" className="mb-12">
          Five sub-areas. One Office.
        </Heading>

        <div className="space-y-16">
          {/* Build the Stack */}
          <div id="build-the-stack" className="scroll-mt-20">
            <div className="w-10 h-px bg-teal mb-4" aria-hidden="true" />
            <h3 className="text-heading-md font-semibold text-ink mb-4">Build the Stack</h3>
            <p className="text-body text-muted mb-4 max-w-2xl">
              Modern architecture and core technology infrastructure — the stack the business runs
              on. ERP selection and implementation. Cloud foundations. Financial systems. Data
              architecture. The systems-of-record that hold the business together.
            </p>
            <p className="text-sm text-muted italic">
              ERP selection projects $40K–$120K fixed-scope. Implementation oversight
              $20K–$80K/month. Cloud foundation build $50K–$300K. Financial systems implementation
              $50K–$200K.
            </p>
          </div>

          {/* Secure the Business */}
          <div id="secure-the-business" className="scroll-mt-20">
            <div className="w-10 h-px bg-teal mb-4" aria-hidden="true" />
            <h3 className="text-heading-md font-semibold text-ink mb-4">Secure the Business</h3>
            <p className="text-body text-muted mb-4 max-w-2xl">
              Cybersecurity, compliance readiness, and risk management. The work that keeps the
              business defensible when customers, regulators, auditors, insurers, and adversaries
              all want different things.
            </p>
            <p className="text-sm text-muted italic">
              Security baselines $20K–$60K fixed. SOC 2 readiness $40K–$100K. ISO 27001
              $80K–$200K. Fractional CISO $5K–$15K/month.
            </p>
          </div>

          {/* Run the Operation */}
          <div id="run-the-operation" className="scroll-mt-20">
            <div className="w-10 h-px bg-teal mb-4" aria-hidden="true" />
            <h3 className="text-heading-md font-semibold text-ink mb-4">Run the Operation</h3>
            <p className="text-body text-muted mb-4 max-w-2xl">
              IT operations and managed services. Day-to-day technology operations — help desk,
              identity management, endpoint management, application support, network operations. The
              unglamorous work that keeps the business running.
            </p>
            <p className="text-sm text-muted italic">
              Managed services typically $80–$250 per user per month for full-stack management.
              Operations leadership $8K–$25K/month. Improvement programs $30K–$120K project-based.
            </p>
          </div>

          {/* Ship the Product */}
          <div id="ship-the-product" className="scroll-mt-20">
            <div className="w-10 h-px bg-teal mb-4" aria-hidden="true" />
            <h3 className="text-heading-md font-semibold text-ink mb-4">Ship the Product</h3>
            <p className="text-body text-muted mb-4 max-w-2xl">
              Software engineering and product delivery. The work that ships features, builds
              platforms, scales applications, and integrates systems. For businesses where technology
              is the product, or where custom software is core to differentiation.
            </p>
            <p className="text-sm text-muted italic">
              Fractional engineering leadership $8K–$30K/month. Project work $25K–$200K. Architecture
              and diligence reviews $15K–$50K fixed.
            </p>
          </div>

          {/* Adopt the AI */}
          <div id="adopt-the-ai" className="scroll-mt-20">
            <div className="w-10 h-px bg-teal mb-4" aria-hidden="true" />
            <h3 className="text-heading-md font-semibold text-ink mb-4">Adopt the AI</h3>
            <p className="text-body text-muted mb-4 max-w-2xl">
              AI strategy, agent design, governance, deployment, and adoption. The work of figuring
              out where AI fits in the business, what it costs to deploy responsibly, what risks come
              with it, and how to actually move from pilot to production.
            </p>
            <p className="text-sm text-muted italic">
              AI strategy engagements $40K–$150K fixed-scope. AI governance build $50K–$200K.
              Embedded AI advisory $8K–$25K/month.
            </p>
          </div>
        </div>
      </Section>

      {/* Section 4 — Microsoft Specialization */}
      <Section variant="light">
        <div className="max-w-prose mx-auto">
          <Eyebrow>STACK SPECIALIZATION</Eyebrow>
          <Heading variant="h2" className="mb-8">
            We&apos;re deliberate about the stack we know best.
          </Heading>
          <div className="space-y-5 text-body text-muted">
            <p>
              PluggedIn has deep working fluency in the Microsoft stack — Azure, Microsoft 365,
              Dynamics 365, Power Platform, Sentinel, Defender, Entra, Purview, Intune, Copilot for
              Microsoft 365, Azure OpenAI Service, and the surrounding ecosystem. For businesses
              running on Microsoft, that fluency is a measurable advantage. We move faster, we make
              better decisions, and we know where the bodies are buried in the platform.
            </p>
            <p>
              We work in other clouds too — AWS, Google Cloud, hybrid environments — and our network
              includes senior practitioners with deep depth in those ecosystems. But we don&apos;t
              pretend to be vendor-agnostic for the sake of being agnostic. If your business runs on
              Microsoft, that&apos;s where we&apos;ll deliver our deepest work. If it doesn&apos;t,
              we&apos;ll be honest about which parts of our stack fluency apply and which
              don&apos;t.
            </p>
          </div>
        </div>
      </Section>

      {/* Section 5 — Working Alongside Others */}
      <Section variant="light">
        <div className="max-w-prose mx-auto">
          <Eyebrow>WORKING ALONGSIDE OTHERS</Eyebrow>
          <Heading variant="h2" className="mb-8">
            We work with your team, your vendors, and your incumbent firms.
          </Heading>
          <div className="space-y-5 text-body text-muted">
            <p>
              Most Office of the CIO engagements run alongside existing technology functions —
              internal IT teams, external systems integrators, software vendors, managed services
              providers, and other advisory firms. We add senior depth where it&apos;s missing; we
              don&apos;t try to displace working relationships.
            </p>
            <p>
              Common configurations include working alongside an internal IT director who needs
              senior strategic partnership, partnering with a systems integrator on an implementation
              while we hold the business-side accountability, taking over from a managed services
              provider that isn&apos;t performing, or co-leading an AI initiative with internal
              product or engineering teams.
            </p>
            <p>
              We&apos;re explicit at the start of every engagement about who does what. Engagements
              with a clear scope of our work, your team&apos;s work, and the vendor handoffs perform
              measurably better than engagements where the boundaries are ambiguous.
            </p>
          </div>
        </div>
      </Section>

      {/* Photo divider before Engagement Models */}
      <div className="relative w-full aspect-[16/7] overflow-hidden">
        <Image
          src="/photos/team-01-cio-wocintech.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
          aria-hidden="true"
        />
      </div>

      {/* Section 6 — Engagement Models */}
      <Section variant="light">
        <Eyebrow>HOW WE STRUCTURE WORK</Eyebrow>
        <Heading variant="h2" className="mb-10">
          Three engagement shapes for technology work.
        </Heading>
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            {
              title: 'Project Engagement',
              body: "Defined scope, defined timeline, defined outcome. Common for ERP selections, security build-outs, AI deployments, and other bounded technology initiatives.",
            },
            {
              title: 'Fractional Partnership',
              body: 'Senior practitioner embedded into your technology leadership cadence. Common configurations include fractional CIO, fractional CTO, fractional CISO, or combined fractional CIO+CISO.',
            },
            {
              title: 'Managed Delivery',
              body: 'Operational ownership of a technology function or initiative. Outsourced IT operations. Managed AI governance program. Full transformation program ownership.',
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

      {/* Section 7 — Closing CTA */}
      <section className="relative bg-navy overflow-hidden py-section">
        <div className="relative z-10 mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <CTABlock
            headline="Tell us what the technology needs to do, and what's getting in the way."
            subheadline="The Office of the CIO is broad. Every engagement starts with a discovery call to understand which sub-areas need attention, which stack you run on, and what your team can carry. We'll tell you within one conversation whether we're the right partner."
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
            <Link href="/services/strategy-and-transformation" className="text-teal hover:underline">
              Strategy &amp; Transformation
            </Link>{' '}
            to see the full picture.
          </p>
        </div>
      </section>
    </>
  )
}
