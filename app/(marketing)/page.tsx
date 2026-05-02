import type { Metadata } from 'next'
import { HomeHero } from '@/components/home/HomeHero'
import { DifferentiationStrip } from '@/components/home/DifferentiationStrip'
import { WhatWeDoSection } from '@/components/home/WhatWeDoSection'
import { WhoWeServeSection } from '@/components/home/WhoWeServeSection'
import { HowWeWorkSection } from '@/components/home/HowWeWorkSection'
import { AIToolkitSection } from '@/components/home/AIToolkitSection'
import { InsightsTeaser } from '@/components/home/InsightsTeaser'
import { HomeClosing } from '@/components/home/HomeClosing'
import { SectionDivider } from '@/components/ui/SectionDivider'

export const metadata: Metadata = {
  title: 'PluggedIn Advisory — Human-led. AI-amplified.',
  description:
    'Embedded advisory across finance, technology, and strategy. Senior practitioners doing the work. AI in our toolkit, judgment in our chair.',
  openGraph: {
    title: 'PluggedIn Advisory — Human-led. AI-amplified.',
    description: 'Embedded advisory across finance, technology, and strategy.',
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
              'Human-led. AI-amplified. Embedded advisory across finance, technology, and strategy.',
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

      {/* 2. Differentiation strip */}
      <DifferentiationStrip />

      {/* 3. What We Do — three Office cards */}
      <WhatWeDoSection />

      <SectionDivider />

      {/* 4. Who We Serve — four audience cards */}
      <WhoWeServeSection />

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
