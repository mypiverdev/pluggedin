export interface Audience {
  slug: string
  label: string
  headline: string
  blurb: string
  ctaHref: string
  ctaLabel: string
}

/**
 * Audience segments — single source of truth.
 * All pages referencing audience data import from here so content
 * updates propagate everywhere automatically.
 *
 * Copy sourced from:
 *   01-home.md §Section 4 + 05-who-we-serve-hub.md §Section 3
 */
export const audiences: Audience[] = [
  {
    slug: 'enterprises',
    label: 'For Enterprises',
    headline: 'Senior depth without the layered hierarchy.',
    blurb:
      "You're running a complex organization through a meaningful change. Our practitioners sit at the table with your executives and stay through delivery — without the bureaucracy of a global firm or the staffing-agency feel of a generalist consultancy.",
    ctaHref: '/who-we-serve/enterprises',
    ctaLabel: 'For Enterprises',
  },
  {
    slug: 'growing-businesses',
    label: 'For Growing Businesses',
    headline: 'Past startup. Into scale.',
    blurb:
      '$5M to $100M businesses where the gaps in finance and technology leadership are starting to cost real money. Fractional, embedded, or full engagement — sized to what you actually need, when you need it.',
    ctaHref: '/who-we-serve/growing-businesses',
    ctaLabel: 'For Growing Businesses',
  },
  {
    slug: 'funded-businesses',
    label: 'For Funded Businesses',
    headline: 'Implementation, not just coaching.',
    blurb:
      "Technical assistance to borrowers, portfolio companies, and grantees on behalf of the institutions that fund them — CDFIs, banks, foundations, private equity, state agencies, and accelerator programs. Real work, documented for your reporting.",
    ctaHref: '/who-we-serve/funded-businesses',
    ctaLabel: 'For Funded Businesses',
  },
  {
    slug: 'ai-empowered-builders',
    label: 'For AI-Empowered Builders',
    headline: 'You built it with AI. Now scale it without breaking it.',
    blurb:
      "Founders who built fast with Cursor, Bolt, Lovable, Claude Code, or Replit Agent — and now need to scale users, harden security, pass enterprise reviews, raise capital, and keep shipping. We don't replace your AI tooling. We add the senior judgment that lets what you've built stand up to what's coming.",
    ctaHref: '/who-we-serve/ai-empowered-builders',
    ctaLabel: 'For AI-Empowered Builders',
  },
]
