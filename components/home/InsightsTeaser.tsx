import Link from 'next/link'
import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Heading } from '@/components/ui/Heading'
import { Card } from '@/components/ui/Card'
import { AnimatedGrid } from '@/components/ui/AnimatedGrid'

/**
 * InsightsTeaser — three featured article cards.
 * Hard-coded from the three latest real articles per home page spec §Section 7.
 */
const featuredArticles = [
  {
    slug: 'two-ways-to-work-with-us',
    eyebrow: 'AI Strategy',
    title: 'AI-Amplified or AI-Free: two delivery modes, one standard',
    href: '/insights/two-ways-to-work-with-us',
    readTime: '7 min read',
  },
  {
    slug: 'cdfi-technical-assistance-implementation',
    eyebrow: 'Funded Businesses',
    title:
      'Why most CDFI technical assistance falls short — and what implementation-grade TA actually looks like',
    href: '/insights/cdfi-technical-assistance-implementation',
    readTime: '8 min read',
  },
  {
    slug: 'four-walls-ai-built-businesses-hit',
    eyebrow: 'AI-Empowered Builders',
    title: 'The four walls AI-built businesses hit at scale',
    href: '/insights/four-walls-ai-built-businesses-hit',
    readTime: '9 min read',
  },
]

export function InsightsTeaser() {
  return (
    <Section variant="light" id="insights">
      <div className="flex items-end justify-between mb-12">
        <div>
          <Eyebrow>INSIGHTS</Eyebrow>
          <Heading variant="h2">What we&apos;re thinking about.</Heading>
        </div>
        <Link
          href="/insights"
          className="hidden sm:inline-flex items-center gap-1 text-sm font-medium text-teal hover:underline"
        >
          See all Insights <span aria-hidden="true">→</span>
        </Link>
      </div>

      <AnimatedGrid className="gap-6 sm:grid-cols-3">
        {featuredArticles.map((article) => (
          <Card key={article.slug} variant="outline" interactive>
            <article>
              <p className="text-xs font-semibold uppercase tracking-wider text-teal mb-2">
                {article.eyebrow}
              </p>
              <p className="text-xs text-muted mb-4">{article.readTime}</p>
              <h3 className="text-heading-md font-semibold text-ink mb-5">{article.title}</h3>
              <Link
                href={article.href}
                className="inline-flex items-center gap-1 text-sm font-medium text-teal hover:underline"
                aria-label={`Read: ${article.title}`}
              >
                Read article <span aria-hidden="true">→</span>
              </Link>
            </article>
          </Card>
        ))}
      </AnimatedGrid>

      {/* Mobile-only "See all" CTA — desktop equivalent lives in the section header */}
      <div className="mt-8 sm:hidden flex justify-center">
        <Link
          href="/insights"
          className="inline-flex items-center gap-1 text-sm font-medium text-teal hover:underline"
        >
          See all Insights <span aria-hidden="true">→</span>
        </Link>
      </div>
    </Section>
  )
}
