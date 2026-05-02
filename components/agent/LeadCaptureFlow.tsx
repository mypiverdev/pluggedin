'use client'

/**
 * LeadCaptureFlow — inline lead capture form rendered in the chat.
 *
 * Shown when ui_action === 'show_lead_form'.
 * POSTs to /api/agent/lead with conversation_id.
 * Three states: form | loading | success | error
 */

import { useState, useCallback } from 'react'
import type { LeadFormData, AudienceSegment } from './agent-types'

interface LeadCaptureFlowProps {
  conversationId: string | null
}

type FormState = 'form' | 'loading' | 'success' | 'error'

const AUDIENCE_OPTIONS: Array<{ value: AudienceSegment; label: string }> = [
  { value: 'enterprise', label: 'Enterprise' },
  { value: 'growing', label: 'Growing Business' },
  { value: 'funded', label: 'Funded Startup' },
  { value: 'builder', label: 'AI-Empowered Builder' },
  { value: 'other', label: 'Other' },
]

const fieldClass =
  'w-full rounded-md border border-slate-brand/20 bg-white px-3 py-2 text-sm text-ink placeholder-muted outline-none transition-colors focus:border-teal/50 focus:ring-2 focus:ring-teal/20'
const labelClass = 'block text-xs font-medium text-navy mb-1'

export function LeadCaptureFlow({ conversationId }: LeadCaptureFlowProps) {
  const [state, setState] = useState<FormState>('form')
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  const [form, setForm] = useState<LeadFormData>({
    name: '',
    email: '',
    company: '',
    role: '',
    audience: undefined,
    situation: '',
  })

  const update = useCallback((field: keyof LeadFormData, value: string) => {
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
          situation: form.situation,
          conversation_id: conversationId ?? undefined,
        }
        if (form.company) payload['company'] = form.company
        if (form.role) payload['role'] = form.role
        if (form.audience) payload['audience'] = form.audience

        const res = await fetch('/api/agent/lead', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })

        if (!res.ok) {
          const data = (await res.json()) as { error?: string }
          throw new Error(data.error ?? 'We could not submit that request. Try again, or email hello@plugedin.ai.')
        }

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
          <p className="text-sm text-ink">Got it — passed along to our team.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-4 my-2 rounded-lg border border-slate-brand/20 bg-white shadow-sm">
      <div className="border-b border-slate-brand/10 px-4 py-3">
        <p className="text-sm font-semibold text-navy">Stay in Touch</p>
        <p className="text-xs text-muted mt-0.5">We&apos;ll follow up within one business day.</p>
      </div>

      <form onSubmit={handleSubmit} className="px-4 py-3 space-y-3">
        {/* Name */}
        <div>
          <label htmlFor="lead-name" className={labelClass}>
            Name <span className="text-red-500">*</span>
          </label>
          <input
            id="lead-name"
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
          <label htmlFor="lead-email" className={labelClass}>
            Email <span className="text-red-500">*</span>
          </label>
          <input
            id="lead-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
            className={fieldClass}
            placeholder="you@company.com"
          />
        </div>

        {/* Company + Role */}
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label htmlFor="lead-company" className={labelClass}>
              Company
            </label>
            <input
              id="lead-company"
              type="text"
              value={form.company}
              onChange={(e) => update('company', e.target.value)}
              className={fieldClass}
              placeholder="Optional"
            />
          </div>
          <div>
            <label htmlFor="lead-role" className={labelClass}>
              Role
            </label>
            <input
              id="lead-role"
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
          <label htmlFor="lead-audience" className={labelClass}>
            Which best describes you?
          </label>
          <select
            id="lead-audience"
            value={form.audience ?? ''}
            onChange={(e) =>
              update('audience', e.target.value as AudienceSegment)
            }
            className={fieldClass}
          >
            <option value="">Select…</option>
            {AUDIENCE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Situation */}
        <div>
          <label htmlFor="lead-situation" className={labelClass}>
            What are you working on? <span className="text-red-500">*</span>
          </label>
          <textarea
            id="lead-situation"
            required
            rows={3}
            value={form.situation}
            onChange={(e) => update('situation', e.target.value)}
            className={fieldClass}
            placeholder="Brief context…"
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
          {state === 'loading' ? 'Sending…' : 'Send'}
        </button>
      </form>
    </div>
  )
}
