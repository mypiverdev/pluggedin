import Link from 'next/link'
import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Heading } from '@/components/ui/Heading'
import { PrincipleBlock } from '@/components/shared/PrincipleBlock'

const principles = [
  {
    number: 1,
    title: 'Humans decide. AI accelerates.',
    body: 'Senior practitioners hold every meaningful judgment. AI is the productivity layer beneath that judgment, never above it.',
  },
  {
    number: 2,
    title: 'Your data stays yours.',
    body: 'Approved tools, retention rules, and client-data restrictions are defined in writing before work begins. AI tools used in delivery are configured to not train external models on your information.',
  },
  {
    number: 3,
    title: 'Transparency by default.',
    body: "We're explicit about where AI is used in our work and where it isn't. You'll never wonder whether the analysis came from a person or a prompt — because we'll tell you, in writing.",
  },
]

/**
 * AIToolkitSection — AI principles and two delivery modes.
 * Navy background signals this is a brand-statement section.
 */
export function AIToolkitSection() {
  return (
    <Section variant="dark" id="ai-toolkit">
      <div className="mb-12">
        <Eyebrow color="light">OUR POSITION ON AI</Eyebrow>
        <Heading variant="h2" color="light" className="mb-6 max-w-xl">
          AI in our toolkit. Judgment in our chair.
        </Heading>
        <p className="text-body text-off/70 max-w-2xl">
          We&apos;re a firm that uses AI in delivery — and we&apos;re explicit about it. Our
          practitioners use AI tools every day to read documents faster, model scenarios deeper,
          draft cleaner analysis, and free their time for the work that actually requires them. That
          practitioner experience is also what we bring to your AI conversations. When you&apos;re
          trying to figure out where AI fits in your business, what it costs to deploy responsibly,
          and what risks come with it — we&apos;ve worked through those questions ourselves and
          we&apos;ll work through them with you.
        </p>
      </div>

      <div className="grid gap-16 lg:grid-cols-2 items-start mb-12">
        {/* Left: principles */}
        <div className="space-y-8">
          {principles.map((p) => (
            <PrincipleBlock key={p.number} {...p} />
          ))}
        </div>

        {/* Right: two-mode model */}
        <div className="border border-slate-brand/40 rounded-lg p-8">
          <p className="text-sm font-semibold text-off mb-6">
            Two ways to work with us. The choice is yours.
          </p>

          <div className="space-y-6">
            <div>
              <h3 className="text-heading-md font-semibold text-off mb-2">
                AI-Amplified Delivery{' '}
                <span className="text-xs font-normal text-teal ml-1">— Default</span>
              </h3>
              <p className="text-body text-off/70">
                Senior practitioners use AI tools internally for document review, drafting, analysis
                support, and workflow acceleration. Strict data governance. Human accountability on
                every decision. This is how most engagements run.
              </p>
            </div>
            <div className="border-t border-slate-brand/30 pt-6">
              <h3 className="text-heading-md font-semibold text-off mb-2">
                AI-Free Delivery{' '}
                <span className="text-xs font-normal text-muted ml-1">— On request</span>
              </h3>
              <p className="text-body text-off/70">
                Fully human delivery — for engagements where regulatory caution, internal policy,
                or personal preference calls for it. Same senior practitioners. Slower turnaround,
                premium pricing. Same data protection either way.
              </p>
            </div>
          </div>

          <p className="text-sm text-teal mt-6">Either way, the choice is yours.</p>
        </div>
      </div>

      <div>
        <Link
          href="/ai-principles"
          className="inline-flex items-center gap-1 text-sm font-medium text-teal hover:underline"
        >
          Read our full AI Principles <span aria-hidden="true">→</span>
        </Link>
      </div>
    </Section>
  )
}
