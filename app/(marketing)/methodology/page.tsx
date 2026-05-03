import type { Metadata } from 'next'
import Link from 'next/link'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/layout/Container'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Heading } from '@/components/ui/Heading'
import { Lede } from '@/components/ui/Lede'
import { Button } from '@/components/ui/Button'

export const metadata: Metadata = {
  title: 'The PluggedIn Method — Methodology',
  description:
    'How PluggedIn Advisory delivers senior practitioner work at the speed your business actually moves. Senior judgment at the center, intelligent infrastructure as the engine.',
  openGraph: {
    title: 'The PluggedIn Method',
    description:
      'How PluggedIn Advisory delivers senior practitioner work at the speed your business actually moves.',
    images: [{ url: '/brand/pluggedin-og-card.png', width: 1200, height: 630 }],
    type: 'website',
  },
}

/**
 * The PluggedIn Method — methodology page introducing the firm's delivery layer.
 *
 * Naming: "The PluggedIn Method" is the trademark candidate (per v9.x positioning
 * decision). It encapsulates the senior-judgment + intelligent-infrastructure
 * delivery model without leading with AI as a brand attribute. AI surfaces here
 * as a methodology disclosure, not a marketing claim.
 *
 * Structural pattern follows Uniqus (proprietary methodology layer named) +
 * Tiger Analytics (value-chain framing for engagements). Hero stays
 * outcomes-first; AI is mentioned mid-page as one of three components, never
 * as the headline.
 */
