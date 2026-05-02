import type { Metadata } from 'next'
import Link from 'next/link'
import { HeroMotion } from '@/components/brand/HeroMotion'
import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Heading } from '@/components/ui/Heading'
import { Lede } from '@/components/ui/Lede'
import { PrincipleBlock } from '@/components/shared/PrincipleBlock'
import { CTABlock } from '@/components/shared/CTABlock'

export const metadata: Metadata = {
  title: 'AI Principles — PluggedIn Advisory',
  description:
    "How we use AI in delivery, what AI never does in our work, and how your data stays yours. Two delivery modes — the choice is yours.",
  openGraph: {
    title: 'AI Principles — PluggedIn Advisory',
    description: 'AI in our toolkit. Judgment in our chair. Two delivery modes — the choice is yours.',
    images: [{ url: '/brand/pluggedin-og-card.png', width: 1200, height: 630 }],
    type: 'website',
  },
}

const coreThree = [
  {
    number: 1,
    title: 'Humans decide. AI accelerates.',
    body: "Senior practitioners hold every meaningful judgment in our work. AI is the productivity layer beneath that judgment, never above it. We use AI to read more documents, model more scenarios, draft cleaner analysis, and free our practitioners for the work that actually requires them. The decisions, the recommendations, and the accountability stay with the person.",
  },
  {
    number: 2,
    title: 'Your data stays yours.',
    body: "We use enterprise AI tools configured for zero data retention. Your information is never used to train external models, never shared across our other engagements, and never retained beyond your project. We sign NDAs by default and BAAs, DPAs, or industry-specific data-handling addenda when your work calls for them.",
  },
  {
    number: 3,
    title: 'Transparency by default.',
    body: "We're explicit about where AI is used in our work and where it isn't. Every engagement letter names the delivery mode and the tooling involved. You'll never wonder whether the analysis came from a person or a prompt — because we'll tell you, in writing, at the start.",
  },
]

const aiDoes = [
  {
    title: 'Document review and synthesis',
    body: 'Reading through contracts, financial statements, audit work papers, regulatory filings, board materials, technical documentation, and case files faster than a human can — and surfacing the relevant signal for practitioner review.',
  },
  {
    title: 'Scenario modeling',
    body: 'Running more financial scenarios, sensitivity analyses, valuation models, and forecast variants than would be feasible by hand — so the practitioner has a wider range of options to evaluate.',
  },
  {
    title: 'First-draft analysis',
    body: 'Producing initial drafts of memos, summaries, comparison tables, and structured analyses that the practitioner then refines, corrects, and signs off on.',
  },
  {
    title: 'Code analysis',
    body: 'For our technology engagements — reading codebases, identifying technical debt, scanning for security patterns, evaluating architectural choices, and benchmarking against best practices.',
  },
  {
    title: 'Research synthesis',
    body: 'Aggregating and synthesizing market research, regulatory updates, competitive intelligence, and industry data so the practitioner spends time on interpretation, not collection.',
  },
  {
    title: 'Workflow automation',
    body: 'For our managed delivery work — automating repetitive operational tasks within carefully scoped boundaries, with human oversight on all consequential decisions.',
  },
]

const aiDoesNot = [
  {
    title: 'Final decisions',
    body: "No deliverable leaves our firm without senior practitioner review and sign-off. AI output is input to the practitioner's judgment, never a replacement for it.",
  },
  {
    title: 'Audit conclusions and regulatory submissions',
    body: 'When we support audit work or prepare materials for regulatory filings, the analysis and conclusions are human-generated and human-defended.',
  },
  {
    title: 'High-stakes recommendations',
    body: "Strategic advice, transaction recommendations, M&A judgments, and investment-grade analyses are produced by senior practitioners. AI may inform the underlying research; it never carries the recommendation.",
  },
  {
    title: 'Sensitive data classification',
    body: 'Decisions about how to handle, classify, or protect sensitive client information are human-made. AI tooling is configured to honor those decisions, never to set them.',
  },
  {
    title: 'Client communication',
    body: 'Direct client communication — strategic conversations, sensitive feedback, judgment calls in real time — is human. AI may help us prepare; it does not replace us.',
  },
  {
    title: "Anything we wouldn't sign our name to",
    body: "This is the underlying principle. If a practitioner wouldn't put their name on it personally, AI doesn't produce it. Period.",
  },
]

