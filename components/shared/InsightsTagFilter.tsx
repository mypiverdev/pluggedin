'use client'

/**
 * InsightsTagFilter — client component for tag-based article filtering.
 *
 * Renders a row of tag chips above the article listing. Clicking a tag
 * filters the listing to articles carrying that tag. The active tag is
 * synced to a `?tag=` URL query parameter so filtered views are shareable.
 *
 * Pattern A (RSC + Client wrapper): this component receives all data as
 * props from the RSC page; it owns only the selection state.
 */

import { useCallback, useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Card } from '@/components/ui/Card'
import type { InsightRecord } from '@/lib/insights'

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface InsightsTagFilterProps {
  articles: InsightRecord[]
  allTags: string[]
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

// ---------------------------------------------------------------------------
// TagChip
// ---------------------------------------------------------------------------

interface TagChipProps {
  label: string
  active: boolean
  onClick: () => void
}

function TagChip({ label, active, onClick }: TagChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={[
        'flex-shrink-0 rounded-full px-4 py-2 text-sm font-medium border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal/50',
        active
          ? 'bg-navy text-off border-navy'
          : 'bg-off text-navy border-navy/20 hover:bg-navy/10',
      ].join(' ')}
    >
      {label}
    </button>
  )
}

// ---------------------------------------------------------------------------
// InsightsTagFilter
// ---------------------------------------------------------------------------

export function InsightsTagFilter({ articles, allTags }: InsightsTagFilterProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  // Initialise from URL query param so direct links to ?tag=X work
  const [activeTag, setActiveTag] = useState<string | null>(() => {
    const param = searchParams.get('tag')
    return param && allTags.includes(param) ? param : null
  })

  // Keep URL in sync when the active tag changes
  const syncUrl = useCallback(
    (tag: string | null) => {
      const params = new URLSearchParams(searchParams.toString())
      if (tag) {
        params.set('tag', tag)
      } else {
        params.delete('tag')
      }
      // Replace rather than push so the back button doesn't cycle through every filter click
      router.replace(`/insights${params.size > 0 ? `?${params.toString()}` : ''}`, {
        scroll: false,
      })
    },
    [router, searchParams]
  )

  // If the browser navigates back/forward, keep local state in sync with URL
  useEffect(() => {
    const param = searchParams.get('tag')
    const resolved = param && allTags.includes(param) ? param : null
    setActiveTag(resolved)
  }, [searchParams, allTags])

  const handleTagClick = (tag: string) => {
    const next = activeTag === tag ? null : tag
    setActiveTag(next)
    syncUrl(next)
  }

  const handleReset = () => {
    setActiveTag(null)
    syncUrl(null)
  }

  const filtered =
    activeTag === null
      ? articles
      : articles.filter((a) => (a.tags ?? []).includes(activeTag))

  return (
    <div>
      {/* ------------------------------------------------------------------ */}
      {/* Tag filter chips                                                    */}
      {/* Mobile: single-row horizontal scroll (flex-nowrap + overflow-x-auto)*/}
      {/* Desktop: wrapping row (flex-wrap)                                  */}
      {/* ------------------------------------------------------------------ */}
      <div
        role="group"
        aria-label="Filter articles by tag"
        className="mb-10 overflow-x-auto pb-2 sm:pb-0"
      >
        <div className="flex gap-2 sm:flex-wrap min-w-0">
          {/* "All" reset chip */}
          <TagChip
            label="All"
            active={activeTag === null}
            onClick={handleReset}
          />

          {allTags.map((tag) => (
            <TagChip
              key={tag}
              label={tag}
              active={activeTag === tag}
              onClick={() => handleTagClick(tag)}
            />
          ))}
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Article listing                                                     */}
      {/* ------------------------------------------------------------------ */}
      {filtered.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-body text-muted mb-4">
            No articles match this tag.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="text-sm font-medium text-teal hover:underline"
          >
            Show all articles
          </button>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <Card key={article.slug} variant="outline" interactive>
              <article>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-semibold uppercase tracking-widest text-teal">
                    {article.eyebrow}
                  </span>
                  <time dateTime={article.publishedAt} className="text-xs text-muted">
                    {formatDate(article.publishedAt)}
                  </time>
                </div>
                <h2 className="text-heading-md font-semibold text-ink mb-3 leading-snug">
                  {article.title}
                </h2>
                <p className="text-sm text-muted mb-2">
                  {article.readingMinutes} min read
                </p>
                <p className="text-body text-muted mb-5 text-sm leading-relaxed">
                  {article.summary}
                </p>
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
