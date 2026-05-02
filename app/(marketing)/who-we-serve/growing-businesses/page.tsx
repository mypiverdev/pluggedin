import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { HeroMotion } from '@/components/brand/HeroMotion'
import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Heading } from '@/components/ui/Heading'
import { Lede } from '@/components/ui/Lede'
import { CTABlock } from '@/components/shared/CTABlock'
import { FAQAccordion } from '@/components/shared/FAQAccordion'
import type { FAQItem } from '@/components/shared/FAQAccordion'

export const metadata: Metadata = {
  title: 'For Growing Businesses — PluggedIn Advisory',
  description:
    'Senior fractional finance, technology, and strategy expertise for $5M–$100M businesses past startup, into scale.',
  openGraph: {
    title: 'For Growing Businesses — PluggedIn Advisory',
    description: 'Past startup. Into scale.',
    images: [{ url: '/brand/pluggedin-og-card.png', width: 1200, height: 630 }],
    type: 'website',
  },
}

const triggers = [
  {
    title: 'Your finance function hit its ceiling.',
    body: 'The bookkeeper who got you from $2M to $10M can\'t get you to $25M. Your CFO is overstretched, your reporting is late, and your forecasts no longer hold up under scrutiny. You need senior finance leadership before the next investor conversation, audit, or acquisition opportunity arrives.',
  },
  {
    title: 'Your technology stack is duct tape.',
    body: 'Spreadsheets where you need systems. Manual processes where you need automation. An ERP decision you\'ve been deferring for three years. The ad-hoc tooling that worked at $5M is slowing you down at $20M, and replacing it without breaking the business is harder than it looks.',
  },
  {
    title: 'You\'re preparing for a transaction.',
    body: 'A sale, a recap, a strategic acquisition, a private equity conversation. The numbers need to be clean, the systems need to be defensible, and the diligence team is going to find every weakness you haven\'t fixed. You need senior help to get ready — and the timeline is shorter than you\'d like.',
  },
  {
    title: 'You took on outside capital and the expectations shifted.',
    body: 'A growth equity investor came in. A PE sponsor took a stake. A strategic partner took a seat on the board. The reporting cadence changed. The KPI conversations got harder. The expectation of professional finance and operations is now real, and your team isn\'t quite there yet.',
  },
  {
    title: 'You can\'t justify a full C-suite, but you\'ve outgrown not having one.',
    body: 'A full-time CFO is a major commitment of capital and headcount. So is a full-time CIO. A full-time CISO if you need one is more. You don\'t need any of them at full time — but you do need senior expertise in the room, on the cadence the business requires.',
  },
  {
    title: 'Compliance, security, or AI is becoming a real conversation.',
    body: 'Customers asking for SOC 2. Insurance asking for a security baseline. Board asking about your AI strategy. Industry regulators asking questions that need real answers. The work that used to feel like overhead is now blocking growth — and it needs senior judgment to navigate.',
  },
]

const differentiators = [
  {
    title: 'Cross-functional work, single accountable team',
    body: 'When an engagement requires both finance and technology leadership — ERP selections that reshape the finance function, AI adoptions that change the operating model, security investments that gate enterprise contracts — the same senior team holds the integration. No second vendor to onboard mid-engagement, no coordination overhead between disciplines, one accountable lead.',
  },
  {
    title: 'Senior practitioners, not junior teams with senior sales',
    body: 'The senior practitioner involved in scoping remains accountable through delivery, with the delivery team named before kickoff. Direct access to senior judgment is structural, not optional.',
  },
  {
    title: 'Defined scopes, transparent contracts',
    body: 'For the work that can be productized — close optimization, ERP selection, SOC 2 readiness, cap table cleanup — we set scope and price together at the start of the engagement, in writing. You know what you\'re getting before the work begins. Custom work stays custom; the rest moves at the speed of decision.',
  },
  {
    title: 'AI-amplified, human-led',
    body: 'Our delivery model lets us serve growing businesses with senior practitioner work at price points that fit your scale. AI handles document review, scenario modeling, and first-draft analysis. Senior practitioners hold every meaningful decision. AI work uses approved enterprise data controls, retention disabled where the tool allows, and no client data used for model training where contractually covered.',
  },
]

