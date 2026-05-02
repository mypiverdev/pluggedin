'use client'

/**
 * CookieNotice — geo-targeted privacy practices banner for EU/UK visitors.
 *
 * Strictly speaking, this site uses zero non-essential cookies and no
 * consent banner is legally required (admin auth cookie qualifies for
 * the "strictly necessary" exemption under GDPR ePrivacy Article 5(3);
 * sessionStorage isn't in scope). The banner is shown to EU/UK visitors
 * as a conservative posture — it states the actual practice, links to
 * the privacy policy, and is dismissible.
 *
 * Detection: Intl timezone "Europe/*" is a reliable proxy for EU/UK
 * location without third-party geolocation calls. Not 100% accurate
 * (a US visitor traveling to Paris will show), but conservative —
 * over-disclose when uncertain.
 *
 * Production-deployed (Vercel/Cloudflare) variants can swap timezone
 * detection for the `cf-ipcountry` or `x-vercel-ip-country` header
 * read in middleware, then passed via cookie to this client component.
 *
 * Dismissal persists in sessionStorage; banner does not reappear in
 * the same browsing session.
 */

import { useEffect, useState } from 'react'
import Link from 'next/link'

const SESSION_KEY = 'pluggedin_eu_notice_dismissed'

function isLikelyEuVisitor(): boolean {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone
    return tz.startsWith('Europe/')
  } catch {
    return false
  }
}

export function CookieNotice() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    // Only run client-side detection after mount
    try {
      if (sessionStorage.getItem(SESSION_KEY)) return
    } catch {
      // sessionStorage unavailable (private mode) — skip
      return
    }

    if (!isLikelyEuVisitor()) return

    // Small delay so the banner doesn't pop before the page paints
    const timer = setTimeout(() => setShow(true), 600)
    return () => clearTimeout(timer)
  }, [])

  function dismiss() {
    try {
      sessionStorage.setItem(SESSION_KEY, '1')
    } catch {
      // ignore
    }
    setShow(false)
  }

  if (!show) return null

  return (
    <div
      role="region"
      aria-label="Privacy notice"
      className={[
        'fixed bottom-0 left-0 right-0 z-40',
        'bg-navy border-t border-teal/20',
        'px-4 py-3 sm:px-6',
        'shadow-[0_-8px_24px_rgba(0,0,0,0.18)]',
      ].join(' ')}
    >
      <div className="mx-auto max-w-container flex items-center justify-between gap-4 flex-wrap">
        <p className="text-sm text-off/85 max-w-3xl leading-relaxed">
          We use no tracking cookies. Strictly necessary functions only.{' '}
          <Link
            href="/privacy"
            className="text-teal hover:underline whitespace-nowrap font-medium"
          >
            See our Privacy Policy
          </Link>
          .
        </p>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss privacy notice"
          className={[
            'text-sm font-medium text-navy',
            'bg-teal hover:bg-teal/90',
            'px-4 py-1.5 rounded',
            'focus-visible:ring-2 focus-visible:ring-teal/50 focus-visible:ring-offset-2 focus-visible:ring-offset-navy',
            'transition-colors',
            'whitespace-nowrap',
          ].join(' ')}
        >
          Got it
        </button>
      </div>
    </div>
  )
}
