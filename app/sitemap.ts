import type { MetadataRoute } from 'next'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://plugedin.ai'

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '/',
    '/about',
    '/ai-principles',
    '/contact',
    '/services',
    '/services/office-of-the-cfo',
    '/services/office-of-the-cio',
    '/services/strategy-and-transformation',
    '/who-we-serve',
    '/who-we-serve/enterprises',
    '/who-we-serve/growing-businesses',
    '/who-we-serve/funded-businesses',
    '/who-we-serve/ai-empowered-builders',
    '/insights',
  ]

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: route === '/' ? 1 : 0.8,
  }))
}
