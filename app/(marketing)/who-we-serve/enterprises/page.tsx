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
  title: 'For Enterprises — PluggedIn Advisory',
  description:
    'Practitioner teams embedded in your transformations, transactions, and AI adoption work — without the layered hierarchy of legacy firms.',
  openGraph: {
    title: 'For Enterprises — PluggedIn Advisory',
    description: 'Practitioner depth without the layered hierarchy.',
    images: [{ url: '/brand/pluggedin-og-card.png', width: 1200, height: 630 }],
    type: 'website',
  },
}

const triggers = [
  {
    title: 'A transformation that has stalled.',
    body: 'The strategy was set, the consultants delivered the deck, and twelve months later the change hasn\'t landed. You need senior practitioners who can re-enter the work, diagnose what\'s stuck, and execute the parts that need doing. Not a fresh strategy — a fresh delivery.',
  },
  {
    title: 'A transaction with hard timing.',
    body: 'A divestiture, an acquisition, a recapitalization, a carve-out. The deal mechanics are clear; the operational and financial execution is where the value gets won or lost. You need senior people who\'ve done this before, embedded with your team, fluent across finance, technology, and operations.',
  },
  {
    title: 'A technology overhaul too critical to outsource.',
    body: 'Replacing the ERP. Migrating to a new cloud architecture. Standing up a new financial system. Rebuilding the security posture. Work that\'s too important for a vendor-led implementation alone, but too operationally heavy for your internal team to own without senior augmentation.',
  },
  {
    title: 'An AI adoption push with real stakes.',
    body: 'Your board is asking for AI strategy. Your operating units are running uncoordinated pilots. Your CIO needs governance, your CFO needs ROI, your legal team needs control. You need a partner who\'s done this in regulated industries — and who can advise your team without becoming dependent on us.',
  },
  {
    title: 'A leadership gap that can\'t wait for a search.',
    body: 'A CFO transition, a CIO departure, a Chief of Staff vacancy. The function can\'t pause. You need an interim senior practitioner who can hold the seat, develop the team, and hand off cleanly to the permanent hire when they arrive.',
  },
  {
    title: 'A regulatory or compliance lift on a deadline.',
    body: 'A new regulatory standard, an upcoming audit, a remediation order, a pre-IPO compliance build. Specific deliverables, hard dates, no room for ramp time. You need a practitioner team that arrives ready and produces.',
  },
]

const differentiators = [
  {
    title: 'Practitioner depth without the layered hierarchy',
    body: 'The team you meet in the first conversation is the team that delivers. Engagements aren\'t staffed with a partner up front and junior consultants for the duration. Direct access to practitioner judgment is structural, not negotiable.',
  },
  {
    title: 'Cross-functional work, single accountable team',
    body: 'Most enterprise initiatives cross finance, technology, and strategy. A transformation needs financial impact modeling, system implementation, and operating model redesign together. We deliver the cross-functional work in a single engagement, with the same team holding the integration. No multi-vendor coordination overhead, no scope-of-work gaps where the disciplines meet.',
  },
  {
    title: 'Modern delivery infrastructure, transparent governance',
    body: 'Our practitioners use approved enterprise AI tools under documented data controls, with retention disabled where the tool allows and no client data used for model training where contractually covered. We can deliver in AI-Free mode for engagements where regulatory caution or internal policy calls for it.',
  },
  {
    title: 'Microsoft stack specialization',
    body: 'For enterprises running on Microsoft — Azure, Microsoft 365, Dynamics 365, Power Platform, Sentinel, Defender, Intune, Purview — we bring deep working fluency. We\'re not vendor-agnostic for the sake of being agnostic. We\'re deliberate about the stack we know best, and we say so.',
  },
  {
    title: 'Practitioner culture, not partner culture',
    body: 'The biggest complaints we hear from enterprise leaders about their existing firms: layered teams, partner drift after PE acquisitions, junior staffing under senior pricing, decisions escalating up a chain the client can\'t see. We\'re built deliberately the other way. Practitioner teams do the work — at every level the engagement requires.',
  },
]

