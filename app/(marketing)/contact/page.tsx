import type { Metadata } from 'next'
import { HeroMotion } from '@/components/brand/HeroMotion'
import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Heading } from '@/components/ui/Heading'
import { Lede } from '@/components/ui/Lede'
import { ContactForm } from '@/components/shared/ContactForm'

export const metadata: Metadata = {
  title: 'Contact — PluggedIn Advisory',
  description:
    "Start a conversation with PluggedIn Advisory. We'll tell you within one call whether we're the right fit.",
  openGraph: {
    title: 'Contact — PluggedIn Advisory',
    description: 'Start a conversation. One call, clear answer.',
    images: [{ url: '/brand/pluggedin-og-card.png', width: 1200, height: 630 }],
    type: 'website',
  },
}

export default function ContactPage() {
  return (
    <>
      {/* Section 1 — Hero */}
      <section className="relative overflow-hidden bg-navy py-24 md:py-32 text-white">
        <div className="relative mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.82fr]">
            <div>
              <Heading variant="h1" color="light" className="mb-6 max-w-2xl">
                Let&apos;s start with a conversation.
              </Heading>
              <Lede color="light" className="max-w-xl">
                Tell us where you are and what&apos;s stuck. We&apos;ll respond within one business
                day. We&apos;ll tell you within one call whether we&apos;re the right fit — and if
                we&apos;re not, we&apos;ll often know who is.
              </Lede>
            </div>
            <HeroMotion variant="contact" />
          </div>
        </div>
      </section>

      {/* Section 2 — Contact Form + Sidebar */}
      <Section variant="light">
        <div className="grid gap-12 lg:grid-cols-[1fr_360px]">
          {/* Form column */}
          <div>
            <ContactForm />
          </div>

          {/* Sidebar */}
          <aside>
            <div className="sticky top-8">
              <Eyebrow>WHAT HAPPENS NEXT</Eyebrow>
              <Heading variant="h3" className="mb-6 mt-2">
                What happens next
              </Heading>
              <div className="space-y-6">
                {[
                  {
                    step: '1',
                    title: 'We respond within one business day.',
                    body: 'Usually faster. A senior practitioner reads every inquiry — not a sales rep, not a chatbot.',
                  },
                  {
                    step: '2',
                    title: 'We schedule a 30-minute discovery call.',
                    body: 'No pitch deck, no qualification gauntlet. Just a real conversation about what you\'re working on.',
                  },
                  {
                    step: '3',
                    title: 'We tell you whether we\'re a fit.',
                    body: 'On the call, in writing afterward. If we\'re not the right partner, we\'ll often know who is and we\'ll point you their way.',
                  },
                ].map((item) => (
                  <div key={item.step} className="flex gap-4">
                    <div className="w-6 h-6 rounded-full bg-teal flex items-center justify-center shrink-0 text-navy text-xs font-bold mt-0.5">
                      {item.step}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-ink mb-1">{item.title}</p>
                      <p className="text-sm text-muted">{item.body}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-8 border-t border-slate-brand/20">
                <p className="text-sm text-muted mb-2">
                  If you&apos;d rather skip the form, email us directly:
                </p>
                <a
                  href="mailto:hello@plugedin.ai"
                  className="text-sm font-semibold text-ink hover:text-teal transition-colors"
                >
                  hello@plugedin.ai
                </a>
                <p className="text-sm text-muted mt-3 mb-1">For media or partnership inquiries:</p>
                <a
                  href="mailto:partners@plugedin.ai"
                  className="text-sm font-semibold text-ink hover:text-teal transition-colors"
                >
                  partners@plugedin.ai
                </a>
              </div>
            </div>
          </aside>
        </div>
      </Section>

      {/* Section 3 — What We're Not Looking For */}
      <Section variant="light">
        <div className="max-w-prose mx-auto">
          <Eyebrow>TRANSPARENCY</Eyebrow>
          <Heading variant="h2" className="mb-6">
            A few things we don&apos;t do.
          </Heading>
          <p className="text-body text-muted mb-8">
            We&apos;re explicit about fit. To save us both time, here&apos;s what&apos;s not a fit:
          </p>
          <div className="space-y-6">
            {[
              {
                title: 'Equity-only engagements',
                body: 'We work on cash. Equity arrangements distort incentives and complicate the relationship.',
              },
              {
                title: 'Fee-for-introduction work',
                body: 'We don\'t take fees for connecting clients to other firms or vendors. Our recommendations are independent.',
              },
              {
                title: 'Pure staff augmentation without senior judgment',
                body: 'We\'re not a body shop. If the work is "just give us a developer for six months with no senior oversight," we\'re not the right partner.',
              },
              {
                title: 'Engagements that require us to misrepresent capability',
                body: 'We disclose delivery posture during scoping, including AI use, named practitioners, and any approved specialist support. Contract terms govern confidentiality, data handling, and client approval requirements. We can\'t take engagements that require us to claim otherwise.',
              },
              {
                title: 'Work outside our practice areas',
                body: 'We do finance, technology, and strategy. We don\'t do brand design, advertising, legal counsel, tax preparation, or executive search. We\'ll happily refer you to firms that do.',
              },
            ].map((block) => (
              <div key={block.title}>
                <div className="w-6 h-px bg-teal mb-3" aria-hidden="true" />
                <h3 className="text-heading-md font-semibold text-ink mb-2">{block.title}</h3>
                <p className="text-body text-muted">{block.body}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Section 4 — Where We Work */}
      <Section variant="light">
        <div className="max-w-prose mx-auto">
          <Eyebrow>WHERE WE WORK</Eyebrow>
          <Heading variant="h2" className="mb-6">
            A distributed firm with global reach.
          </Heading>
          <p className="text-body text-muted">
            PluggedIn Advisory is a distributed firm. Our practitioners work from multiple
            geographies, mobilized to client engagements wherever the work calls for them. Our
            administrative office is in Wyoming. For client engagements, we work on-site, hybrid,
            or fully remote depending on what the work demands. Most engagements are hybrid —
            periodic on-site working sessions paired with continuous remote delivery.
          </p>
        </div>
      </Section>
    </>
  )
}
