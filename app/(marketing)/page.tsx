import type { Metadata } from 'next'
import Image from 'next/image'
import { HomeHero } from '@/components/home/HomeHero'
import { SignalRail } from '@/components/home/SignalRail'
import { TrustStrip } from '@/components/shared/TrustStrip'
import { WhatWeDoSection } from '@/components/home/WhatWeDoSection'
import { WhoWeServeSection } from '@/components/home/WhoWeServeSection'
import { HowWeWorkSection } from '@/components/home/HowWeWorkSection'
import { AIToolkitSection } from '@/components/home/AIToolkitSection'
import { InsightsTeaser } from '@/components/home/InsightsTeaser'
import { HomeClosing } from '@/components/home/HomeClosing'
import { SectionDivider } from '@/components/ui/SectionDivider'

export const metadata: Metadata = {
  title: 'PluggedIn Advisory — Advise. Build. Run.',
  description:
    'Office of the CFO, Office of the CIO, Office of Strategy & Transformation. Three engagement shapes — project, fractional leadership, full operational ownership. The right team at every level, modern delivery infrastructure built in.',
  openGraph: {
    title: 'PluggedIn Advisory — Advise. Build. Run.',
    description:
      'Three practices across finance, technology, and strategy in three engagement shapes — project, fractional, full operational ownership.',
    images: [{ url: '/brand/pluggedin-og-card.png', width: 1200, height: 630 }],
    type: 'website',
  },
}

/**
 * Home page — composes all eight home sections.
 */
export default function HomePage() {
  return (
    <>
      {/* JSON-LD Organization structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'PluggedIn Advisory',
            url: 'https://plugedin.ai',
            description:
              'Three practices — finance, technology, strategy — across project, fractional, and full engagements. The right team at every level. Modern delivery infrastructure built in.',
            contactPoint: {
              '@type': 'ContactPoint',
              contactType: 'Business',
              url: 'https://plugedin.ai/contact',
            },
          }),
        }}
      />

      {/* 1. Hero */}
      <HomeHero />

      {/* 1b. Trust strip — renders nothing when no entries are present (intentional). */}
      <TrustStrip />

      {/* 2. Signal rail */}
      <SignalRail />

      {/* 3. What We Do — three Office cards */}
      <WhatWeDoSection />

      <SectionDivider />

      {/* 4. Who We Serve — four audience cards */}
      <WhoWeServeSection />

      {/* Photo break between Who We Serve and How We Work */}
      <div className="relative w-full aspect-[16/7] overflow-hidden">
        <Image
          src="/photos/team-05-home-multiracial-charts.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
          aria-hidden="true"
        />
      </div>

      {/* 5. How We Work */}
      <HowWeWorkSection />

      {/* 6. AI Toolkit */}
      <AIToolkitSection />

      <SectionDivider />

      {/* 7. Insights teaser */}
      <InsightsTeaser />

      {/* 8. Closing CTA */}
      <HomeClosing />
    </>
  )
}