const engagementShapes = [
  {
    title: 'Project Engagement',
    meta: 'Defined scope. Defined timeline. Named team.',
    body: 'Specific work bounded in scope and time. Common engagements include transformation execution recovery, transaction support (pre-deal, deal, integration), ERP or financial systems implementation oversight, AI adoption strategy and governance build, regulatory readiness programs, pre-IPO finance and operations build, cybersecurity posture and SOC 2 / ISO programs, and operating model redesign.',
    best: 'Discrete strategic initiatives where the deliverable and timeline are clear.',
  },
  {
    title: 'Fractional Leadership',
    meta: 'Multi-quarter to multi-year fractional engagement, scaled to the role.',
    body: 'A practitioner embedded into your leadership cadence in a defined capacity. Common configurations: embedded Office of the CFO partner, embedded Office of the CIO partner for strategic technology guidance and vendor oversight, embedded Office of Strategy partner for planning cycles and M&A pipeline, combined finance + technology partnership, and interim leadership during a transition or search.',
    best: 'Enterprise functions that need ongoing senior depth without a permanent hire — or transitional periods requiring senior interim leadership.',
  },
  {
    title: 'Full Engagement',
    meta: 'Operational ownership with service expectations, reporting cadence, and handback plan defined in the SOW.',
    body: 'Full operational ownership of a function or initiative. Common scenarios: outsourced Office of the CFO during high-growth or transition, managed AI governance program, full lifecycle transformation program from strategy through execution, and stand-up of a new function such as an internal audit team or compliance program.',
    best: 'Enterprise needs that exceed project-based work and require sustained operational presence, but don\'t yet justify permanent build-out.',
  },
]

const trustBlocks = [
  {
    title: 'Data governance',
    body: 'Approved enterprise AI tools with retention disabled where the tool allows and no client data used for model training where contractually covered. Data residency is scoped at engagement start and supported on a per-tool basis; constraints may affect tool selection, timing, and pricing.',
  },
  {
    title: 'Contracts and agreements',
    body: 'NDAs are signed by default at first contact. BAAs, DPAs, MSAs, and industry-specific data-handling addenda signed before any sensitive data exchange. We are prepared to review client paper and negotiate data, insurance, liability, and security terms during contracting.',
  },
  {
    title: 'Security posture',
    body: 'Internal security practices follow SOC 2 control families. Formal SOC 2 attestation is in progress. We can provide documentation of relevant internal controls, AI tooling configurations, and access management practices during diligence.',
  },
  {
    title: 'Insurance and liability',
    body: 'We carry professional liability and cyber liability insurance at appropriate enterprise levels. Certificates of insurance available on request during contracting.',
  },
  {
    title: 'References',
    body: 'At our stage, references are confidential and provided during the contracting process to qualified prospective clients. We don\'t publish client logos until our portfolio is mature enough to do so without singling out individual clients.',
  },
]

