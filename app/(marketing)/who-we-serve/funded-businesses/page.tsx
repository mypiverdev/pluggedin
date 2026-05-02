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
  title: 'For Funded Businesses — PluggedIn Advisory',
  description:
    'Implementation-grade technical assistance for borrowers, portfolio companies, and grantees — delivered on behalf of CDFIs, banks, foundations, PE sponsors, state agencies, and accelerators.',
  openGraph: {
    title: 'For Funded Businesses — PluggedIn Advisory',
    description: 'Technical assistance that actually moves the business.',
    images: [{ url: '/brand/pluggedin-og-card.png', width: 1200, height: 630 }],
    type: 'website',
  },
}

const institutionalPartners = [
  {
    title: 'CDFIs',
    body: 'We work with CDFI loan funds, credit unions, and venture funds to deliver pre- and post-loan technical assistance to your borrowers. Whether your funding comes through the CDFI Fund, foundation capital, bank CRA partnerships, or state programs, we deliver TA that lifts borrower outcomes and produces the impact data your funders want to see.',
  },
  {
    title: 'Banks Under CRA Obligations',
    body: 'We deliver small-business technical assistance on behalf of banks meeting Community Reinvestment Act commitments. Implementation-grade TA — financial systems, technology infrastructure, compliance readiness — can support CRA documentation when eligible under your bank’s program standards; final treatment remains with your compliance team.',
  },
  {
    title: 'Foundations and Philanthropic Funders',
    body: 'We deliver TA to foundation grantees in small-business development, economic mobility, entrepreneurship support, and impact investing portfolios. Outcomes-focused, reportable, and aligned with the metrics your program officers and trustees track.',
  },
  {
    title: 'Private Equity Sponsors',
    body: 'We support PE portfolio companies — particularly mid-market and lower-middle-market holdings — with operational, financial, and technology work tied to EBITDA improvement plans, operating discipline, reporting quality, and exit readiness. Engagements scoped to your value creation plan.',
  },
  {
    title: 'State and Federal Agencies',
    body: 'We deliver TA under state SSBCI programs, federal small-business support initiatives, and economic development agency contracts. Documentation, reporting, and program-level outcome tracking built into every engagement.',
  },
  {
    title: 'Accelerators and Incubator Networks',
    body: 'We support accelerator graduates and incubator alumni who need senior expertise after the cohort ends. Engagements often funded by the accelerator itself, by ecosystem partners, or co-funded with the founder.',
  },
]

const differentiators = [
  {
    title: 'Implementation, not coaching',
    body: 'Our TA engagements are scoped around implementation deliverables: systems configured, controls documented, reporting built, or readiness gaps closed. When a borrower needs a financial system, we implement it. When they need a cybersecurity baseline, we build it. When they need a clean cap table for the next funding round, we clean it. The deliverable is the work itself, not advice about the work.',
  },
  {
    title: 'Senior practitioners, scoped for the engagement',
    body: 'The same senior practitioners who serve our enterprise and mid-market clients deliver our TA work. Scoped to the size, complexity, and budget of your borrower portfolio — not diluted or junior-staffed. Borrowers get senior expertise they couldn\'t otherwise afford.',
  },
  {
    title: 'AI-amplified delivery, controlled cost',
    body: 'Our delivery model lets us serve smaller engagements at price points that work for TA budgets — without compromising on the senior expertise involved. When AI is permitted by the contract, we use approved enterprise data controls, retention disabled where the tool allows, and no client data used for model training where contractually covered. AI-free delivery is available when required by funder or program rules.',
  },
  {
    title: 'Outcome data your funders want to see',
    body: 'Each engagement can produce a structured outcome packet: baseline, committed deliverables, completed work, and measurable changes where available. Aggregation fields are mapped to your reporting framework — impact reporting, CRA documentation, foundation reports, or program-level outcome dashboards — during scoping.',
  },
  {
    title: 'Capital ecosystem, not just delivery',
    body: 'PluggedIn works across the capital ecosystem — with CDFIs, banks, foundations, PE sponsors, and growth-stage capital providers. When a borrower or grantee outgrows their current funding source and needs the next stage of capital, we know who to introduce.',
  },
]

