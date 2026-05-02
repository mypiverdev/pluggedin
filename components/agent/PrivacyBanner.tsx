'use client'

/**
 * PrivacyBanner — one-time privacy notice shown on first chat open.
 *
 * Per security-considerations.md "Privacy Notice for Users":
 * - Shown once per session
 * - Dismissal tracked in sessionStorage (key: pluggedin_agent_privacy_dismissed)
 * - Compact, dismissible with "Got it" button
 */

import Link from 'next/link'

interface PrivacyBannerProps {
  onDismiss: () => void
}

export function PrivacyBanner({ onDismiss }: PrivacyBannerProps) {
  return (
    <div
      className="bg-navy/5 border-b border-slate-brand/15 px-4 py-3"
      role="note"
      aria-label="Privacy notice"
    >
      <p className="text-xs font-semibold text-navy mb-1.5">
        Hi. I&apos;m the PluggedIn Advisory assistant — an AI agent.
      </p>
      <ul className="text-xs text-muted space-y-1 mb-3 list-none">
        <li className="flex items-start gap-1.5">
          <span className="text-teal mt-0.5 shrink-0" aria-hidden="true">·</span>
          I run on PluggedIn&apos;s own infrastructure. Your conversation isn&apos;t sent to
          OpenAI, Anthropic, or any third-party AI provider.
        </li>
        <li className="flex items-start gap-1.5">
          <span className="text-teal mt-0.5 shrink-0" aria-hidden="true">·</span>
          I save our conversation so the team can follow up if you book a call or share your info.
        </li>
        <li className="flex items-start gap-1.5">
          <span className="text-teal mt-0.5 shrink-0" aria-hidden="true">·</span>
          Don&apos;t share passwords, account numbers, or sensitive personal data with me.
        </li>
        <li className="flex items-start gap-1.5">
          <span className="text-teal mt-0.5 shrink-0" aria-hidden="true">·</span>
          For details, see our{' '}
          <Link
            href="/privacy"
            className="text-navy underline underline-offset-1 hover:text-teal transition-colors"
          >
            Privacy Policy
          </Link>
          .
        </li>
      </ul>
      <button
        type="button"
        onClick={onDismiss}
        className="text-xs font-semibold text-navy bg-off border border-slate-brand/20 rounded px-3 py-1 hover:bg-navy hover:text-off transition-colors focus-visible:ring-2 focus-visible:ring-teal/50"
      >
        Got it
      </button>
    </div>
  )
}
