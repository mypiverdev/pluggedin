'use client'

/**
 * BookingFlow — inline booking form rendered in the chat.
 *
 * Shown when ui_action === 'show_booking_form'.
 * POSTs to /api/agent/book with conversation_id.
 * Three states: form | loading | success | error
 */

import { useState, useCallback } from 'react'
import type { BookingFormData, AudienceSegment } from './agent-types'

interface BookingFlowProps {
  conversationId: string | null
}

type FormState = 'form' | 'loading' | 'success' | 'error'

const AUDIENCE_OPTIONS: Array<{ value: AudienceSegment; label: string }> = [
  { value: 'enterprise', label: 'Enterprise (1000+ employees)' },
  { value: 'growing', label: 'Growing Business (10–500)' },
  { value: 'funded', label: 'Funded / VC-backed Startup' },
  { value: 'builder', label: 'AI-Empowered Builder' },
  { value: 'other', label: 'Other' },
]

const fieldClass =
  'w-full rounded-md border border-slate-brand/20 bg-white px-3 py-2 text-sm text-ink placeholder-muted outline-none transition-colors focus:border-teal/50 focus:ring-2 focus:ring-teal/20'
const labelClass = 'block text-xs font-medium text-navy mb-1'

export function BookingFlow({ conversationId }: BookingFlowProps) {
  const [state, setState] = useState<FormState>('form')
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [submittedEmail, setSubmittedEmail] = useState<string>('')

  const [form, setForm] = useState<BookingFormData>({
    name: '',
    email: '',
    company: '',
    role: '',
    audience: 'growing',
    situation: '',
    proposed_time_1: '',
    proposed_time_2: '',
    proposed_time_3: '',
  })

  const update = useCallback((field: keyof BookingFormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }, [])

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault()
      setState('loading')
      setErrorMsg(null)

      try {
        const payload: Record<string, string | undefined> = {
          name: form.name,
          email: form.email,
          audience: form.audience,
          situation: form.situation,
          proposed_time_1: form.proposed_time_1,
          conversation_id: conversationId ?? undefined,
        }
        if (form.company) payload['company'] = form.company
        if (form.role) payload['role'] = form.role
        if (form.proposed_time_2) payload['proposed_time_2'] = form.proposed_time_2
        if (form.proposed_time_3) payload['proposed_time_3'] = form.proposed_time_3

        const res = await fetch('/api/agent/book', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })

        if (!res.ok) {
          const data = (await res.json()) as { error?: string }
          throw new Error(data.error ?? 'We could not submit that request. Try again, or email hello@plugedin.ai.')
        }

        setSubmittedEmail(form.email)
        setState('success')
      } catch (err) {
        setErrorMsg(err instanceof Error ? err.message : 'We could not submit that request. Try again, or email hello@plugedin.ai.')
        setState('error')
      }
    },
    [form, conversationId],
  )

  if (state === 'success') {
    return (
      <div className="mx-4 my-2 rounded-lg border border-teal/30 bg-teal/5 px-4 py-3">
        <div className="flex items-start gap-2">
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            className="mt-0.5 shrink-0 text-teal"
            aria-hidden="true"
          >
            <path
              d="M2 8l4 4 8-8"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <p className="text-sm text-ink">
            Request received. The team will confirm next steps by email at{' '}
            <strong className="text-navy">{submittedEmail}</strong> within one business day.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-4 my-2 rounded-lg border border-slate-brand/20 bg-white shadow-sm">
      <div className="border-b border-slate-brand/10 px-4 py-3">
        <p className="text-sm font-semibold text-navy">Book a Discovery Call</p>
        <p className="text-xs text-muted mt-0.5">30 minutes · Mon–Fri, 9am–5pm</p>
      </div>

      <form onSubmit={handleSubmit} className="px-4 py-3 space-y-3">
        {/* Name */}
        <div>
          <label htmlFor="booking-name" className={labelClass}>
            Name <span className="text-red-500">*</span>
          </label>
          <input
            id="booking-name"
            type="text"
            required
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            className={fieldClass}
            placeholder="Your name"
          />
        </div>

        {/* Email */}
        <div>
          <label htmlFor="booking-email" className={labelClass}>
            Email <span className="text-red-500">*</span>
          </label>
          <input
            id="booking-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
            className={fieldClass}
            placeholder="you@company.com"
          />
        </div>

        {/* Company + Role (row) */}
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label htmlFor="booking-company" className={labelClass}>
              Company
            </label>
            <input
              id="booking-company"
              type="text"
              value={form.company}
              onChange={(e) => update('company', e.target.value)}
              className={fieldClass}
              placeholder="Optional"
            />
          </div>
          <div>
            <label htmlFor="booking-role" className={labelClass}>
              Role
            </label>
            <input
              id="booking-role"
              type="text"
              value={form.role}
              onChange={(e) => update('role', e.target.value)}
              className={fieldClass}
              placeholder="Optional"
            />
          </div>
        </div>

        {/* Audience */}
        <div>
          <label htmlFor="booking-audience" className={labelClass}>
            Which best describes you? <span className="text-red-500">*</span>
          </label>
          <select
            id="booking-audience"
            required
            value={form.audience}
            onChange={(e) => update('audience', e.target.value as AudienceSegment)}
            className={fieldClass}
          >
            {AUDIENCE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Situation */}
        <div>
          <label htmlFor="booking-situation" className={labelClass}>
            What do you want to discuss? <span className="text-red-500">*</span>
          </label>
          <textarea
            id="booking-situation"
            required
            rows={3}
            value={form.situation}
            onChange={(e) => update('situation', e.target.value)}
            className={fieldClass}
            placeholder="Brief context on what you're working on…"
          />
        </div>

        {/* Proposed times */}
        <div>
          <label htmlFor="booking-time-1" className={labelClass}>
            Proposed time 1 <span className="text-red-500">*</span>
          </label>
          <input
            id="booking-time-1"
            type="datetime-local"
            required
            value={form.proposed_time_1}
            onChange={(e) => update('proposed_time_1', e.target.value)}
            className={fieldClass}
          />
        </div>

        <div>
          <label htmlFor="booking-time-2" className={labelClass}>
            Proposed time 2
          </label>
          <input
            id="booking-time-2"
            type="datetime-local"
            value={form.proposed_time_2}
            onChange={(e) => update('proposed_time_2', e.target.value)}
            className={fieldClass}
          />
        </div>

        <div>
          <label htmlFor="booking-time-3" className={labelClass}>
            Proposed time 3
          </label>
          <input
            id="booking-time-3"
            type="datetime-local"
            value={form.proposed_time_3}
            onChange={(e) => update('proposed_time_3', e.target.value)}
            className={fieldClass}
          />
        </div>

        {/* Error */}
        {state === 'error' && errorMsg && (
          <p className="text-xs text-red-500" role="alert">
            {errorMsg}
          </p>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={state === 'loading'}
          className="w-full rounded-md bg-teal px-4 py-2 text-sm font-semibold text-navy transition-colors hover:bg-teal/90 active:bg-teal/80 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {state === 'loading' ? 'Sending…' : 'Send booking request'}
        </button>
      </form>
    </div>
  )
}