const engagementModels = [
  {
    title: 'Portfolio TA Contract',
    meta: 'Annual contract. Per-borrower or per-engagement pricing.',
    body: 'We become a TA delivery partner for your institution. You refer borrowers, grantees, or portfolio companies into our engagement intake. We scope each engagement individually, deliver the work, and report outcomes back to you on a cadence that fits your reporting cycle.',
    best: 'CDFIs, banks under CRA, foundations with structured grant portfolios, state agencies, and PE sponsors with multiple portfolio companies.',
  },
  {
    title: 'Program-Specific TA',
    meta: 'Single program, defined cohort, fixed scope.',
    body: 'We design and deliver TA for a specific program — an SSBCI cohort, a foundation initiative, a CRA-funded small business program, an accelerator graduating class. Engagement scoped to the cohort, outcomes documented at the program level.',
    best: 'State agencies running SSBCI or similar programs, foundations launching new initiatives, accelerators wanting post-cohort support, banks running named CRA programs.',
  },
  {
    title: 'Co-Funded Engagements',
    meta: 'Cost shared between institution and borrower.',
    body: 'Some engagements work best when the borrower has skin in the game. We support co-funded models where the institution covers a portion (often 50–80%) and the borrower covers the rest. Increases borrower commitment, extends institutional dollars further, and aligns incentives across all three parties.',
    best: 'Foundations with sustainability goals, CDFIs serving more financially capable borrowers, accelerators with paying alumni, PE sponsors using portfolio company budgets.',
  },
]

const faqs: FAQItem[] = [
  {
    question: 'How does pricing work for our portfolio?',
    answer:
      'It depends on the model. Portfolio TA contracts are typically priced per engagement with volume bands. Program-specific TA is priced as a defined program scope. Co-funded engagements split between institution and borrower. We scope every contract individually based on portfolio size, average engagement complexity, and reporting requirements.',
  },
  {
    question: 'Can you serve borrowers in multiple states or geographies?',
    answer:
      'Yes. We work nationally. For institutions with regional footprints, we structure engagements to match. For multi-state programs, we deliver consistent service across jurisdictions while honoring state-specific compliance differences.',
  },
  {
    question: 'Do you serve businesses below a certain size?',
    answer:
      'We work with businesses across a wide range — from solo founders to mid-market companies. The smallest engagements typically focus on a single discrete deliverable (a financial system, a security baseline, a specific compliance step) rather than full advisory partnerships. We scope to what the business actually needs and what your TA budget supports.',
  },
  {
    question: 'Are you registered to deliver TA under federal programs?',
    answer:
      'We work with institutional partners who are registered providers under federal programs (CDFI Fund, SBA, SSBCI, others). Our engagements are typically structured through those institutional registrations rather than direct federal contracts. If your program requires direct provider registration, we can discuss the path.',
  },
  {
    question: 'How do you handle confidentiality across your portfolio?',
    answer:
      'Each engagement is treated as confidential client work. Borrower information is not shared across engagements. Outcome data is aggregated for institutional reporting in ways that match your reporting standards — typically de-identified or aggregated unless your reporting framework requires named outcomes.',
  },
  {
    question: 'Can we bring you in for a single complex situation rather than a portfolio contract?',
    answer:
      'Yes. Many institutional partners start with a single complex borrower or grantee, see how the engagement runs, and then expand to portfolio-level relationships. We\'re happy to start with one.',
  },
  {
    question: 'What if our funder requires AI-free delivery?',
    answer:
      'We offer fully human delivery on request. Some institutional partners and their funders specify AI-free delivery in their TA contracts, particularly for sensitive populations or regulated programs. We can match that posture. See our AI Principles for how that works.',
  },
  {
    question: 'Do you take equity in borrower companies?',
    answer:
      'No. We deliver TA on a cash-fee basis, paid by the institutional partner or co-funded with the borrower. Equity arrangements complicate the relationship, distort incentives, and don\'t fit the TA model.',
  },
]

