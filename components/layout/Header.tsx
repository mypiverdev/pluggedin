import Link from 'next/link'
import { Logo } from '@/components/brand/Logo'
import { Button } from '@/components/ui/Button'
import { primaryNav, servicesMegaMenu, audienceMegaMenu } from '@/content/nav'
import { MegaMenuTrigger } from './MegaMenuTrigger'

/**
 * Header — sticky top navigation.
 * The chrome (logo, flat links, CTA) is a Server Component.
 * Mega-menu open/close state lives in MegaMenuTrigger (Client Component).
 */
export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full bg-navy/95 backdrop-blur-sm border-b border-slate-brand/30">
      {/* Skip link target */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
        <nav
          className="flex h-16 items-center justify-between gap-6"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <Link href="/" aria-label="PluggedIn Advisory home">
            <Logo variant="horizontal" theme="inverted" height={40} />
          </Link>

          {/* Desktop navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {/* Services mega-menu */}
            <MegaMenuTrigger menu={servicesMegaMenu} hubHref="/services" />

            {/* Who We Serve mega-menu */}
            <MegaMenuTrigger menu={audienceMegaMenu} hubHref="/who-we-serve" />

            {/* Flat nav links */}
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href ?? '#'}
                className="px-3 py-2 text-sm font-medium text-off/80 hover:text-teal transition-colors duration-150 rounded"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="flex items-center gap-3">
            <Button href="/contact" variant="primary" size="sm">
              Contact
            </Button>
          </div>
        </nav>
      </div>
    </header>
  )
}
