/**
 * lib/insights.ts — MDX article data layer.
 *
 * Reads all .mdx files from content/insights/, parses frontmatter with
 * gray-matter, and returns structured article records.
 *
 * Runs server-side only (uses Node fs). Never imported from a Client Component.
 */

import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const INSIGHTS_DIR = path.join(process.cwd(), 'content', 'insights')

export interface InsightFrontmatter {
  title: string
  slug: string
  publishedAt: string
  readingMinutes: number
  eyebrow: string
  tags: string[]
  summary: string
  ogImage?: string
  author: string
}

export interface InsightRecord extends InsightFrontmatter {
  /** Raw MDX content string (body after frontmatter) */
  content: string
}

/**
 * getAllInsights — returns all articles sorted by publishedAt desc.
 * Skips any file that fails to parse rather than crashing.
 */
export function getAllInsights(): InsightRecord[] {
  if (!fs.existsSync(INSIGHTS_DIR)) return []

  const filenames = fs
    .readdirSync(INSIGHTS_DIR)
    .filter((f) => f.endsWith('.mdx'))

  const articles: InsightRecord[] = []

  for (const filename of filenames) {
    try {
      const raw = fs.readFileSync(path.join(INSIGHTS_DIR, filename), 'utf-8')
      const { data, content } = matter(raw)
      const fm = data as InsightFrontmatter

      // Skip placeholder article
      if (fm.slug === 'welcome-to-pluggedin-advisory') continue

      articles.push({ ...fm, content })
    } catch {
      // Log and skip malformed files
      console.warn(`[insights] Failed to parse ${filename}`)
    }
  }

  // Sort by publishedAt descending (most recent first)
  return articles.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  )
}

/**
 * getInsightBySlug — returns a single article record or null.
 */
export function getInsightBySlug(slug: string): InsightRecord | null {
  const all = getAllInsights()
  return all.find((a) => a.slug === slug) ?? null
}

/**
 * getAllTags — returns the union of tags across all articles.
 * Always includes the canonical tag list regardless of article coverage.
 */
export function getAllTags(): string[] {
  const CANONICAL_TAGS = [
    'AI Strategy',
    'Office of the CFO',
    'Office of the CIO',
    'Strategy & Transformation',
    'For Enterprises',
    'For Growing Businesses',
    'For Funded Businesses',
    'For AI-Empowered Builders',
    'Energy',
    'Financial Services',
  ]

  const articleTags = getAllInsights().flatMap((a) => a.tags ?? [])
  const union = Array.from(new Set([...CANONICAL_TAGS, ...articleTags]))
  return union
}

/**
 * getAllInsightSlugs — for generateStaticParams.
 */
export function getAllInsightSlugs(): { slug: string }[] {
  return getAllInsights().map((a) => ({ slug: a.slug }))
}
