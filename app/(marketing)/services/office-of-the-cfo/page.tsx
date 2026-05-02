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
  title: 'Office of the CFO — PluggedIn Advisory',
  description:
    'The full agenda of the modern finance function — leadership, controllership, FP&A, treasury, and transactions. Embedded senior practitioners across every level the work demands.',
  openGraph: {
    title: 'Office of the CFO — PluggedIn Advisory',
    description: 'The full agenda of the modern finance function.',
    images: [{ url: '/brand/pluggedin-og-card.png', width: 1200, height: 630 }],
    type: 'website',
  },
}

export default function OfficeCFOPage() {
  return (
    <>
      {/* Section 1 — Hero */}
      <section className="relative overflow-hidden bg-navy py-24 md:py-32 text-white">
        <div className="relative mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.82fr]">
            <div>
              <Eyebrow color="light">OFFICE OF THE CFO</Eyebrow>
              <Heading variant="h1" color="light" className="mb-6 max-w-2xl">
                The full agenda of the modern finance function.
              </Heading>
              <Lede color="light" className="max-w-2xl">
                We lead through transitions, run the close clean, plan the future with rigor, move
                the cash where it&apos;s needed, and navigate the deals that change the trajectory
                of the business. Whether you need interim leadership through a pivotal moment or an
                embedded partner for the long arc, we work at every level the work demands.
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
            <HeroMotion variant="finance" />
          </div>
        </div>
      </section>

      {/* Section 2 — Why Office of the CFO */}
      <Section variant="light">
        <div className="max-w-prose mx-auto">
          <Eyebrow>WHY THIS FRAMING</Eyebrow>
          <Heading variant="h2" className="mb-8">
            Why we organize by Office, not by role.
          </Heading>
          <div className="space-y-5 text-body text-muted">
            <p>
              The modern finance function isn&apos;t one job. It&apos;s a portfolio of related
              disciplines — strategic leadership, controllership, FP&amp;A, treasury, transaction
              support — each requiring different depth and different people. Most fractional firms
              staff one slice of that portfolio at a time. A fractional CFO without a controller. A
              controller without FP&amp;A. An FP&amp;A consultant without treasury fluency.
            </p>
            <p>
              We organize around the full Office because that&apos;s how the work actually shows up.
              A growth-stage business needs CFO-level strategy, controller-level rigor, FP&amp;A-level
              forecasting, and treasury-level cash discipline — often in the same engagement. A
              transaction needs all five disciplines mobilized simultaneously. A transformation can
              start in any one and demand the others as it progresses.
            </p>
            <p>
              The Office of the CFO at PluggedIn is built so a single engagement can move fluidly
              across all five disciplines. Same firm, same standard, scaled to what the work needs.
            </p>
          </div>
        </div>
      </Section>

      {/* Section 3 — The Five Sub-Areas */}
      <Section variant="light">
        <Eyebrow>WHAT WE DELIVER</Eyebrow>
        <Heading variant="h2" className="mb-12">
          Five sub-areas. One Office.
        </Heading>

        <div className="space-y-16">
          {/* Lead the Function */}
          <div id="lead-the-function" className="scroll-mt-20">
            <div className="w-10 h-px bg-teal mb-4" aria-hidden="true" />
            <h3 className="text-heading-md font-semibold text-ink mb-4">Lead the Function</h3>
            <p className="text-body text-muted mb-4 max-w-2xl">
              Strategic financial leadership. The senior seat at the leadership table — owning the
              financial narrative of the business, sizing the capital strategy, weighing in on the
              big decisions, holding the team accountable, and partnering with the CEO on what comes
              next.
            </p>
            <p className="text-sm text-muted italic">
              $5K–$10K/month for $5M–$50M businesses; $15K–$25K/month for $50M–$500M; enterprise
              scale priced custom.
            </p>
          </div>

          {/* Run the Close */}
          <div id="run-the-close" className="scroll-mt-20">
            <div className="w-10 h-px bg-teal mb-4" aria-hidden="true" />
            <h3 className="text-heading-md font-semibold text-ink mb-4">Run the Close</h3>
            <p className="text-body text-muted mb-4 max-w-2xl">
              Controllership and the operational rhythm of finance. Month-end close, financial
              reporting, accounting policy, audit support, technical accounting, and the daily
              operational mechanics that produce reliable financial information.
            </p>
            <p className="text-sm text-muted italic">
              Close optimization $25K–$50K for &lt;500-account GL; $50K–$75K for &gt;1,000
              accounts. Fractional controller $4K–$8K/month for businesses &lt;$10M revenue;
              $8K–$12K for $10M–$100M. Audit support custom-priced.
            </p>
          </div>

          {/* Plan the Future */}
          <div id="plan-the-future" className="scroll-mt-20">
            <div className="w-10 h-px bg-teal mb-4" aria-hidden="true" />
            <h3 className="text-heading-md font-semibold text-ink mb-4">Plan the Future</h3>
            <p className="text-body text-muted mb-4 max-w-2xl">
              FP&amp;A — the forward-looking finance discipline that turns the business strategy into
              financial plans, the financial plans into operating budgets, the budgets into KPIs, and
              the KPIs into management decisions.
            </p>
            <p className="text-sm text-muted italic">
              $50K–$100K for foundation build-out (13-week cash forecast, 3-statement model,
              monthly KPI dashboard); $100K–$150K for full annual planning cycle + board package
              design. Annual planning $15K–$25K for businesses &lt;$50M revenue; $25K–$40K for
              $50M–$300M. Embedded FP&amp;A $6K–$12K/month for growing businesses;
              $12K–$18K/month for mid-market.
            </p>
          </div>

          {/* Move the Cash */}
          <div id="move-the-cash" className="scroll-mt-20">
            <div className="w-10 h-px bg-teal mb-4" aria-hidden="true" />
            <h3 className="text-heading-md font-semibold text-ink mb-4">Move the Cash</h3>
            <p className="text-body text-muted mb-4 max-w-2xl">
              Treasury, working capital, liquidity operations, and the discipline of making sure the
              business has cash where and when it needs it. Cash is the most operational of all
              finance functions and the most under-managed at scale below enterprise.
            </p>
            <p className="text-sm text-muted italic">
              Cash forecasting $20K–$35K for 13-week rolling forecast with one redesign;
              $35K–$50K with ERP/accounting-system integration. Working capital $40K–$70K
              assessment; $70K–$120K implementation. Treasury setup $30K–$50K for new banking +
              cash management policy; $50K–$80K including hedging or debt facility structuring.
              Embedded treasury $4K–$7K/month for liquidity + working capital;
              $7K–$10K/month for full operations.
            </p>
          </div>

          {/* Navigate the Deal */}
          <div id="navigate-the-deal" className="scroll-mt-20">
            <div className="w-10 h-px bg-teal mb-4" aria-hidden="true" />
            <h3 className="text-heading-md font-semibold text-ink mb-4">Navigate the Deal</h3>
            <p className="text-body text-muted mb-4 max-w-2xl">
              Transaction support — the finance work that gets done before, during, and after a
              sale, an acquisition, a recap, a financing, a divestiture, or a strategic partnership.
              The work that decides whether the deal hits its targets.
            </p>
            <p className="text-sm text-muted italic">
              Pre-transaction $40K–$80K for financial cleanup + diligence readiness; $80K–$150K
              for full data room build + minority financing. Active deal support $25K–$75K for
              negotiation + diligence response; $75K–$150K for full transaction execution.
              Post-merger integration $50K–$150K for finance function integration; $150K–$300K for
              full business integration.
            </p>
          </div>
        </div>
      </Section>

      {/* Section 4 — Working Alongside Your Team */}
      <Section variant="light">
        <div className="max-w-prose mx-auto">
          <Eyebrow>WORKING ALONGSIDE OTHERS</Eyebrow>
          <Heading variant="h2" className="mb-8">
            We work alongside your team, not in place of it.
          </Heading>
          <div className="space-y-5 text-body text-muted">
            <p>
              Almost every Office of the CFO engagement runs alongside an existing finance team —
              even if that team is just a CEO, a bookkeeper, and an outside accountant. We add
              senior depth where it&apos;s missing; we don&apos;t displace people who are doing good
              work.
            </p>
            <p>
              Most engagements include some combination of: working with an existing CFO who needs
              senior partnership on a specific initiative, mentoring a controller who&apos;s grown
              into the role and needs senior reinforcement, partnering with an outside accountant who
              handles taxes but isn&apos;t running strategic finance, and supporting an internal team
              that&apos;s competent but understaffed.
            </p>
            <p>
              We&apos;re explicit at the start of every engagement about who does what. The
              engagement letter names the scope of our work, the scope of your team&apos;s work, and
              the handoffs between the two.
            </p>
          </div>
        </div>
      </Section>

      {/* Photo divider before Engagement Models */}
      <div className="relative w-full aspect-[16/7] overflow-hidden">
        <Image
          src="/photos/team-03-cfo-uk-black-tech-laptops.jpg"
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
          Three engagement shapes for finance work.
        </Heading>
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            {
              title: 'Project Engagement',
              body: "Defined scope, defined timeline, defined outcome. Productized where the work is repeatable (close optimization, FP&A build-out, transaction readiness). Custom where it isn't.",
            },
            {
              title: 'Fractional Partnership',
              body: 'Senior practitioner embedded into your finance leadership cadence on an ongoing basis. Scales with the business. Same practitioner over time.',
            },
            {
              title: 'Managed Delivery',
              body: 'Operational ownership of a finance function or initiative — outsourced controllership, full FP&A function, or interim CFO role with managed team — with a service-level commitment and a clear handback plan.',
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
            headline="Tell us where the finance function is, and where it needs to be."
            subheadline="The Office of the CFO is broad. Every engagement starts with a discovery call to understand which sub-areas need attention, which engagement model fits, and what's already working. We'll tell you within one conversation whether we're the right partner."
            actions={[
              { label: 'Start a Conversation', href: '/contact', variant: 'primary' },
            ]}
          />
          <p className="text-center text-sm text-off/50 mt-4">
            Or explore{' '}
            <Link href="/services/office-of-the-cio" className="text-teal hover:underline">
              Office of the CIO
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