const dataGovernance = [
  {
    title: 'Zero data retention by default',
    body: 'Our enterprise AI tools are configured so that client information processed during an engagement is not retained by the AI provider after the session. Where the tool offers retention by default, we disable it. Where the tool doesn\'t offer disable, we don\'t use it for client work.',
  },
  {
    title: 'No training on client data',
    body: 'None of our enterprise AI tools use client conversations, documents, or analyses to train external models. This is contractual with our AI vendors, not just configuration-level.',
  },
  {
    title: 'Data residency on request',
    body: 'Data residency is supported on a per-tool basis (Azure OpenAI, Microsoft 365, Claude Enterprise where available). Residency is scoped at engagement start; constraints may affect tool selection and pricing.',
  },
  {
    title: 'NDAs, BAAs, DPAs as standard',
    body: 'We sign whatever data-handling agreements your work requires. NDAs are standard at first contact. BAAs and DPAs are signed before any sensitive data exchange.',
  },
  {
    title: 'Audit trail on request',
    body: 'For any engagement, we can produce a record of which AI tools were used, how they were configured, and what data passed through them. Useful for client compliance files and regulatory documentation.',
  },
]

export default function AIPrinciplesPage() {
  return (
    <>
      {/* Section 1 — Hero */}
      <section className="relative overflow-hidden bg-navy py-24 md:py-32 text-white">
        <div className="relative mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.82fr]">
            <div>
              <Heading variant="h1" color="light" className="mb-6 max-w-2xl">
                AI in our toolkit. Judgment in our chair.
              </Heading>
              <Lede color="light" className="max-w-xl">
                We&apos;re a firm that uses AI in delivery. That choice is deliberate, governed, and
                transparent. This page tells you exactly how.
              </Lede>
            </div>
            <HeroMotion variant="ai" />
          </div>
        </div>
      </section>

      {/* Section 2 — Our Position */}
      <Section variant="light">
        <div className="max-w-prose mx-auto">
          <Eyebrow>WHERE WE STAND</Eyebrow>
          <Heading variant="h2" className="mb-8">
            Our position on AI in professional services.
          </Heading>
          <div className="space-y-5 text-body text-muted">
            <p>
              AI is the most consequential shift in professional services since the spreadsheet.
              It&apos;s also the most misunderstood. Most firms are doing one of two things —
              bragging about being &ldquo;AI-first&rdquo; without saying what that means, or staying
              quiet about AI altogether and hoping no one asks.
            </p>
            <p>Neither serves clients well.</p>
            <p>
              We chose a third path. We use AI deliberately in our own delivery, we govern it
              strictly, and we&apos;re explicit about where it shows up and where it doesn&apos;t.
              That practitioner experience is also what we bring to the AI conversations our clients
              are now having about their own businesses. We&apos;ve felt the friction of deploying AI
              in regulated work, the trade-offs between different tools, and the discipline required
              to keep humans in charge of consequential decisions. When we advise on your AI
              strategy, that experience is what we bring to the table — not theory, but practice.
            </p>
            <p>
              This page documents how we work. It will be updated when our tooling or practices
              change, and the change history will be visible here.
            </p>
          </div>
        </div>
      </Section>

      {/* Section 3 — Three Principles */}
      <Section variant="dark">
        <div className="max-w-2xl mx-auto">
          <Eyebrow color="light">THREE PRINCIPLES</Eyebrow>
          <Heading variant="h2" color="light" className="mb-10">
            Three principles guide our work.
          </Heading>
          <div className="space-y-8">
            {coreThree.map((p) => (
              <PrincipleBlock key={p.number} {...p} />
            ))}
          </div>
        </div>
      </Section>

      {/* Section 4 — Two Delivery Modes */}
      <Section variant="light">
        <div className="max-w-3xl mx-auto">
          <Eyebrow>DELIVERY MODES</Eyebrow>
          <Heading variant="h2" className="mb-6">
            Two ways to work with us. The choice is yours.
          </Heading>
          <p className="text-body text-muted mb-10">
            Every engagement is delivered in one of two modes. The client picks the mode at the
            start. The choice is documented in the engagement letter. Modes can be switched
            mid-engagement when the work calls for it.
          </p>

          <div className="grid gap-6 sm:grid-cols-2">
            {/* Mode 1 */}
            <div className="rounded-xl border border-slate-brand/20 p-8 bg-off">
              <p className="text-xs font-semibold uppercase tracking-wider text-teal mb-2">
                Mode 1 — Default
              </p>
              <h3 className="text-heading-md font-semibold text-ink mb-4">
                AI-Amplified Delivery
              </h3>
              <p className="text-sm text-muted mb-4">
                <strong className="text-ink">Who it&apos;s for:</strong> Most engagements. Clients
                who want maximum velocity without losing senior judgment or data control.
              </p>
              <ul className="space-y-2 text-sm text-muted mb-4">
                <li className="flex gap-2">
                  <span className="text-teal flex-shrink-0 mt-0.5">·</span>
                  Senior practitioners use enterprise AI tools internally throughout the engagement
                </li>
                <li className="flex gap-2">
                  <span className="text-teal flex-shrink-0 mt-0.5">·</span>
                  AI handles document review, scenario modeling, first-draft analysis, code
                  analysis, research synthesis
                </li>
                <li className="flex gap-2">
                  <span className="text-teal flex-shrink-0 mt-0.5">·</span>
                  Senior practitioners review every output before it leaves our shop
                </li>
                <li className="flex gap-2">
                  <span className="text-teal flex-shrink-0 mt-0.5">·</span>
                  Faster turnaround compared to fully human delivery — speed-up varies by engagement type
                </li>
              </ul>
              <p className="text-sm text-muted">
                <strong className="text-ink">Pricing:</strong> Standard productized engagement
                pricing.
              </p>
            </div>

            {/* Mode 2 */}
            <div className="rounded-xl border border-slate-brand/20 p-8 bg-off">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted mb-2">
                Mode 2 — On Request
              </p>
              <h3 className="text-heading-md font-semibold text-ink mb-4">AI-Free Delivery</h3>
              <p className="text-sm text-muted mb-4">
                <strong className="text-ink">Who it&apos;s for:</strong> Clients with regulatory
                caution, internal AI policies, sensitive data classifications, or personal preference
                for human-only delivery.
              </p>
              <ul className="space-y-2 text-sm text-muted mb-4">
                <li className="flex gap-2">
                  <span className="text-teal flex-shrink-0 mt-0.5">·</span>
                  Same senior practitioners as Mode 1
                </li>
                <li className="flex gap-2">
                  <span className="text-teal flex-shrink-0 mt-0.5">·</span>
                  AI tooling disabled in the practitioner&apos;s working environment for the
                  duration
                </li>
                <li className="flex gap-2">
                  <span className="text-teal flex-shrink-0 mt-0.5">·</span>
                  Named AI tooling disabled for the engagement
                </li>
                <li className="flex gap-2">
                  <span className="text-teal flex-shrink-0 mt-0.5">·</span>
                  Documentation of the systems used to produce the work, on request
                </li>
              </ul>
              <p className="text-sm text-muted">
                <strong className="text-ink">Pricing:</strong> Premium pricing reflects the
                operational cost of delivering without AI tooling. Specifics confirmed at
                engagement scoping.
              </p>
            </div>
          </div>

          <p className="text-body text-muted mt-8">
            Either direction, at any point, with notice. Clients sometimes start in Mode 2 and move
            to Mode 1 once they see how the firm handles AI governance. Others start in Mode 1 and
            switch to Mode 2 for a specific phase — typically regulatory submissions, audit support,
            or sensitive transactions.
          </p>
        </div>
      </Section>

      {/* Section 5 — What AI Does */}
      <Section variant="light">
        <Eyebrow>WHERE AI SHOWS UP</Eyebrow>
        <Heading variant="h2" className="mb-6 max-w-lg">
          What AI does in our work.
        </Heading>
        <p className="text-body text-muted mb-10 max-w-2xl">
          AI accelerates the parts of professional services work where speed, scale, and
          pattern-recognition matter more than judgment. Specifically:
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {aiDoes.map((item) => (
            <div key={item.title}>
              <div className="w-8 h-px bg-teal mb-3" aria-hidden="true" />
              <h3 className="text-heading-md font-semibold text-ink mb-2">{item.title}</h3>
              <p className="text-body text-muted">{item.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Section 6 — What AI Doesn't Do */}
      <Section variant="light">
        <Eyebrow>WHERE AI NEVER SHOWS UP</Eyebrow>
        <Heading variant="h2" className="mb-6 max-w-lg">
          What AI doesn&apos;t do in our work.
        </Heading>
        <p className="text-body text-muted mb-10 max-w-2xl">
          The line between AI-assisted and human-only is drawn deliberately and held firmly.
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {aiDoesNot.map((item) => (
            <div key={item.title}>
              <div className="w-8 h-px bg-slate-brand/40 mb-3" aria-hidden="true" />
              <h3 className="text-heading-md font-semibold text-ink mb-2">{item.title}</h3>
              <p className="text-body text-muted">{item.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Section 7 — Tooling */}
      <Section variant="light">
        <div className="max-w-prose mx-auto">
          <Eyebrow>WHAT WE USE</Eyebrow>
          <Heading variant="h2" className="mb-6">
            What we use, and how it&apos;s configured.
          </Heading>
          <p className="text-body text-muted mb-6">
            We use enterprise-grade AI tooling exclusively. Consumer tools — public-facing chatbots,
            free-tier AI services, unmanaged plug-ins — have no place in our delivery work.
          </p>
          <h3 className="text-heading-md font-semibold text-ink mb-4">Our standard tooling stack:</h3>
          <ul className="space-y-3 text-body text-muted mb-8">
            <li className="flex gap-3">
              <span className="text-teal flex-shrink-0 mt-1">·</span>
              <span>
                <strong className="text-ink">Microsoft Copilot for Microsoft 365</strong> —
                configured for commercial data protection with no training on client data
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-teal flex-shrink-0 mt-1">·</span>
              <span>
                <strong className="text-ink">Claude Enterprise</strong> (Anthropic) — configured
                under our approved enterprise data controls; no client data used for model training
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-teal flex-shrink-0 mt-1">·</span>
              <span>
                <strong className="text-ink">Azure OpenAI Service</strong> — for
                engagement-specific AI workflows, deployed with client-approved access, tenancy,
                and network controls
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-teal flex-shrink-0 mt-1">·</span>
              <span>
                <strong className="text-ink">Specialized AI tools</strong> for code analysis,
                document review, and finance work — each evaluated against our data-handling
                standards before adoption
              </span>
            </li>
          </ul>
          <h3 className="text-heading-md font-semibold text-ink mb-4">
            What we don&apos;t use in client delivery:
          </h3>
          <ul className="space-y-2 text-body text-muted mb-6">
            {[
              'Free or consumer-tier AI tools',
              'AI tools that train on user inputs',
              'AI tools that share data across organizations or customers',
              'AI tools without enterprise-grade data residency and retention controls',
            ].map((item) => (
              <li key={item} className="flex gap-3">
                <span className="text-muted flex-shrink-0 mt-1">—</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="text-body text-muted">
            Tooling decisions are reviewed continuously. As the AI landscape evolves, our tooling
            will too. When it changes, this page updates.
          </p>
        </div>
      </Section>

      {/* Section 8 — Data Governance */}
      <Section variant="light">
        <Eyebrow>DATA GOVERNANCE</Eyebrow>
        <Heading variant="h2" className="mb-6 max-w-lg">
          How your information is handled.
        </Heading>
        <p className="text-body text-muted mb-10 max-w-2xl">
          Three commitments cover the data side of our AI use.
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {dataGovernance.map((item) => (
            <div key={item.title}>
              <div className="w-8 h-px bg-teal mb-3" aria-hidden="true" />
              <h3 className="text-heading-md font-semibold text-ink mb-2">{item.title}</h3>
              <p className="text-body text-muted">{item.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Section 9 — Your Rights */}
      <Section variant="light">
        <div className="max-w-prose mx-auto">
          <Eyebrow>YOUR RIGHTS</Eyebrow>
          <Heading variant="h2" className="mb-6">
            What you can ask of us.
          </Heading>
          <p className="text-body text-muted mb-6">
            Across every engagement, you have the following rights:
          </p>
          <ul className="space-y-3 text-body text-muted mb-8">
            {[
              {
                label: 'Mode selection',
                desc: 'choose AI-Amplified or AI-Free at any point',
              },
              {
                label: 'Tooling exclusion',
                desc: 'request that specific AI tools not be used on your engagement',
              },
              {
                label: 'Data residency',
                desc: 'specify geographic constraints on where your data is processed',
              },
              {
                label: 'Audit trail',
                desc: 'request documentation of AI use on your engagement at any time',
              },
              {
                label: 'Opt-out of AI advisory',
                desc: 'engage us purely for traditional services without any AI strategy component',
              },
              {
                label: 'Mid-engagement changes',
                desc: 'adjust the AI posture as the engagement evolves',
              },
            ].map((item) => (
              <li key={item.label} className="flex gap-3">
                <span className="text-teal flex-shrink-0 mt-1">·</span>
                <span>
                  <strong className="text-ink">{item.label}</strong> — {item.desc}
                </span>
              </li>
            ))}
          </ul>
          <p className="text-body text-muted">
            If your team has internal AI policies, regulatory constraints, or specific compliance
            requirements, we&apos;ll work with your legal, security, or compliance teams to align
            our delivery posture. If full alignment isn&apos;t achievable, we&apos;ll flag the
            conflict at scoping so you can decide whether to proceed.
          </p>
        </div>
      </Section>

      {/* Section 10 — When This Page Changes */}
      <Section variant="light">
        <div className="max-w-prose mx-auto">
          <Eyebrow>KEEPING THIS CURRENT</Eyebrow>
          <Heading variant="h2" className="mb-6">
            When this page changes.
          </Heading>
          <div className="space-y-5 text-body text-muted mb-10">
            <p>
              The AI landscape moves quickly. New tools emerge, regulations evolve, and best
              practices shift. This page will be updated when our tooling, governance, or delivery
              posture changes — and the change history will be visible here.
            </p>
            <p>
              When meaningful changes happen, active clients will be notified directly. New
              engagements will operate under whatever version of this page is current at the time of
              contracting.
            </p>
          </div>
          {/* Status block */}
          <div className="rounded border border-slate-brand/20 p-6 bg-off">
            <dl className="space-y-3 text-sm">
              <div className="flex gap-4">
                <dt className="font-semibold text-ink w-32 flex-shrink-0">Last updated</dt>
                <dd className="text-muted">Launch version</dd>
              </div>
              <div className="flex gap-4">
                <dt className="font-semibold text-ink w-32 flex-shrink-0">Change history</dt>
                <dd className="text-muted italic">
                  Maintained from launch. Substantive changes will be recorded with date and
                  summary.
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </Section>

      {/* Section 11 — Closing CTA */}
      <section className="relative bg-navy overflow-hidden py-section">
        <div className="relative z-10 mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <CTABlock
            headline="Want to talk through how this fits your engagement?"
            subheadline="Every client conversation includes a discussion of which delivery mode fits the work, what tooling is involved, and what data governance applies. The AI posture isn't a separate sales conversation — it's part of how we scope every engagement."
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