const steps = [
  {
    number: '1',
    title: 'Discovery call',
    meta: 'Free, 30 minutes.',
    body: 'We listen, ask sharp questions, and tell you within the call which engagement shape fits and what it would look like.',
  },
  {
    number: '2',
    title: 'Scoping conversation',
    meta: '1–2 weeks.',
    body: 'If there\'s a fit, we go deeper. Understand the business, meet the team, look at what\'s working and what isn\'t. Produce a written scope and a price.',
  },
  {
    number: '3',
    title: 'Engagement kickoff',
    meta: '',
    body: 'Engagement letter signed, mode selected (AI-Amplified or AI-Free), team introduced, first deliverables scheduled. Most fractional engagements ramp inside two weeks of signing.',
  },
  {
    number: '4',
    title: 'Ongoing cadence',
    meta: '',
    body: 'Weekly or biweekly check-ins, monthly business reviews, quarterly strategic alignment. We adjust the rhythm to match your business, not ours.',
  },
]

const faqs: FAQItem[] = [
  {
    question: 'How is fractional different from interim?',
    answer:
      'Fractional is ongoing — a senior practitioner embedded part-time as a permanent fixture of your leadership team. Interim is full-time but temporary — covering a specific role through a transition, search, or transformation. We do both. Some engagements start interim and shift to fractional as the business stabilizes.',
  },
  {
    question: 'What does a fractional CFO engagement actually cost?',
    answer:
      'Pricing is set per engagement after the discovery call. Monthly retainers are driven by revenue band, close/reporting maturity, board or lender requirements, transaction support, team oversight, and weekly cadence — not by an arbitrary time block. We don\'t publish ranges; we price for the actual work, in writing, before the engagement begins.',
  },
  {
    question: 'Can we start small and expand?',
    answer:
      'Yes. Many of our growing-business engagements start with a single project — a close optimization, an ERP selection, a SOC 2 readiness assessment — and expand into ongoing fractional partnership when the value is clear. We don\'t push toward expansion; we let it follow from the work.',
  },
  {
    question: 'Will you replace our existing team?',
    answer:
      'No. We work alongside your team, not in place of it. Fractional CFO presence often includes mentoring an existing controller. Fractional CIO presence often includes upskilling an internal IT lead. Our job is to add senior expertise where it\'s missing, not to displace people who are doing good work.',
  },
  {
    question: 'What about confidentiality during a transaction?',
    answer:
      'Sensitive transactions — sales, recaps, acquisitions — require strict confidentiality. We handle them every quarter. Engagement letters include transaction-grade NDAs by default. Internal communication about transaction work is need-to-know across our team. We\'ll match whatever protocols your bankers, lawyers, or sponsors require.',
  },
  {
    question: 'Do you have industry expertise?',
    answer:
      'Our practice spans multiple industries through senior practitioners with deep functional and sector experience. We deliberately don\'t lead with industry positioning — most of our growing-business work is industry-agnostic at the strategic level — but for engagements where industry context matters (regulated industries, specialized accounting, sector-specific compliance), we mobilize practitioners with that depth from our network.',
  },
  {
    question: 'What if we need help we don\'t see listed here?',
    answer:
      'Most things growing businesses need fall somewhere across finance, technology, or strategy — which is what we do. If you\'re not sure whether your situation fits, the discovery call answers that question quickly. We\'ll tell you whether we\'re the right partner, and if we\'re not, we\'ll often know who is.',
  },
  {
    question: 'Can you sign a BAA or industry-specific compliance agreement?',
    answer:
      'Yes. We sign BAAs, DPAs, and industry-specific compliance addenda when the work calls for them. Healthcare-adjacent businesses, regulated financial services, and businesses serving public-sector customers commonly require these. Standard part of engagement scoping.',
  },
]

