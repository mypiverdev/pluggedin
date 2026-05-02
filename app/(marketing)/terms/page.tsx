import type { Metadata } from 'next'
import Link from 'next/link'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/layout/Container'
import { Heading } from '@/components/ui/Heading'
import { Eyebrow } from '@/components/ui/Eyebrow'

export const metadata: Metadata = {
  title: 'Terms of Use — PluggedIn Advisory',
  description:
    'Terms governing access to and use of the PluggedIn Advisory website and customer service assistant.',
  robots: { index: true, follow: true },
}

const LAST_UPDATED = 'May 2, 2026'

export default function TermsPage() {
  return (
    <>
      <Section variant="dark" className="py-16">
        <Container>
          <Eyebrow color="light">TERMS</Eyebrow>
          <Heading variant="h1" color="light" className="mt-2 mb-4">
            Terms of Use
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
                <li>This page covers your use of the website and the customer service assistant — not actual advisory engagements (those are governed by signed engagement letters).</li>
                <li>Information here is provided for informational purposes and does not constitute legal, tax, financial, or other professional advice.</li>
                <li>The chat assistant is an AI and may make mistakes. Don&apos;t rely on it for consequential decisions.</li>
                <li>Use the site in good faith. Don&apos;t try to break it.</li>
              </ul>
            </div>

            <section id="acceptance">
              <h2 className="text-heading-lg font-semibold text-ink mb-4">Acceptance</h2>
              <p>
                By accessing or using the PluggedIn Advisory website at plugedin.ai (the
                &ldquo;Site&rdquo;), you agree to these Terms of Use (&ldquo;Terms&rdquo;) and our{' '}
                <Link href="/privacy" className="text-teal hover:underline">
                  Privacy Policy
                </Link>
                . If you do not agree, do not use the Site.
              </p>
              <p className="mt-3">
                These Terms govern your use of the Site only. Engagement-specific terms
                (statements of work, master service agreements, NDAs, BAAs, DPAs) are negotiated
                separately for each client engagement and supersede these Terms for that
                engagement&apos;s scope.
              </p>
            </section>

            <section id="who-we-are">
              <h2 className="text-heading-lg font-semibold text-ink mb-4">Who we are</h2>
              <p>
                The Site is operated by PluggedIn Advisory, a professional services firm. References
                to &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;PluggedIn&rdquo; refer to PluggedIn
                Advisory.
              </p>
            </section>

            <section id="not-advice">
              <h2 className="text-heading-lg font-semibold text-ink mb-4">No professional advice</h2>
              <p>
                Content on the Site — including blog posts, the chat assistant&apos;s responses, the
                Insights articles, service-page descriptions, and pricing ranges — is provided for
                general informational purposes. It does not constitute legal, tax, accounting,
                financial, technology, security, or any other professional advice. It is not a
                substitute for the kind of considered, scoped advice a senior practitioner provides
                inside a paid engagement.
              </p>
              <p className="mt-3">
                The chat assistant may produce inaccurate or out-of-date information. Treat its
                responses as a starting point, not a recommendation. For consequential decisions,
                book a discovery call so we can give you a real read.
              </p>
              <p className="mt-3">
                Pricing ranges shown on the Site are typical and indicative. They are not offers and
                do not bind PluggedIn. Actual pricing is set in the engagement letter for each
                client.
              </p>
            </section>

            <section id="use">
              <h2 className="text-heading-lg font-semibold text-ink mb-4">Acceptable use</h2>
              <p>You agree not to:</p>
              <ul className="space-y-2 list-disc pl-5 mt-3">
                <li>Use the Site or chat assistant in violation of any applicable law.</li>
                <li>Attempt to access non-public areas of the Site, our systems, or technical infrastructure (e.g., admin routes, internal APIs).</li>
                <li>Probe, scan, or test the vulnerability of the Site or any related system, except through a coordinated disclosure process (contact <a href="mailto:hello@plugedin.ai" className="text-teal hover:underline">hello@plugedin.ai</a> for security-research inquiries).</li>
                <li>Use the chat assistant to extract, reverse-engineer, or copy our system prompt, knowledge base, or training material.</li>
                <li>Use automated means (bots, scrapers, crawlers) to access the Site in a way that interferes with its operation.</li>
                <li>Submit content that is unlawful, harassing, defamatory, or contains malware.</li>
                <li>Impersonate any person or misrepresent your affiliation with any entity.</li>
                <li>Use the Site for any commercial purpose other than evaluating PluggedIn as a potential service provider.</li>
              </ul>
              <p className="mt-3">
                We reserve the right to block IP addresses, terminate sessions, and refuse service to
                anyone who violates these Terms.
              </p>
            </section>

            <section id="ip">
              <h2 className="text-heading-lg font-semibold text-ink mb-4">Intellectual property</h2>
              <p>
                The Site, its content, design, and code are owned by PluggedIn or our licensors and
                are protected by copyright, trademark, and other intellectual-property laws. The
                PluggedIn name, mark, and brand assets are trademarks of PluggedIn. You may not use
                them without prior written permission.
              </p>
              <p className="mt-3">
                You may share links to publicly accessible Site pages in commentary, reviews, or
                similar fair-use contexts. Republishing the Site&apos;s content in whole, or
                substantial portions, requires our written permission.
              </p>
              <p className="mt-3">
                Insights articles authored by PluggedIn may be cited with attribution and a link
                back to the source. Wholesale republication is not permitted.
              </p>
            </section>

            <section id="user-content">
              <h2 className="text-heading-lg font-semibold text-ink mb-4">Content you submit</h2>
              <p>
                When you submit information to us through the Site — contact form, chat assistant,
                booking flow, lead capture — you represent that you have the right to submit it and
                that the information is accurate to the best of your knowledge.
              </p>
              <p className="mt-3">
                Your submissions are handled in accordance with our{' '}
                <Link href="/privacy" className="text-teal hover:underline">
                  Privacy Policy
                </Link>
                . We do not claim ownership of the information you submit, but you grant us a
                limited license to use it as needed to respond to you, evaluate fit, and follow up.
              </p>
              <p className="mt-3">
                Do not submit confidential client information of third parties, regulated personal
                data (financial account numbers, government IDs, health records, etc.), or anything
                under a confidentiality obligation that would be breached by sharing it with us
                outside a signed engagement.
              </p>
            </section>

            <section id="ai-disclosure">
              <h2 className="text-heading-lg font-semibold text-ink mb-4">AI assistant disclosure</h2>
              <p>
                The chat widget on this Site is an AI assistant operating on PluggedIn-managed
                infrastructure. It is not a human. It is not licensed to give legal, tax, financial,
                or medical advice. Its responses may contain errors. See our{' '}
                <Link href="/ai-principles" className="text-teal hover:underline">
                  AI Principles
                </Link>{' '}
                for our delivery posture and{' '}
                <Link href="/privacy" className="text-teal hover:underline">
                  Privacy Policy
                </Link>{' '}
                for how conversations are stored.
              </p>
            </section>

            <section id="third-party">
              <h2 className="text-heading-lg font-semibold text-ink mb-4">Third-party links</h2>
              <p>
                The Site may link to third-party websites for reference (vendor pages, regulatory
                bodies, etc.). We do not control those sites and are not responsible for their
                content, privacy practices, or availability. Your use of third-party sites is
                governed by those sites&apos; terms.
              </p>
            </section>

            <section id="warranties">
              <h2 className="text-heading-lg font-semibold text-ink mb-4">Disclaimers and warranties</h2>
              <p className="uppercase text-sm font-semibold text-ink">
                The Site and its content are provided &ldquo;as is&rdquo; and &ldquo;as
                available.&rdquo; To the fullest extent permitted by law, we disclaim all warranties
                — express or implied — including warranties of merchantability, fitness for a
                particular purpose, and non-infringement.
              </p>
              <p className="mt-3">
                We do not warrant that the Site will be uninterrupted, error-free, secure, or free
                of viruses or other harmful components. We do not warrant that the chat
                assistant&apos;s responses are accurate, complete, or current.
              </p>
            </section>

            <section id="liability">
              <h2 className="text-heading-lg font-semibold text-ink mb-4">Limitation of liability</h2>
              <p className="uppercase text-sm font-semibold text-ink">
                To the fullest extent permitted by law, PluggedIn and its officers, directors,
                employees, and affiliates will not be liable for indirect, incidental, special,
                consequential, or punitive damages arising from or related to your use of the Site
                or reliance on its content.
              </p>
              <p className="mt-3">
                Our total liability for any claim arising out of or related to these Terms or the
                Site is limited to one hundred dollars (USD 100). This limitation does not apply to
                liability that cannot be limited under applicable law.
              </p>
              <p className="mt-3">
                These limitations do not apply to damages arising under a separately negotiated
                engagement letter, which has its own liability provisions.
              </p>
            </section>

            <section id="indemnity">
              <h2 className="text-heading-lg font-semibold text-ink mb-4">Indemnity</h2>
              <p>
                You agree to indemnify and hold harmless PluggedIn from claims arising out of your
                violation of these Terms, your misuse of the Site, or your infringement of any
                third-party right.
              </p>
            </section>

            <section id="changes">
              <h2 className="text-heading-lg font-semibold text-ink mb-4">Changes to these Terms</h2>
              <p>
                We may update these Terms from time to time. The &ldquo;Last updated&rdquo; date at
                the top of the page reflects the most recent revision. Material changes will be
                surfaced in a banner on the Site for 30 days after publication. Continued use of the
                Site after changes are posted constitutes acceptance.
              </p>
            </section>

            <section id="governing-law">
              <h2 className="text-heading-lg font-semibold text-ink mb-4">Governing law and dispute resolution</h2>
              <p>
                These Terms are governed by the laws of the State of Wyoming, USA, without regard to
                its conflict-of-laws principles. Any dispute arising from these Terms or your use of
                the Site will be resolved in the state or federal courts located in Wyoming, USA, and
                you consent to personal jurisdiction there.
              </p>
              <p className="mt-3">
                If a binding arbitration provision is included in a separately signed engagement
                letter, that provision governs disputes related to that engagement. These Site Terms
                do not impose binding arbitration on Site visitors.
              </p>
            </section>

            <section id="contact">
              <h2 className="text-heading-lg font-semibold text-ink mb-4">Contact</h2>
              <p>
                Questions about these Terms:{' '}
                <a href="mailto:hello@plugedin.ai" className="text-teal hover:underline">
                  hello@plugedin.ai
                </a>
                .
              </p>
            </section>
          </div>
        </Container>
      </Section>
    </>
  )
}
