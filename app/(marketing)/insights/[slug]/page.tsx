import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { HeroPattern } from '@/components/brand/HeroPattern'
import { Section } from '@/components/ui/Section'
import { CTABlock } from '@/components/shared/CTABlock'
import { getAllInsightSlugs, getInsightBySlug } from '@/lib/insights'
import { MDXRemote } from 'next-mdx-remote/rsc'

interface PageProps {
  params: { slug: string }
}

export async function generateStaticParams() {
  return getAllInsightSlugs()
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const article = getInsightBySlug(params.slug)
  if (!article) return {}

  return {
    title: `${article.title} — PluggedIn Advisory`,
    description: article.summary,
    openGraph: {
      title: article.title,
      description: article.summary,
      images: [
        {
          url: article.ogImage ?? '/brand/pluggedin-og-card.png',
          width: 1200,
          height: 630,
        },
      ],
      type: 'article',
    },
  }
}

export default function ArticlePage({ params }: PageProps) {
  const article = getInsightBySlug(params.slug)

  if (!article) {
    notFound()
  }

  const publishDate = new Date(article.publishedAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <>
      {/* Article header */}
      <section className="relative bg-navy overflow-hidden py-24 md:py-32">
        <HeroPattern opacity={0.15} />
        <div className="relative z-10 mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-6">
            <span className="text-xs font-semibold uppercase tracking-wider text-teal">
              {article.eyebrow}
            </span>
            <time dateTime={article.publishedAt} className="text-xs text-muted">
              {publishDate}
            </time>
            <span className="text-xs text-muted">{article.readingMinutes} min read</span>
          </div>
          <h1 className="text-display font-semibold text-off max-w-3xl mb-6 text-balance">
            {article.title}
          </h1>
          <p className="text-lede text-off/75 max-w-xl">{article.summary}</p>
        </div>
      </section>

      {/* Article body — MDX rendered */}
      <Section variant="light">
        <div className="max-w-prose mx-auto prose prose-slate prose-headings:font-semibold prose-headings:text-ink prose-a:text-teal prose-a:no-underline hover:prose-a:underline">
          <MDXRemote source={article.content} />
        </div>
      </Section>

      {/* Closing CTA */}
      <section className="relative bg-navy overflow-hidden py-section">
        <HeroPattern opacity={0.1} />
        <div className="relative z-10 mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <CTABlock
            headline="Found this useful?"
            subheadline="The thinking on this site comes from real engagements. If this matches what you're working through, start a conversation."
            actions={[
              { label: 'Start a Conversation', href: '/contact', variant: 'primary' },
              { label: 'More Insights', href: '/insights', variant: 'tertiary' },
            ]}
          />
        </div>
      </section>
    </>
  )
}