export default function FundedBusinessesPage() {
  return (
    <>
      {/* Section 1 — Hero */}
      <section className="relative overflow-hidden bg-navy py-24 md:py-32 text-white">
        <div className="relative mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.82fr]">
            <div>
              <Eyebrow color="light">FOR FUNDED BUSINESSES</Eyebrow>
              <Heading variant="h1" color="light" className="mb-6 max-w-2xl">
                Technical assistance that actually moves the business.
              </Heading>
              <Lede color="light" className="max-w-2xl">
                PluggedIn delivers technical assistance to borrowers, portfolio companies, and
                grantees on behalf of the institutions that fund them — CDFIs, banks, foundations,
                private equity sponsors, state agencies, and accelerator programs. Real
                implementation, not just coaching. Outcomes you can measure, document, and report.
              </Lede>
              <div className="flex flex-wrap gap-4 mt-8">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-teal text-navy text-sm font-semibold hover:bg-teal/90 transition-colors"
                >
                  Talk to us about your portfolio
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded border border-off/30 text-off text-sm font-medium hover:bg-off/10 transition-colors"
                >
                  See how we work
                </Link>
              </div>
            </div>
            <HeroMotion variant="funded" />
          </div>
        </div>
      </section>

      {/* Section 2 — Who This Is For */}
      <Section variant="light">
        <div className="max-w-prose mx-auto">
          <Eyebrow>YOUR PORTFOLIO, OUR DELIVERY</Eyebrow>
          <Heading variant="h2" className="mb-8">
            You fund small businesses. We help them succeed.
          </Heading>
          <div className="space-y-5 text-body text-muted">
            <p>
              If you run a CDFI, manage a small-business lending portfolio at a bank, oversee
              grant programs at a foundation, support portfolio companies at a private equity firm,
              administer a state SSBCI program, or run an accelerator — your success depends on
              the businesses you fund actually growing. You&apos;ve already invested in them. The
              question is what happens next.
            </p>
            <p>
              Coaching helps. Workshops help. Office hours help. But borrowers and grantees usually
              need something more than help — they need someone to do the work alongside them.
              Implement the financial system. Build the security posture. Stand up the technology.
              Close the books. Pass the audit. Land the next contract.
            </p>
            <p>
              That&apos;s what we do. We deliver technical assistance as actual implementation
              work, scoped to the businesses your portfolio supports, paid for by the institution
              that funds them.
            </p>
          </div>
        </div>
      </Section>

      {/* Section 3 — Institutional Partners */}
      <Section variant="light">
        <Eyebrow>INSTITUTIONAL PARTNERS</Eyebrow>
        <Heading variant="h2" className="mb-10">
          The institutions we partner with.
        </Heading>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {institutionalPartners.map((p) => (
            <div key={p.title} className="border border-slate-brand/20 rounded-lg p-6">
              <div className="w-6 h-px bg-teal mb-3" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-ink mb-2">{p.title}</h3>
              <p className="text-sm text-muted">{p.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Section 4 — Our Difference */}
      <Section variant="light">
        <Eyebrow>OUR DIFFERENCE</Eyebrow>
        <Heading variant="h2" className="mb-6">
          Why our technical assistance produces different outcomes.
        </Heading>
        <p className="text-body text-muted mb-10 max-w-2xl">
          The technical assistance market is crowded. Most providers do one of three things —
          coaching, workshops, or generalist consulting. Each has a place. None of them is what we
          do. PluggedIn TA is implementation work — the same finance, technology, and strategy
          capabilities we deliver to enterprise and mid-market clients, scoped and priced for your
          borrowers and grantees.
        </p>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {differentiators.map((d) => (
            <div key={d.title}>
              <div className="w-6 h-px bg-teal mb-3" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-ink mb-2">{d.title}</h3>
              <p className="text-sm text-muted">{d.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Section 5 — Engagement Models */}
      <Section variant="light">
        <Eyebrow>ENGAGEMENT MODELS</Eyebrow>
        <Heading variant="h2" className="mb-10">
          Three ways institutions work with us.
        </Heading>
        <div className="grid gap-6 sm:grid-cols-3">
          {engagementModels.map((model) => (
            <div key={model.title} className="flex flex-col">
              <div className="w-8 h-px bg-teal mb-4" aria-hidden="true" />
              <h3 className="text-heading-md font-semibold text-ink mb-1">{model.title}</h3>
              <p className="text-xs text-muted italic mb-3">{model.meta}</p>
              <p className="text-body text-muted mb-3 flex-1">{model.body}</p>
              <p className="text-sm text-muted">
                <span className="font-medium text-ink">Best for:</span> {model.best}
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

      {/* Section 6 — Scope of Work */}
      <Section variant="light">
        <Eyebrow>SCOPE OF WORK</Eyebrow>
        <Heading variant="h2" className="mb-6">
          The work, when it matters.
        </Heading>
        <p className="text-body text-muted mb-10 max-w-2xl">
          Our TA capability spans the same disciplines that serve our other clients — finance,
          technology, and strategy. For borrowers and grantees, that integration matters. Most
          small businesses don&apos;t have a single neat problem; they have several connected ones.
          We can move across them in a single engagement, with the same senior team holding the
          work.
        </p>
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            {
              title: 'Finance Implementation',
              body: 'Bookkeeping setup and cleanup. QuickBooks or NetSuite implementation. Financial reporting build-out. Cash flow modeling. Cap table cleanup. Audit prep. Loan covenant compliance. SBA or grant reporting infrastructure. Tax-readiness work.',
            },
            {
              title: 'Technology Implementation',
              body: 'Core technology stack setup. Cybersecurity baseline (essential controls, secure access, data protection). Compliance posture (SOC 2, HIPAA, industry-specific). Cloud infrastructure. CRM and operations platforms. AI tooling adoption when it fits the business.',
            },
            {
              title: 'Strategy and Operating Model',
              body: 'Business strategy refinement. Operating model design. Pricing analysis. Market entry decisions. Competitive positioning. Go-to-market design. The strategic work that turns a funded business into a fundable business at the next stage.',
            },
          ].map((col) => (
            <div key={col.title}>
              <div className="w-8 h-px bg-teal mb-4" aria-hidden="true" />
              <h3 className="text-heading-md font-semibold text-ink mb-3">{col.title}</h3>
              <p className="text-body text-muted">{col.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Photo divider before Outcomes Documentation */}
      <div className="relative w-full aspect-[16/7] overflow-hidden">
        <Image
          src="/photos/team-11-funded-east-asian.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
          aria-hidden="true"
        />
      </div>

      {/* Section 7 — Outcomes Documentation */}
      <Section variant="light">
        <div className="max-w-prose mx-auto">
          <Eyebrow>REPORTING THAT FITS</Eyebrow>
          <Heading variant="h2" className="mb-8">
            Built for your reporting, not just your borrowers.
          </Heading>
          <div className="space-y-5 text-body text-muted">
            <p>
              Institutional funders need outcome data. Foundations need impact reports. Banks need
              CRA documentation. State agencies need program-level evidence. CDFIs need to show
              their funders the difference their capital made. PE sponsors need to track value
              creation per engagement.
            </p>
            <p>Every TA engagement we deliver produces structured outcome documentation:</p>
          </div>
          <ul className="mt-4 space-y-3 text-body text-muted list-none">
            {[
              ['Pre-engagement baseline', 'current state captured before work begins'],
              ['Engagement scope and deliverables', 'what was committed, what was delivered'],
              ['Post-engagement state', 'measurable change, where it\'s measurable'],
              ['Borrower or grantee narrative', 'qualitative evidence of impact'],
              ['Program-level rollups', 'aggregated data for your institutional reporting'],
            ].map(([label, desc]) => (
              <li key={label} className="flex gap-2">
                <span className="text-teal font-semibold shrink-0">{label}</span>
                <span className="text-muted">— {desc}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-body text-muted">
            The format adapts to your reporting cadence and metrics framework. We&apos;ve worked
            with CDFI Fund reporting, foundation logic models, CRA documentation standards, SSBCI
            metrics, and PE value creation tracking.
          </p>
        </div>
      </Section>

      {/* Section 8 — FAQ */}
      <Section variant="light">
        <div className="max-w-2xl mx-auto">
          <Eyebrow>FREQUENTLY ASKED</Eyebrow>
          <Heading variant="h2" className="mb-8">
            What institutional funders ask us most.
          </Heading>
          <FAQAccordion items={faqs} />
        </div>
      </Section>

      {/* Section 9 — Closing CTA */}
      <section className="relative bg-navy overflow-hidden py-section">
        <div className="relative z-10 mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <CTABlock
            headline="Let's talk about your portfolio."
            subheadline="Whether you're funding a single complex borrower or running a multi-million-dollar TA program, we'll tell you within one conversation whether we're the right partner — and how we'd structure the work if we are."
            actions={[
              { label: 'Start a Conversation', href: '/contact', variant: 'primary' },
            ]}
          />
          <p className="text-center text-sm text-off/50 mt-4">
            Or read our{' '}
            <Link href="/ai-principles" className="text-teal hover:underline">
              AI Principles
            </Link>{' '}
            to see how we handle data and delivery posture for your borrowers.
          </p>
        </div>
      </section>
    </>
  )
}
