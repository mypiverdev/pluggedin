import Link from 'next/link'
import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Heading } from '@/components/ui/Heading'
import { Card } from '@/components/ui/Card'

/**
 * InsightsTeaser — three featured article cards.
 * Hard-coded from the three latest real articles per home page spec §Section 7.
 */
const featuredArticles = [
  {
    slug: 'two-ways-to-work-with-an-ai-amplified-firm',
    eyebrow: 'AI Strategy',
    title: 'Two ways to work with an AI-amplified firm — and why the choice matters',
    href: '/insights/two-ways-to-work-with-an-ai-amplified-firm',
  },
  {
    slug: 'cdfi-technical-assistance-implementation',
    eyebrow: 'Funded Businesses',
    title:
      'Why most CDFI technical assistance falls short — and what implementation-grade TA actually looks like',
    href: '/insights/cdfi-technical-assistance-implementation',
  },
  {
    slug: 'four-walls-ai-built-businesses-hit',
    eyebrow: 'AI-Empowered Builders',
    title: 'The four walls AI-built businesses hit at scale',
    href: '/insights/four-walls-ai-built-businesses-hit',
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

      <div className="grid gap-6 sm:grid-cols-3">
        {featuredArticles.map((article) => (
          <Card key={article.slug} variant="outline" interactive>
            <article>
              <p className="text-xs font-semibold uppercase tracking-wider text-teal mb-4">
                {article.eyebrow}
              </p>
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
      </div>
    </Section>
  )
}
