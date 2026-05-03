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
          Advise. Build. Run.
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

        {/* Social icons removed — placeholder #-href icons signal unfinished state.
            Restore LinkedIn ONLY when the real URL is available. */}

        {/* Bottom row: logo + legal */}
        <div className="mt-10 pt-6 border-t border-slate-brand/30 flex flex-col sm:flex-row items-center justify-between gap-4">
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