const faqs: FAQItem[] = [
  {
    question: 'How do we know your senior practitioners stay senior throughout the engagement?',
    answer:
      'The same senior practitioners who scope the engagement deliver the engagement. We don\'t have a partner-up-front-then-junior-team model. Engagement letters name the senior people involved, and we don\'t substitute them without explicit client agreement.',
  },
  {
    question: 'Can you sign our standard MSA?',
    answer:
      'Yes, in most cases. We\'ve worked through Fortune 1000 procurement standards before. For most clauses, our standard terms and yours are compatible. Where they aren\'t, our legal team negotiates with yours during contracting.',
  },
  {
    question: 'Do you use offshore resources?',
    answer:
      'No. Our practitioners are senior, and our network spans multiple geographies, but we don\'t use traditional offshore staff augmentation models. The senior practitioner you contract with is the senior practitioner who delivers.',
  },
  {
    question: 'What\'s your AI governance posture for regulated industries?',
    answer:
      'We deliver under our AI-Amplified default model with strict data governance — but for engagements in regulated industries (banking, insurance, healthcare-adjacent, public sector), many clients elect AI-Free Delivery for all or part of the engagement. Either choice is honored contractually. See AI Principles for the full mode comparison.',
  },
  {
    question: 'How do you price enterprise engagements?',
    answer:
      'Pricing is set per engagement after the discovery call. We don\'t publish ranges, and we don\'t bill on hours. Most enterprise work is scoped on outcome and price-fixed; multi-quarter partnerships use monthly retainers with defined scope; full engagements use service-level commitments. The pricing logic is transparent in every proposal.',
  },
  {
    question: 'Do you have specific industry expertise?',
    answer:
      'Our practitioners and network span multiple industries. We don\'t lead with industry positioning publicly because most of our work is industry-agnostic at the senior level — but for engagements where industry depth is essential, we mobilize practitioners from our network with that specific fluency. Discussed in scoping.',
  },
  {
    question: 'Can you work alongside our existing Big Four firm?',
    answer:
      'Yes. Most of our enterprise engagements run alongside existing Big Four relationships. We don\'t compete with audit, tax, or independence-restricted advisory work. We deliver the work the Big Four can\'t take on for independence reasons, or the work that needs more operational depth than their advisory practices typically provide.',
  },
  {
    question: 'What if the engagement is too sensitive to scope without preliminary work?',
    answer:
      'For highly sensitive engagements, we can begin with a scoped diagnostic — typically 2–4 weeks, fixed-scope — that produces a privileged read-out and a recommended scope of work. The diagnostic phase carries the same NDA protections as a full engagement.',
  },
]

