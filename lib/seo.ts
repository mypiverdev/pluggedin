import type { Metadata } from 'next'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://plugedin.ai'
const siteName = 'PluggedIn Advisory'
const defaultDescription =
  'Human-led. AI-amplified. Embedded advisory across finance, technology, and strategy.'

interface PageSeoProps {
  title: string
  description?: string
  path?: string
  ogImagePath?: string
}

/**
 * Builds consistent Next.js Metadata for each page.
 * Every page should call this and spread into its exported metadata object.
 */
export function buildMetadata({
  title,
  description = defaultDescription,
  path = '/',
  ogImagePath,
}: PageSeoProps): Metadata {
  const url = `${siteUrl}${path}`
  const ogImage = ogImagePath
    ? `${siteUrl}${ogImagePath}`
    : `${siteUrl}/brand/pluggedin-og-card.png`

  return {
    title: `${title} — ${siteName}`,
    description,
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${title} — ${siteName}`,
      description,
      url,
      siteName,
      images: [{ url: ogImage, width: 1200, height: 630 }],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} — ${siteName}`,
      description,
      images: [ogImage],
    },
  }
}

export { siteUrl, siteName, defaultDescription }
