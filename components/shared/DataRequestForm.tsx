'use client'

/**
 * DataRequestForm — DSAR submission form embedded on /privacy.
 *
 * Lets a visitor submit a request for access, correction, deletion, or export
 * of their personal information. Posts to /api/data-request.
 *
 * Honeypot field 'website' is hidden from real users; bots fill it and get
 * silently swallowed server-side.
 */

import { useState } from 'react'

type Action = 'access' | 'correction' | 'deletion' | 'export'

const ACTIONS: Array<{ value: Action; label: string; description: string }> = [
  {
    value: 'access',
    label: 'Access',
    description: 'Get a copy of the personal information we hold about you.',
  },
  {
    value: 'correction',
    label: 'Correction',
    description: 'Update inaccurate or incomplete information.',
  },
  {
    value: 'deletion',
    label: 'Deletion',
    description: 'Erase your information (subject to legal retention obligations).',
  },
  {
    value: 'export',
    label: 'Export',
    description: 'Receive your information in a structured, portable format.',
  },
]

type FormState = 'idle' | 'submitting' | 'success' | 'error'

export function DataRequestForm() {
  const [state, setState] = useState<FormState>('idle')
  const [errorMsg, setErrorMsg] = useState('')
  const [form, setForm] = useState({
    action: 'access' as Action,
    name: '',
    email: '',
    details: '',
    website: '', // honeypot
  })

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (state === 'submitting') return

    setState('submitting')
    setErrorMsg('')

    try {
      const res = await fetch('/api/data-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string }
        throw new Error(data.error ?? 'We could not submit your request.')
      }

      setState('success')
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'We could not submit your request. Try again, or email hello@plugedin.ai.',
      )
      setState('error')
    }
  }

  if (state === 'success') {
    return (
      <div className="border border-teal/30 bg-teal/5 rounded-lg p-6">
        <h3 className="text-heading-md font-semibold text-ink mb-2">Request received</h3>
        <p className="text-body text-muted">
          We&apos;ll respond within 30 days, in line with GDPR and CCPA timelines. We may need to
          verify your identity before acting on the request.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Honeypot — visually hidden but not display:none (bots see display:none) */}
      <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px' }}>
        <label htmlFor="dr-website">Website (leave blank)</label>
        <input
          id="dr-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      {/* Action — radio group */}
      <fieldset>
        <legend className="text-sm font-semibold text-ink mb-3">What would you like to do?</legend>
        <div className="space-y-2">
          {ACTIONS.map((a) => (
            <label
              key={a.value}
              className="flex items-start gap-3 cursor-pointer p-3 border border-slate-brand/15 rounded hover:border-teal/40 transition-colors"
            >
              <input
                type="radio"
                name="action"
                value={a.value}
                checked={form.action === a.value}
                onChange={() => setForm({ ...form, action: a.value })}
                className="mt-1 accent-teal"
                required
              />
              <span>
                <span className="block text-sm font-medium text-ink">{a.label}</span>
                <span className="block text-xs text-muted mt-0.5">{a.description}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* Name */}
      <div>
        <label htmlFor="dr-name" className="block text-sm font-medium text-ink mb-1">
          Your name
        </label>
        <input
          id="dr-name"
          type="text"
          required
          maxLength={200}
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full px-3 py-2 border border-slate-brand/30 rounded text-body focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/30"
        />
      </div>

      {/* Email */}
      <div>
        <label htmlFor="dr-email" className="block text-sm font-medium text-ink mb-1">
          Your email
        </label>
        <input
          id="dr-email"
          type="email"
          required
          maxLength={320}
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full px-3 py-2 border border-slate-brand/30 rounded text-body focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/30"
        />
        <p className="text-xs text-muted mt-1">
          The email associated with your contact submission, chat conversation, or booking — so we
          can locate your record.
        </p>
      </div>

      {/* Details */}
      <div>
        <label htmlFor="dr-details" className="block text-sm font-medium text-ink mb-1">
          Additional details (optional)
        </label>
        <textarea
          id="dr-details"
          rows={4}
          maxLength={2000}
          value={form.details}
          onChange={(e) => setForm({ ...form, details: e.target.value })}
          className="w-full px-3 py-2 border border-slate-brand/30 rounded text-body focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/30"
          placeholder="Anything that helps us locate or process your request — approximate date of contact, conversation summary, fields to correct."
        />
      </div>

      {state === 'error' && (
        <p role="alert" className="text-sm text-red-600">
          {errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={state === 'submitting'}
        className="px-5 py-2.5 bg-teal text-navy font-medium rounded hover:bg-teal/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {state === 'submitting' ? 'Submitting…' : 'Submit data request'}
      </button>

      <p className="text-xs text-muted">
        We respond within 30 days, in line with GDPR and CCPA timelines. We may need to verify your
        identity before fulfilling the request.
      </p>
    </form>
  )
}