export default function GrowingBusinessesPage() {
  return (
    <>
      {/* Section 1 — Hero */}
      <section className="relative overflow-hidden bg-navy py-24 md:py-32 text-white">
        <div className="relative mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.82fr]">
            <div>
              <Eyebrow color="light">FOR GROWING BUSINESSES</Eyebrow>
              <Heading variant="h1" color="light" className="mb-6 max-w-2xl">
                Past startup. Into scale. Where most businesses get stuck.
              </Heading>
              <Lede color="light" className="max-w-2xl">
                PluggedIn partners with growing businesses — typically $5M to $100M in revenue —
                that have outgrown their first systems, their first team, and their first set of
                answers. We bring senior finance, technology, and strategy expertise embedded
                alongside your team. Fractional, project-based, or full engagement. Sized to what
                you actually need.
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
            <HeroMotion variant="growth" />
          </div>
        </div>
      </section>

      {/* Section 2 — Where You Probably Are */}
      <Section variant="light">
        <Eyebrow>SOUND FAMILIAR?</Eyebrow>
        <Heading variant="h2" className="mb-6">
          One of these is probably true.
        </Heading>
        <p className="text-body text-muted mb-10 max-w-2xl">
          Every growing business we work with is in one of a few specific positions. If you
          recognize yours below, you&apos;re in the right place.
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {triggers.map((t) => (
            <div key={t.title} className="border border-slate-brand/20 rounded-lg p-6">
              <div className="w-6 h-px bg-teal mb-3" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-ink mb-2">{t.title}</h3>
              <p className="text-sm text-muted">{t.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Section 3 — What We Bring */}
      <Section variant="light">
        <div className="max-w-prose mx-auto">
          <Eyebrow>WHAT WE BRING</Eyebrow>
          <Heading variant="h2" className="mb-8">
            The senior expertise you need, sized to your stage.
          </Heading>
          <div className="space-y-5 text-body text-muted">
            <p>
              Growing businesses sit in a particular gap. You&apos;re too sophisticated for
              generalist consultants and bookkeepers. You&apos;re not yet large enough — or rich
              enough — for Big Four engagements and full-time C-suite hires. The advisors you can
              afford often aren&apos;t senior enough; the ones who are senior enough often
              won&apos;t engage at your scale.
            </p>
            <p>
              We&apos;re built for that gap. Senior practitioners delivering finance, technology,
              and strategy work — embedded alongside your team at the level the business actually
              needs. Fractional when ongoing presence is the right shape. Project-based when the
              work is bounded. Full engagement when the work demands it.
            </p>
          </div>
        </div>
      </Section>

      {/* Section 4 — Engagement Shapes */}
      <Section variant="light">
        <Eyebrow>ENGAGEMENT MODELS</Eyebrow>
        <Heading variant="h2" className="mb-10">
          Three engagement shapes for growing businesses.
        </Heading>
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            {
              title: 'Fractional Leadership',
              meta: 'Monthly retainer. Senior practitioner embedded part-time.',
              body: 'Senior expertise — CFO, CIO, controller, CISO, or a custom mix — embedded into your leadership cadence. They join your weekly meetings, sit in your board prep, weigh in on hires, and own the parts of the function that need senior judgment. Hours scale with the business. Same practitioner over time.',
              best: 'Businesses that need senior expertise on an ongoing cadence but don\'t yet justify full-time hires.',
            },
            {
              title: 'Project Engagements',
              meta: 'Defined scope. Defined timeline. Defined outcome.',
              body: 'Specific work scoped at the start, delivered to a clear endpoint. Common projects: ERP selection and implementation, financial systems migration, month-end close optimization, FP&A function build-out, cybersecurity baseline and SOC 2 readiness, cloud infrastructure migration, AI adoption pilot, pre-transaction readiness.',
              best: 'Discrete pieces of work where the deliverable is clear and the timeline is bounded.',
            },
            {
              title: 'Full Engagement',
              meta: 'Operational ownership. SLA-backed. Clear handback plan.',
              body: 'When you need PluggedIn to own a function operationally — running the close, managing the IT operation, leading a transformation — we step in with a defined scope, a service-level commitment, and a written handback plan for when you\'re ready to bring it back in-house.',
              best: 'Situations where the business needs full operational coverage, often temporarily, and the alternative is a hire that isn\'t right for the moment.',
            },
          ].map((shape) => (
            <div key={shape.title} className="flex flex-col">
              <div className="w-8 h-px bg-teal mb-4" aria-hidden="true" />
              <h3 className="text-heading-md font-semibold text-ink mb-1">{shape.title}</h3>
              <p className="text-xs text-muted italic mb-3">{shape.meta}</p>
              <p className="text-body text-muted mb-3 flex-1">{shape.body}</p>
              <p className="text-sm text-muted">
                <span className="font-medium text-ink">Best for:</span> {shape.best}
              </p>
              <Link
                href="/contact"
                className="mt-4 text-sm text-teal hover:underline font-medium"
              >
                Discuss this model →
              </Link>
            </div>
          ))}
        </div>
      </Section>

      {/* Section 5 — What Sets Us Apart */}
      <Section variant="light">
        <Eyebrow>WHY MID-MARKET LEADERS PICK US</Eyebrow>
        <Heading variant="h2" className="mb-10">
          What we hear most often.
        </Heading>
        <div className="grid gap-8 sm:grid-cols-2">
          {differentiators.map((d) => (
            <div key={d.title}>
              <div className="w-8 h-px bg-teal mb-3" aria-hidden="true" />
              <h3 className="text-heading-md font-semibold text-ink mb-2">{d.title}</h3>
              <p className="text-body text-muted">
                {d.body}{' '}
                {d.title === 'AI-amplified, human-led' && (
                  <Link href="/ai-principles" className="text-teal hover:underline">
                    See our AI Principles.
                  </Link>
                )}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Section 6 — How Engagements Begin */}
      <Section variant="light">
        <Eyebrow>GETTING STARTED</Eyebrow>
        <Heading variant="h2" className="mb-10">
          Starting with us.
        </Heading>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div key={step.number}>
              <div className="text-2xl font-bold text-teal mb-3">{step.number}</div>
              <h3 className="text-heading-md font-semibold text-ink mb-1">{step.title}</h3>
              {step.meta && <p className="text-xs text-muted italic mb-2">{step.meta}</p>}
              <p className="text-body text-muted">{step.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Photo divider before FAQ */}
      <div className="relative w-full aspect-[16/7] overflow-hidden">
        <Image
          src="/photos/team-07-growing-women-collab.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
          aria-hidden="true"
        />
      </div>

      {/* Section 7 — FAQ */}
      <Section variant="light">
        <div className="max-w-2xl mx-auto">
          <Eyebrow>FREQUENTLY ASKED</Eyebrow>
          <Heading variant="h2" className="mb-8">
            What growing-business leaders ask us most.
          </Heading>
          <FAQAccordion items={faqs} />
        </div>
      </Section>

      {/* Section 8 — Closing CTA */}
      <section className="relative bg-navy overflow-hidden py-section">
        <div className="relative z-10 mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <CTABlock
            headline="Let's talk about where the business actually is."
            subheadline="Tell us where you are and what's stuck. We'll tell you within one conversation whether we're the right partner — and what we'd do if we are."
            actions={[
              { label: 'Start a Conversation', href: '/contact', variant: 'primary' },
            ]}
          />
          <p className="text-center text-sm text-off/50 mt-4">
            Or read our{' '}
            <Link href="/ai-principles" className="text-teal hover:underline">
              AI Principles
            </Link>{' '}
            to see how we handle your data and decisions.
          </p>
        </div>
      </section>
    </>
  )
}
