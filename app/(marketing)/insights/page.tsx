import type { Metadata } from 'next'
import { Suspense } from 'react'
import Image from 'next/image'
import { HeroMotion } from '@/components/brand/HeroMotion'
import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Heading } from '@/components/ui/Heading'
import { Lede } from '@/components/ui/Lede'
import { CTABlock } from '@/components/shared/CTABlock'
import { InsightsTagFilter } from '@/components/shared/InsightsTagFilter'
import { getAllInsights, getAllTags } from '@/lib/insights'

/**
 * Skeleton shown while InsightsTagFilter (which reads useSearchParams) hydrates.
 * Keeps the section height stable so the page doesn't jump on load.
 */
function ArticleListingSkeleton() {
  return (
    <div aria-hidden="true">
      {/* Chip row skeleton */}
      <div className="flex gap-2 mb-10 overflow-x-auto pb-2 sm:pb-0 sm:flex-wrap">
        {Array.from({ length: 7 }).map((_, i) => (
          <div
            key={i}
            className="flex-shrink-0 h-9 rounded-full bg-navy/10 animate-pulse"
            style={{ width: `${60 + (i % 3) * 20}px` }}
          />
        ))}
      </div>
      {/* Card grid skeleton */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="rounded-lg border border-slate-brand/20 bg-off p-6 space-y-3">
            <div className="h-3 w-24 rounded bg-navy/10 animate-pulse" />
            <div className="h-5 w-full rounded bg-navy/10 animate-pulse" />
            <div className="h-5 w-3/4 rounded bg-navy/10 animate-pulse" />
            <div className="h-3 w-16 rounded bg-navy/10 animate-pulse" />
            <div className="h-4 w-full rounded bg-navy/10 animate-pulse" />
            <div className="h-4 w-5/6 rounded bg-navy/10 animate-pulse" />
          </div>
        ))}
      </div>
    </div>
  )
}

export const metadata: Metadata = {
  title: 'Insights — PluggedIn Advisory',
  description:
    'How we think about finance, technology, strategy, and AI delivery. Published practitioner thinking from PluggedIn Advisory.',
  openGraph: {
    title: 'Insights — PluggedIn Advisory',
    description: 'Practitioner thinking on finance, technology, strategy, and AI.',
    images: [{ url: '/brand/pluggedin-og-card.png', width: 1200, height: 630 }],
    type: 'website',
  },
}

export default function InsightsPage() {
  const articles = getAllInsights()
  const allTags = getAllTags()

  return (
    <>
      {/* Section 1 — Hero */}
      <section className="relative overflow-hidden bg-navy py-24 md:py-32 text-white">
        <div className="relative mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.82fr]">
            <div>
              <Eyebrow color="light">INSIGHTS</Eyebrow>
              <Heading variant="h1" color="light" className="mb-6 max-w-2xl">
                What we&apos;re thinking about.
              </Heading>
              <Lede color="light" className="max-w-2xl">
                We publish practical notes from finance, technology, strategy, and AI delivery
                work: what we are seeing, testing, and changing. Written by the people doing the
                work.
              </Lede>
            </div>
            <HeroMotion variant="insights" />
          </div>
        </div>
      </section>

      {/* Photo divider above article list */}
      <div className="relative w-full aspect-[16/7] overflow-hidden">
        <Image
          src="/photos/team-06-insights-overhead-multiracial.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
          aria-hidden="true"
        />
      </div>

      {/* Section 2 — Article listing with tag filter
          Suspense boundary required by useSearchParams() inside InsightsTagFilter */}
      <Section variant="light">
        <Suspense fallback={<ArticleListingSkeleton />}>
          <InsightsTagFilter articles={articles} allTags={allTags} />
        </Suspense>
      </Section>

      {/* Section 3 — Subscribe placeholder */}
      <Section variant="light">
        <div className="max-w-lg mx-auto text-center">
          <Eyebrow className="justify-center">STAY CONNECTED</Eyebrow>
          <Heading variant="h2" className="mb-4">
            New work, new thinking, new tooling — when it&apos;s worth sharing.
          </Heading>
          <p className="text-body text-muted mb-8">
            We don&apos;t send a weekly newsletter. We don&apos;t repost what everyone else is
            saying. When we have something worth sharing, we send it. That&apos;s it.
          </p>
          {/* Subscribe form — disabled at launch, ready for Phase 2 Resend Audiences wiring */}
          <div className="flex gap-3 max-w-sm mx-auto">
            <input
              type="email"
              placeholder="Your email"
              disabled
              className="flex-1 px-4 py-2 rounded border border-slate-brand/30 text-sm text-muted bg-off/50 cursor-not-allowed"
              aria-label="Email address (subscriptions not yet available)"
            />
            <button
              disabled
              className="px-4 py-2 rounded bg-slate-brand/20 text-muted text-sm cursor-not-allowed"
              aria-label="Sign up (coming soon)"
            >
              Sign Up
            </button>
          </div>
          <p className="text-xs text-muted mt-3">
            Subscriptions coming soon — for now, check back here.
          </p>
        </div>
      </Section>

      {/* Section 4 — Closing CTA */}
      <section className="relative bg-navy overflow-hidden py-section">
        <div className="relative z-10 mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <CTABlock
            headline="Want to talk about something we wrote?"
            subheadline="The thinking on this site comes from real engagements. If something here matches what you're working through, start a conversation."
            actions={[
              { label: 'Start a Conversation', href: '/contact', variant: 'primary' },
              { label: 'Read about who we serve', href: '/who-we-serve', variant: 'tertiary' },
            ]}
          />
        </div>
      </section>
    </>
  )
}