export default function MethodologyPage() {
  return (
    <>
      {/* Section 1 — Hero */}
      <Section variant="dark" className="py-20 md:py-28">
        <Container>
          <Eyebrow color="light">METHODOLOGY</Eyebrow>
          <Heading variant="h1" color="light" className="mt-2 mb-6 max-w-3xl">
            The PluggedIn Method.
          </Heading>
          <Lede color="light" className="max-w-2xl">
            How we deliver senior practitioner work at the speed your business actually moves.
            Senior judgment at the center. Intelligent infrastructure as the engine. Direct access
            to the people who scope the engagement, every step of the way.
          </Lede>
        </Container>
      </Section>

      {/* Section 2 — Three components */}
      <Section variant="light" className="py-20">
        <Container>
          <div className="max-w-prose mx-auto">
            <Eyebrow>THREE COMPONENTS</Eyebrow>
            <Heading variant="h2" className="mb-8">
              What you actually get when you engage us.
            </Heading>
            <div className="space-y-10 text-body text-muted">
              <div>
                <h3 className="text-heading-md font-semibold text-ink mb-3">
                  1. Senior practitioners doing the work
                </h3>
                <p>
                  The people you meet in the first conversation are the people who deliver. No
                  partner-up-front-then-junior-team model. No offshore staffing. No handoffs to
                  resources you haven&apos;t met. Engagement letters name the senior people involved,
                  and we don&apos;t substitute them without explicit client agreement.
                </p>
                <p className="mt-3">
                  This is the part of the method that doesn&apos;t change. The other two are the
                  multipliers.
                </p>
              </div>

              <div>
                <h3 className="text-heading-md font-semibold text-ink mb-3">
                  2. Intelligent infrastructure as delivery substrate
                </h3>
                <p>
                  Document review, scenario modeling, first-draft analysis, code analysis, research
                  synthesis — these are the time-consuming, judgment-light tasks that used to
                  consume a senior practitioner&apos;s week. We run them through approved enterprise
                  AI tooling configured for retention-disabled, non-training data handling. The
                  senior practitioner reviews every output before it leaves our shop. The work
                  shows up in days where it used to take weeks.
                </p>
                <p className="mt-3">
                  We don&apos;t market this as &ldquo;AI consulting.&rdquo; It&apos;s
                  infrastructure. The product we sell is senior judgment; the infrastructure is how
                  we deliver it faster than firms that haven&apos;t rebuilt their delivery model.
                </p>
                <p className="mt-3">
                  For clients who require it, we deliver in AI-Free mode: the same senior
                  practitioners, with named AI tooling disabled in their working environment for
                  the duration of the engagement. Documented in the engagement letter. See{' '}
                  <Link href="/ai-principles" className="text-teal hover:underline">
                    AI Principles
                  </Link>{' '}
                  for the full posture, mode comparison, and data governance details.
                </p>
              </div>

              <div>
                <h3 className="text-heading-md font-semibold text-ink mb-3">
                  3. Transparent scoping and pricing
                </h3>
                <p>
                  Scope and price are set per engagement after the discovery call. We don&apos;t
                  publish ranges. We don&apos;t bill on hours. Most engagements are scoped on
                  outcome and price-fixed; multi-quarter partnerships use monthly retainers with
                  defined scope; full engagements use service-level commitments. The pricing logic
                  is transparent in every proposal.
                </p>
                <p className="mt-3">
                  You see the scope in writing before you sign anything. Mid-engagement scope
                  changes are explicit and re-priced — not absorbed silently.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Section 3 — Engagement journey (Tiger value-chain framing) */}
      <Section variant="light" className="py-20">
        <Container>
          <div className="max-w-prose mx-auto mb-12">
            <Eyebrow>ENGAGEMENT JOURNEY</Eyebrow>
            <Heading variant="h2" className="mb-6">
              Four shapes. One progression.
            </Heading>
            <p className="text-body text-muted">
              Most clients enter at one of four engagement shapes and progress through them as the
              business matures. The same senior practitioner team carries the relationship across
              shapes — the scope changes, not the people.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
            {[
              {
                stage: 'Diagnose',
                shape: 'Foundation Audit',
                body: 'A scoped two-week assessment that names the actual problem with evidence. Architecture, financial, security, or strategic — sometimes all four.',
              },
              {
                stage: 'Remediate',
                shape: 'Scale Sprint',
                body: 'A focused six-week push on the highest-priority finding from the diagnostic. Two weeks of audit, four weeks of senior-led remediation.',
              },
              {
                stage: 'Prepare',
                shape: 'Investor-Ready 60',
                body: 'A sixty-day diligence-readiness package built around a specific raise or transaction timeline. Cap table, financials, IP, data room, Q&A prep.',
              },
              {
                stage: 'Sustain',
                shape: 'Fractional Leadership',
                body: 'Ongoing senior fractional engagement — fractional CFO, CIO, CISO, or strategic partner — embedded into your leadership cadence at the depth your business actually needs.',
              },
            ].map((stage, idx) => (
              <div
                key={stage.shape}
                className="border border-slate-brand/20 rounded-lg p-6 flex flex-col"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className="text-xs font-semibold text-teal uppercase tracking-widest"
                    aria-hidden="true"
                  >
                    Stage {idx + 1}
                  </span>
                  <div className="w-8 h-px bg-teal/40" aria-hidden="true" />
                </div>
                <h3 className="text-heading-md font-semibold text-ink mb-2">{stage.stage}</h3>
                <p className="text-sm font-medium text-teal mb-3">{stage.shape}</p>
                <p className="text-sm text-muted">{stage.body}</p>
              </div>
            ))}
          </div>

          <p className="text-sm text-muted text-center mt-12 max-w-2xl mx-auto">
            Most engagements don&apos;t move through all four. Some clients enter at Sustain
            directly; some stop at Diagnose with a clean hand-off back to the internal team. The
            progression exists because the work tends to compound — not because we push toward
            expansion.
          </p>
        </Container>
      </Section>

      {/* Section 4 — Why this is faster */}
      <Section variant="light" className="py-20">
        <Container>
          <div className="max-w-prose mx-auto">
            <Eyebrow>WHY THIS IS FASTER</Eyebrow>
            <Heading variant="h2" className="mb-8">
              Senior practitioners run the engagement. Infrastructure runs the rest.
            </Heading>
            <div className="space-y-5 text-body text-muted">
              <p>
                Traditional consulting firms run on senior partners selling, junior consultants
                doing the analysis, mid-level managers stitching it together, and a long
                review-and-edit cycle that adds days at every handoff. The client pays partner
                rates for senior judgment; the work product is shaped by people three levels below
                them.
              </p>
              <p>
                The PluggedIn Method removes the layered team. The senior practitioner who scopes
                the engagement does the analysis directly, with intelligent infrastructure
                accelerating the time-consuming inputs. There is no junior team to manage. There is
                no handoff cycle to budget for. The senior practitioner&apos;s judgment lands in
                every deliverable because no one else is shaping it.
              </p>
              <p>
                The result, in practice: engagements that traditional firms scope at twelve weeks
                we deliver in six. Engagements that traditional firms scope at twenty-four weeks we
                deliver in twelve. The work is more concentrated, not more rushed — fewer
                meetings, more decisions, faster cadence. Clients who&apos;ve worked with both
                report this is the most consistent difference they notice.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* Section 5 — Engagement Archetypes */}
      <Section variant="light" className="py-20">
        <Container>
          <div className="max-w-prose mx-auto mb-12">
            <Eyebrow>ENGAGEMENT ARCHETYPES</Eyebrow>
            <Heading variant="h2" className="mb-6">
              How the method shows up in the work.
            </Heading>
            <p className="text-body text-muted">
              These are the engagement shapes the firm is built to deliver. Each archetype below
              represents a category of situation we are equipped to handle — the practice mix, the
              method, and the outcome shape. All are anonymized; we will publish specific case
              studies as engagements close and clients approve. The operator will populate this
              section with named examples over time.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 max-w-6xl mx-auto">
            {[
              {
                label: 'Mid-market industrial transformation',
                trigger:
                  'ERP migration that internal IT cannot staff alone. CEO needs finance, technology, and change management addressed as a single coordinated effort, not three separate workstreams.',
                practices: 'Office of the CFO · Office of the CIO · Strategy & Transformation',
                shape: 'Full Engagement',
                approach:
                  'Embedded practitioner team across finance, technology, and operations through the cutover. The PluggedIn Method (Diagnose → Remediate → Prepare → Sustain) applied in parallel across all three workstreams, with senior accountability and delivery depth at every layer.',
                outcome:
                  'Cutover delivered. Finance close shortened. Technology stack stable and documented. Internal team capable of running steady-state without the advisory layer.',
              },
              {
                label: 'AI-built scale-up: Foundation Audit + Scale Sprint',
                trigger:
                  "Founder validated a product built with AI tooling. First enterprise prospect sent a 200-question security questionnaire. Capital round on the horizon. The founder doesn't know where the gaps are — or which gap to close first.",
                practices: 'Office of the CIO (primary) · Office of the CFO (touch)',
                shape: 'Project Engagement (productized)',
                approach:
                  "Foundation Audit covering architecture, security posture, and financial systems baseline — followed by a targeted Scale Sprint on the highest-priority wall. Practitioner pairing with the founder's existing AI tooling, not replacement of it.",
                outcome:
                  'Enterprise-readiness package in hand. Security posture documented and prioritized. Capital-conversation-ready financials and cap table. Founder knows exactly which remaining gaps are blocking what.',
              },
              {
                label: 'CDFI program build-out',
                trigger:
                  'New CDFI Fund award triggered reporting and technical assistance delivery requirements that exceed internal capacity. The organization needs to stand up infrastructure and deliver to portfolio borrowers at the same time.',
                practices:
                  'Strategy & Transformation · Office of the CFO · Funded Businesses audience track',
                shape: 'Full Engagement (multi-quarter)',
                approach:
                  'Stand up reporting infrastructure. Design and deliver technical assistance to portfolio borrowers. Build internal capacity so the organization can run the program at steady-state after the engagement closes. Compliance-fluent practitioners with a specialist network for industry-specific TA depth.',
                outcome:
                  'Award-cycle compliance achieved. Portfolio borrower outcomes documented for funder reporting. Internal TA capacity meaningfully grown.',
              },
              {
                label: 'Pre-IPO finance and technology hardening',
                trigger:
                  'Late-stage company preparing for public-market readiness. Finance close has gaps. Security posture has gaps. Audit-readiness work has not been done. Multiple workstreams need to land in parallel within a tight timeline.',
                practices: 'Office of the CFO · Office of the CIO · Strategy & Transformation',
                shape: 'Fractional Leadership (multi-quarter)',
                approach:
                  "Embedded fractional leadership across finance and technology functions simultaneously. Documented controls and audit-ready close. Security posture aligned to public-market expectations. Senior practitioners supported by a specialist network for regulatory depth specific to the company's industry.",
                outcome:
                  'Audit-ready finance close. Control framework documented and signed off. Public-market readiness confirmed by external advisors.',
              },
            ].map((archetype) => (
              <div
                key={archetype.label}
                className="border border-slate-brand/20 rounded-lg p-6 flex flex-col gap-4"
              >
                <div>
                  <div className="w-8 h-px bg-teal mb-4" aria-hidden="true" />
                  <h3 className="text-heading-md font-semibold text-ink mb-1">
                    {archetype.label}
                  </h3>
                  <span className="inline-block text-xs font-semibold text-teal uppercase tracking-widest mt-1">
                    {archetype.shape}
                  </span>
                </div>
                <div>
                  <p className="text-xs font-semibold text-ink uppercase tracking-wide mb-1">
                    Trigger
                  </p>
                  <p className="text-sm text-muted">{archetype.trigger}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-ink uppercase tracking-wide mb-1">
                    Practice mix
                  </p>
                  <p className="text-sm text-muted">{archetype.practices}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-ink uppercase tracking-wide mb-1">
                    Approach
                  </p>
                  <p className="text-sm text-muted">{archetype.approach}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-ink uppercase tracking-wide mb-1">
                    Outcome shape
                  </p>
                  <p className="text-sm text-muted">{archetype.outcome}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="text-sm text-muted text-center mt-10 max-w-2xl mx-auto">
            These archetypes are illustrative of the engagement shapes we are built to deliver.
            Specific case studies will be published here as engagements close. All client
            engagements are anonymized unless the client explicitly approves attribution.
          </p>
        </Container>
      </Section>

      {/* Section 6 — Closing CTA */}
      <Section variant="dark" className="py-20">
        <Container>
          <div className="max-w-prose mx-auto text-center">
            <Heading variant="h2" color="light" className="mb-6">
              The conversation is the work.
            </Heading>
            <p className="text-lede text-off/75 mb-10 max-w-2xl mx-auto">
              Every engagement starts with a discovery call. We listen, ask sharp questions, and
              tell you within the call which engagement shape fits and what it would look like.
              Scope and price come out of that conversation, in writing, before you sign anything.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button href="/contact" variant="primary" size="lg">
                Start a Conversation
              </Button>
              <Link
                href="/ai-principles"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded border border-off/30 text-off text-sm font-medium hover:bg-off/10 transition-colors"
              >
                See AI Principles
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </>
  )
}
