import type { Metadata } from 'next'
import Link from 'next/link'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/layout/Container'
import { Heading } from '@/components/ui/Heading'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { DataRequestForm } from '@/components/shared/DataRequestForm'

export const metadata: Metadata = {
  title: 'Privacy Policy — PluggedIn Advisory',
  description:
    'How PluggedIn Advisory collects, uses, and protects information from website visitors and clients.',
  robots: { index: true, follow: true },
}

const LAST_UPDATED = 'May 2, 2026'

export default function PrivacyPage() {
  return (
    <>
      <Section variant="dark" className="py-16">
        <Container>
          <Eyebrow color="light">PRIVACY</Eyebrow>
          <Heading variant="h1" color="light" className="mt-2 mb-4">
            Privacy Policy
          </Heading>
          <p className="text-off/70 text-sm">Last updated: {LAST_UPDATED}</p>
        </Container>
      </Section>

      <Section variant="light" className="py-16">
        <Container>
          <div className="max-w-prose mx-auto space-y-10 text-body text-muted">
            {/* Plain-language summary */}
            <div className="border border-slate-brand/15 rounded-lg p-6 bg-off">
              <h2 className="text-heading-md font-semibold text-ink mb-3">In short</h2>
              <ul className="space-y-2 list-disc pl-5">
                <li>We collect only what you give us — contact-form submissions, chat conversations, and discovery-call requests.</li>
                <li>We do not sell your information. We do not share it with third-party advertisers. We do not run analytics scripts that track you.</li>
                <li>The chat assistant runs on PluggedIn-managed infrastructure, not on third-party AI providers&apos; consumer endpoints.</li>
                <li>You can ask us to delete or export your data at any time. See <Link href="#your-rights" className="text-teal hover:underline">Your rights</Link> below.</li>
              </ul>
            </div>

            <section id="who-we-are">
              <h2 className="text-heading-lg font-semibold text-ink mb-4">Who we are</h2>
              <p>
                PluggedIn Advisory is a professional services firm headquartered in the United States,
                serving clients globally. References to &ldquo;PluggedIn,&rdquo; &ldquo;we,&rdquo; or
                &ldquo;us&rdquo; in this policy refer to PluggedIn Advisory.
              </p>
              <p className="mt-4">
                If you have questions about this policy or our data practices, contact us at{' '}
                <a href="mailto:hello@plugedin.ai" className="text-teal hover:underline">
                  hello@plugedin.ai
                </a>
                .
              </p>
            </section>

            <section id="information-we-collect">
              <h2 className="text-heading-lg font-semibold text-ink mb-4">Information we collect</h2>
              <p>
                We collect information in three ways. We do not buy or rent personal information from
                third-party data brokers.
              </p>

              <h3 className="text-heading-md font-semibold text-ink mt-6 mb-2">
                1. Information you give us directly
              </h3>
              <p>This is the bulk of what we hold:</p>
              <ul className="space-y-1 list-disc pl-5 mt-2">
                <li>
                  <strong className="text-ink">Contact form submissions</strong>: name, email,
                  company, role, the audience you identify with, your message, and the urgency you
                  indicate.
                </li>
                <li>
                  <strong className="text-ink">Chat conversations</strong>: the messages you send
                  to our assistant and the assistant&apos;s replies, plus any name, email, company,
                  or context you share during the chat.
                </li>
                <li>
                  <strong className="text-ink">Discovery-call requests</strong>: name, email,
                  company, role, audience, situation summary, and proposed times.
                </li>
                <li>
                  <strong className="text-ink">Lead captures</strong>: name, email, and a brief
                  situation summary if you ask us to follow up later.
                </li>
              </ul>

              <h3 className="text-heading-md font-semibold text-ink mt-6 mb-2">
                2. Information collected automatically
              </h3>
              <ul className="space-y-1 list-disc pl-5 mt-2">
                <li>
                  <strong className="text-ink">IP address</strong>: hashed (SHA-256) before storage
                  for rate-limiting purposes only. We do not retain raw IP addresses.
                </li>
                <li>
                  <strong className="text-ink">User-agent string</strong>: the technical
                  identifier sent by your browser (e.g., browser version, operating system).
                  Stored with each chat conversation for diagnostic purposes.
                </li>
                <li>
                  <strong className="text-ink">Referring URL</strong> (optional): the page on our
                  site you came from when starting a chat.
                </li>
              </ul>
              <p className="mt-3">
                We do not use Google Analytics, Meta Pixel, LinkedIn Insight Tag, or any other
                third-party analytics or advertising trackers.
              </p>

              <h3 className="text-heading-md font-semibold text-ink mt-6 mb-2">
                3. Cookies and similar technologies
              </h3>
              <p>We use a minimal set of strictly necessary technologies:</p>
              <ul className="space-y-1 list-disc pl-5 mt-2">
                <li>
                  <strong className="text-ink">Session storage</strong> (browser-side, not a cookie):
                  the chat assistant uses <code className="text-xs bg-slate-brand/10 px-1.5 py-0.5 rounded">sessionStorage</code> to persist your conversation across page reloads in the same browser tab. Cleared when you close the tab.
                </li>
                <li>
                  <strong className="text-ink">Admin authentication cookie</strong>: a single
                  HTTP-only, same-site, secure cookie used only on the
                  <code className="text-xs bg-slate-brand/10 px-1.5 py-0.5 rounded ml-1">/admin</code>{' '}
                  surface for authorized PluggedIn personnel. Not present on visitor-facing pages.
                </li>
              </ul>
              <p className="mt-3">
                We do not use advertising cookies, tracking cookies, or third-party analytics
                cookies. No consent banner is required because we do not set non-essential cookies.
              </p>
            </section>

            <section id="how-we-use">
              <h2 className="text-heading-lg font-semibold text-ink mb-4">How we use your information</h2>
              <ul className="space-y-2 list-disc pl-5">
                <li>To respond to your inquiry, schedule discovery calls, and follow up on leads.</li>
                <li>To deliver advisory services if you become a client (per the engagement letter, not this notice).</li>
                <li>To prevent abuse — IP rate limiting on the contact form and chat endpoint.</li>
                <li>To improve the chat assistant — reviewing conversations to refine its responses, with PII anonymized when used for training-set examples.</li>
                <li>To meet legal obligations when we have them.</li>
              </ul>
              <p className="mt-4">
                <strong className="text-ink">Lawful basis (GDPR):</strong> we process your information
                under <em>legitimate interest</em> (responding to website inquiries you initiated),
                <em> contract</em> (when you become a client), and <em>legal obligation</em> (when
                applicable).
              </p>
            </section>

            <section id="ai-and-data">
              <h2 className="text-heading-lg font-semibold text-ink mb-4">AI and your data</h2>
              <p>
                We use AI tools in our delivery work and in the website chat assistant. Our AI posture
                is documented in detail on our{' '}
                <Link href="/ai-principles" className="text-teal hover:underline">
                  AI Principles
                </Link>{' '}
                page. The short version that applies to website visitors:
              </p>
              <ul className="space-y-2 list-disc pl-5 mt-3">
                <li>
                  The website chat assistant runs on PluggedIn-managed infrastructure. Your
                  conversation is processed under our approved enterprise data controls.
                </li>
                <li>
                  Retention is disabled where the underlying tool allows it. Client data is not used
                  for model training where contractually covered.
                </li>
                <li>
                  Inference runs through approved enterprise AI infrastructure with retention and
                  model-training disabled at the contract level — not through consumer AI endpoints.
                  Engagement-specific provider configurations are documented in writing during
                  scoping.
                </li>
                <li>
                  We retain conversation transcripts to follow up on bookings and leads, refine the
                  assistant, and for legitimate-interest review. See{' '}
                  <Link href="#retention" className="text-teal hover:underline">
                    retention
                  </Link>{' '}
                  below.
                </li>
              </ul>
            </section>

            <section id="sharing">
              <h2 className="text-heading-lg font-semibold text-ink mb-4">Who we share with</h2>
              <p>We share information only with the following categories of recipients:</p>
              <ul className="space-y-2 list-disc pl-5 mt-3">
                <li>
                  <strong className="text-ink">Service providers</strong>: a transactional email
                  provider (Resend) for sending you confirmations and routing leads to our intake.
                  Resend is bound by a data-processing agreement.
                </li>
                <li>
                  <strong className="text-ink">Legal recipients</strong>: when required by law,
                  subpoena, or other valid legal process, and only the minimum necessary to comply.
                </li>
                <li>
                  <strong className="text-ink">Successors</strong>: in the event of a merger,
                  acquisition, or sale of substantially all assets, your information may transfer
                  to the successor under the same protections in this policy.
                </li>
              </ul>
              <p className="mt-4">
                <strong className="text-ink">We do not sell your personal information.</strong> We do
                not share it with advertising platforms, data brokers, or third parties for their own
                marketing purposes.
              </p>
            </section>

            <section id="retention">
              <h2 className="text-heading-lg font-semibold text-ink mb-4">How long we keep your information</h2>
              <ul className="space-y-2 list-disc pl-5">
                <li>
                  <strong className="text-ink">Active conversations and active leads</strong>: kept
                  while the relationship is active and for a reasonable follow-up window.
                </li>
                <li>
                  <strong className="text-ink">Abandoned conversations</strong> (no activity for 30
                  days): auto-archived after 90 days.
                </li>
                <li>
                  <strong className="text-ink">Confirmed client engagements</strong>: subject to the
                  retention terms in the engagement letter, typically 7 years for tax and audit
                  records.
                </li>
                <li>
                  <strong className="text-ink">Hashed IP addresses</strong>: rolled out of the
                  rate-limit cache within 24 hours.
                </li>
              </ul>
              <p className="mt-4">
                You can request earlier deletion at any time. See{' '}
                <Link href="#your-rights" className="text-teal hover:underline">
                  Your rights
                </Link>
                .
              </p>
            </section>

            <section id="security">
              <h2 className="text-heading-lg font-semibold text-ink mb-4">How we protect your information</h2>
              <ul className="space-y-2 list-disc pl-5">
                <li>The site is served over HTTPS with HSTS preload and strict transport security.</li>
                <li>Database files containing visitor information have restrictive filesystem permissions and live on full-disk-encrypted hosts.</li>
                <li>Admin access is gated behind authentication with HTTP-only, same-site, secure cookies.</li>
                <li>API endpoints have per-IP rate limits and honeypot fields to deter abuse.</li>
                <li>We follow a documented incident-response procedure if information is exposed inadvertently.</li>
              </ul>
              <p className="mt-4">
                No system is perfectly secure. If you believe your information has been compromised,
                contact us at{' '}
                <a href="mailto:hello@plugedin.ai" className="text-teal hover:underline">
                  hello@plugedin.ai
                </a>
                .
              </p>
            </section>

            <section id="your-rights">
              <h2 className="text-heading-lg font-semibold text-ink mb-4">Your rights</h2>
              <p>
                Under GDPR (EU/UK), CCPA/CPRA (California), and similar state laws, you have rights
                over your personal information. We honor these rights for all users regardless of
                where you reside:
              </p>
              <ul className="space-y-2 list-disc pl-5 mt-3">
                <li>
                  <strong className="text-ink">Access</strong> — ask what we hold about you and receive a copy.
                </li>
                <li>
                  <strong className="text-ink">Correction</strong> — ask us to correct inaccurate
                  information.
                </li>
                <li>
                  <strong className="text-ink">Deletion</strong> — ask us to delete your information
                  (subject to retention obligations for active engagements and tax records).
                </li>
                <li>
                  <strong className="text-ink">Portability</strong> — receive your information in a
                  structured, commonly used format.
                </li>
                <li>
                  <strong className="text-ink">Objection</strong> — object to our processing of your
                  information.
                </li>
                <li>
                  <strong className="text-ink">Opt out of sale or sharing</strong> — not applicable
                  because we do not sell or share for advertising.
                </li>
                <li>
                  <strong className="text-ink">Non-discrimination</strong> — we will not deny
                  service, charge different prices, or provide a different quality of service for
                  exercising these rights.
                </li>
              </ul>
              <p className="mt-4">
                To exercise any of these rights, use the form below or email{' '}
                <a href="mailto:hello@plugedin.ai" className="text-teal hover:underline">
                  hello@plugedin.ai
                </a>{' '}
                with the subject line &ldquo;Data Request&rdquo; and the action you want. We respond
                within 30 days. We may need to verify your identity before acting on the request.
              </p>

              <div className="mt-8 border-t border-slate-brand/15 pt-8">
                <h3 className="text-heading-md font-semibold text-ink mb-4">Submit a data request</h3>
                <DataRequestForm />
              </div>
              <p className="mt-4">
                If you are in the EU/UK, you also have the right to lodge a complaint with your
                local data protection authority.
              </p>
            </section>

            <section id="international">
              <h2 className="text-heading-lg font-semibold text-ink mb-4">International transfers</h2>
              <p>
                If you are located outside the United States, your information will be processed in
                the United States. We rely on standard contractual clauses (or successor mechanisms)
                where required for transfers from the EU/UK. For clients with data-residency
                requirements, we can scope engagements to operate within specific geographies — see{' '}
                <Link href="/ai-principles" className="text-teal hover:underline">
                  AI Principles
                </Link>{' '}
                or contact us during scoping.
              </p>
            </section>

            <section id="children">
              <h2 className="text-heading-lg font-semibold text-ink mb-4">Children</h2>
              <p>
                Our services are not directed to children under 13, and we do not knowingly collect
                information from them. If you believe we have inadvertently received information from
                a child, contact us and we will delete it.
              </p>
            </section>

            <section id="changes">
              <h2 className="text-heading-lg font-semibold text-ink mb-4">Changes to this policy</h2>
              <p>
                We update this policy when our practices change. The &ldquo;Last updated&rdquo; date
                at the top of the page reflects the most recent revision. Material changes will be
                surfaced in a banner on the site for 30 days after publication. Active clients are
                notified directly of changes that affect their engagement.
              </p>
            </section>

            <section id="contact">
              <h2 className="text-heading-lg font-semibold text-ink mb-4">Contact us</h2>
              <p>
                Privacy questions, complaints, or data requests:{' '}
                <a href="mailto:hello@plugedin.ai" className="text-teal hover:underline">
                  hello@plugedin.ai
                </a>
                .
              </p>
              <p className="mt-2">
                Mailing address:
                <br />
                PluggedIn Advisory
                <br />
                30 N Gould St, Suite #58023
                <br />
                Sheridan, WY 82801
                <br />
                United States
              </p>
            </section>
          </div>
        </Container>
      </Section>
    </>
  )
}