export default function EnterprisesPage() {
  return (
    <>
      {/* Section 1 — Hero */}
      <section className="relative overflow-hidden bg-navy py-24 md:py-32 text-white">
        <div className="relative mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.82fr]">
            <div>
              <Eyebrow color="light">FOR ENTERPRISES</Eyebrow>
              <Heading variant="h1" color="light" className="mb-6 max-w-2xl">
                Practitioner depth without the layered hierarchy.
              </Heading>
              <Lede color="light" className="max-w-2xl">
                PluggedIn partners with enterprise leaders running complex organizations through
                transformations, transactions, technology overhauls, and AI adoption. Practitioner
                teams sit at the table with your executives — and stay through delivery.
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
            <HeroMotion variant="enterprise" />
          </div>
        </div>
      </section>

      {/* Section 2 — When Enterprises Bring Us In */}
      <Section variant="light">
        <Eyebrow>WHEN WE GET THE CALL</Eyebrow>
        <Heading variant="h2" className="mb-6">
          Six situations where enterprises engage us.
        </Heading>
        <p className="text-body text-muted mb-10 max-w-2xl">
          Enterprise clients bring PluggedIn in when the work is too senior for the consulting firm
          they have, too specific for the Big Four to staff appropriately, and too critical to risk
          on a generalist. Six patterns recur.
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

      {/* Section 3 — What Sets Us Apart */}
      <Section variant="light">
        <Eyebrow>WHY ENTERPRISES PICK US</Eyebrow>
        <Heading variant="h2" className="mb-10">
          What enterprise leaders tell us made the difference.
        </Heading>
        <div className="space-y-8 max-w-2xl">
          {differentiators.map((d) => (
            <div key={d.title}>
              <div className="w-8 h-px bg-teal mb-3" aria-hidden="true" />
              <h3 className="text-heading-md font-semibold text-ink mb-2">{d.title}</h3>
              <p className="text-body text-muted">
                {d.body}{' '}
                {d.title === 'Modern delivery infrastructure, transparent governance' && (
                  <Link href="/ai-principles" className="text-teal hover:underline">
                    See our AI Principles.
                  </Link>
                )}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Section 4 — Engagement Models */}
      <Section variant="light">
        <Eyebrow>ENGAGEMENT MODELS</Eyebrow>
        <Heading variant="h2" className="mb-10">
          Three shapes for enterprise work.
        </Heading>
        <div className="grid gap-6 sm:grid-cols-3">
          {engagementShapes.map((shape) => (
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

      {/* Photo divider before Working Alongside Others */}
      <div className="relative w-full aspect-[16/7] overflow-hidden">
        <Image
          src="/photos/team-08-enterprises-mixed-asia.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
          aria-hidden="true"
        />
      </div>

      {/* Section 5 — Working Alongside Others */}
      <Section variant="light">
        <div className="max-w-prose mx-auto">
          <Eyebrow>WORKING ALONGSIDE OTHERS</Eyebrow>
          <Heading variant="h2" className="mb-8">
            We don&apos;t try to replace your other advisors.
          </Heading>
          <div className="space-y-5 text-body text-muted">
            <p>
              Most enterprise clients arrive at PluggedIn already working with multiple advisory
              firms — a Big Four for audit and tax, a strategy boutique for board work, a systems
              integrator for technology, a law firm for transaction work. We&apos;re not trying to
              displace any of them.
            </p>
            <p>
              We&apos;re built to fit between and beside them. Where the Big Four can&apos;t engage
              because of independence rules, we engage. Where a strategy firm produced a deck that
              needs to become an operating reality, we deliver. Where an SI is implementing the
              technology and someone needs to hold the financial impact modeling and adoption
              planning, we&apos;re that someone.
            </p>
            <p>
              We won&apos;t propose work that conflicts with your existing engagements. We&apos;ll
              often work alongside other firms — coordinating directly with them, reporting jointly
              to your leadership, integrating our deliverables with theirs. We&apos;re explicit
              about scope, hand-offs, and where our work ends and another firm&apos;s begins.
            </p>
          </div>
        </div>
      </Section>

      {/* Section 6 — Trust and Governance */}
      <Section variant="light">
        <Eyebrow>ENTERPRISE-GRADE TRUST</Eyebrow>
        <Heading variant="h2" className="mb-10">
          What enterprise procurement teams need to know.
        </Heading>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {trustBlocks.map((block) => (
            <div key={block.title}>
              <div className="w-6 h-px bg-teal mb-3" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-ink mb-2">{block.title}</h3>
              <p className="text-sm text-muted">{block.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-body text-muted">
          See our full{' '}
          <Link href="/ai-principles" className="text-teal hover:underline">
            AI Principles
          </Link>{' '}
          for complete data and delivery posture documentation.
        </p>
      </Section>

      {/* Section 7 — FAQ */}
      <Section variant="light">
        <div className="max-w-2xl mx-auto">
          <Eyebrow>FREQUENTLY ASKED</Eyebrow>
          <Heading variant="h2" className="mb-8">
            What enterprise leaders ask us most.
          </Heading>
          <FAQAccordion items={faqs} />
        </div>
      </Section>

      {/* Section 8 — Closing CTA */}
      <section className="relative bg-navy overflow-hidden py-section">
        <div className="relative z-10 mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <CTABlock
            headline="Let's talk about the engagement on your mind."
            subheadline="Enterprise engagements often start with a single 30-minute conversation. Tell us where you are and what's stuck. We'll tell you whether we're the right partner, what we'd do, and what we wouldn't take on. No pitch deck, no qualification gauntlet."
            actions={[
              { label: 'Start a Conversation', href: '/contact', variant: 'primary' },
            ]}
          />
          <p className="text-center text-sm text-off/50 mt-4">
            Or read our{' '}
            <Link href="/ai-principles" className="text-teal hover:underline">
              AI Principles
            </Link>{' '}
            to see how we handle data and delivery posture for enterprise engagements.
          </p>
        </div>
      </section>
    </>
  )
}
