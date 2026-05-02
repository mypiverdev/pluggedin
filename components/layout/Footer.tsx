import Link from 'next/link'
import { Logo } from '@/components/brand/Logo'

const footerNav = {
  services: [
    { label: 'Office of the CFO', href: '/services/office-of-the-cfo' },
    { label: 'Office of the CIO', href: '/services/office-of-the-cio' },
    { label: 'Strategy & Transformation', href: '/services/strategy-and-transformation' },
  ],
  whoWeServe: [
    { label: 'For Enterprises', href: '/who-we-serve/enterprises' },
    { label: 'For Growing Businesses', href: '/who-we-serve/growing-businesses' },
    { label: 'For Funded Businesses', href: '/who-we-serve/funded-businesses' },
    { label: 'For AI-Empowered Builders', href: '/who-we-serve/ai-empowered-builders' },
  ],
  company: [
    { label: 'About', href: '/about' },
    { label: 'Methodology', href: '/methodology' },
    { label: 'Insights', href: '/insights' },
    { label: 'AI Principles', href: '/ai-principles' },
    { label: 'Contact', href: '/contact' },
  ],
}

/**
 * Footer — three-column layout with tagline, sub-tagline, and legal.
 * Subtle 1px teal accent line above the content per brand spec.
 * Microsoft Partner badge slot: structured but renders nothing at launch.
 */
export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-navy text-off">
      {/* Subtle teal accent line */}
      <div className="border-t border-teal/20" />

      <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        {/* Master tagline */}
        <p className="text-center text-sm font-semibold text-off tracking-widest uppercase mb-2">
          Human-led. AI-amplified.
        </p>

        {/* Sub-tagline — 60% opacity, smaller */}
        <p className="text-center text-xs text-off/60 mb-10">
          Embedded advisory across finance, technology, and strategy.
        </p>

        {/* Microsoft Partner badge slot — placeholder until badge SVG/PNG is approved */}
        {/* BADGE_SLOT: Insert <Image src="/brand/microsoft-partner-badge.svg" ...> here */}

        {/* Three-column grid */}
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-3">
          {/* Services column */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-muted mb-4">
              Services
            </p>
            <ul className="space-y-2" role="list">
              {footerNav.services.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-off/70 hover:text-teal transition-colors duration-150"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Who We Serve column */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-muted mb-4">
              Who We Serve
            </p>
            <ul className="space-y-2" role="list">
              {footerNav.whoWeServe.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-off/70 hover:text-teal transition-colors duration-150"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company column */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-muted mb-4">
              Company
            </p>
            <ul className="space-y-2" role="list">
              {footerNav.company.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-off/70 hover:text-teal transition-colors duration-150"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Social icons row */}
        {/* TODO: replace # with real social URLs when operator provides them */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <a
            href="#"
            aria-label="LinkedIn"
            rel="noopener noreferrer"
            target="_blank"
            className="text-off/60 hover:text-teal transition-colors duration-150"
          >
            {/* LinkedIn */}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
          </a>
          <a
            href="#"
            aria-label="X / Twitter"
            rel="noopener noreferrer"
            target="_blank"
            className="text-off/60 hover:text-teal transition-colors duration-150"
          >
            {/* X / Twitter */}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.912-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
          <a
            href="#"
            aria-label="Instagram"
            rel="noopener noreferrer"
            target="_blank"
            className="text-off/60 hover:text-teal transition-colors duration-150"
          >
            {/* Instagram */}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
            </svg>
          </a>
          <a
            href="#"
            aria-label="Facebook"
            rel="noopener noreferrer"
            target="_blank"
            className="text-off/60 hover:text-teal transition-colors duration-150"
          >
            {/* Facebook */}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
          </a>
        </div>

        {/* Bottom row: logo + legal */}
        <div className="mt-6 pt-6 border-t border-slate-brand/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Logo variant="mark" theme="inverted" height={32} />

          <div className="flex items-center gap-4 text-xs text-muted">
            <span>© {year} PluggedIn Advisory. All rights reserved.</span>
            <Link href="/privacy" className="hover:text-teal transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-teal transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
