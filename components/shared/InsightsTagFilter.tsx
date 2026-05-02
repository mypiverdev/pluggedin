'use client'

/**
 * InsightsTagFilter — client component for tag-based article filtering.
 * Renders a row of tag chips. Clicking a tag filters the article listing.
 * Clicking the active tag again clears the filter.
 */

import { useState } from 'react'
import Link from 'next/link'
import { Card } from '@/components/ui/Card'
import type { InsightRecord } from '@/lib/insights'

interface InsightsTagFilterProps {
  articles: InsightRecord[]
  allTags: string[]
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function InsightsTagFilter({ articles, allTags }: InsightsTagFilterProps) {
  const [activeTag, setActiveTag] = useState<string | null>(null)

  const filtered =
    activeTag === null
      ? articles
      : articles.filter((a) => (a.tags ?? []).includes(activeTag))

  return (
    <div>
      {/* Tag filter chips */}
      <div
        className="flex flex-wrap gap-2 mb-10"
        role="group"
        aria-label="Filter articles by tag"
      >
        <button
          onClick={() => setActiveTag(null)}
          className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors duration-150 ${
            activeTag === null
              ? 'bg-teal text-navy border-teal'
              : 'border-slate-brand/30 text-muted hover:border-teal hover:text-teal'
          }`}
          aria-pressed={activeTag === null}
        >
          All
        </button>
        {allTags.map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveTag(activeTag === tag ? null : tag)}
            className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors duration-150 ${
              activeTag === tag
                ? 'bg-teal text-navy border-teal'
                : 'border-slate-brand/30 text-muted hover:border-teal hover:text-teal'
            }`}
            aria-pressed={activeTag === tag}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Article listing */}
      {filtered.length === 0 ? (
        <p className="text-body text-muted text-center py-12">
          No articles tagged &ldquo;{activeTag}&rdquo; yet — check back soon.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <Card key={article.slug} variant="outline" interactive>
              <article>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-teal">
                    {article.eyebrow}
                  </span>
                  <time dateTime={article.publishedAt} className="text-xs text-muted">
                    {formatDate(article.publishedAt)}
                  </time>
                </div>
                <h2 className="text-heading-md font-semibold text-ink mb-3">{article.title}</h2>
                <p className="text-body text-muted mb-2 text-sm">
                  {article.readingMinutes} min read
                </p>
                <p className="text-body text-muted mb-5">{article.summary}</p>
                <Link
                  href={`/insights/${article.slug}`}
                  className="inline-flex items-center gap-1 text-sm font-medium text-teal hover:underline"
                  aria-label={`Read: ${article.title}`}
                >
                  Read article <span aria-hidden="true">→</span>
                </Link>
              </article>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
