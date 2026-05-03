'use client'

/**
 * ContactForm — client component managing the contact form.
 * Submits to /api/contact. Includes honeypot, client-side validation,
 * success and error states.
 */

import { useState, type FormEvent } from 'react'
import Link from 'next/link'

interface FormState {
  name: string
  email: string
  company: string
  role: string
  audience: string
  message: string
  urgency: string
  /** Honeypot — submitted as 'honeypot' key; bots fill it, humans don't see it. */
  honeypot: string
}

const initialState: FormState = {
  name: '',
  email: '',
  company: '',
  role: '',
  audience: '',
  message: '',
  urgency: '',
  honeypot: '',
}

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error'

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState)
  const [status, setStatus] = useState<SubmitStatus>('idle')
  const [errorMessage, setErrorMessage] = useState<string>('')

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('submitting')
    setErrorMessage('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      if (res.ok) {
        setStatus('success')
        setForm(initialState)
      } else if (res.status === 429) {
        setErrorMessage('Too many requests. Please try again in a few minutes.')
        setStatus('error')
      } else {
        setErrorMessage(
          'Something went wrong. Please try again, or email hello@plugedin.ai directly.'
        )
        setStatus('error')
      }
    } catch {
      setErrorMessage(
        'Something went wrong. Please try again, or email hello@plugedin.ai directly.'
      )
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-xl border border-teal/30 bg-off p-10 text-center">
        <div className="w-12 h-1 bg-teal mx-auto mb-6" aria-hidden="true" />
        <h2 className="text-heading-md font-semibold text-ink mb-4">Message received.</h2>
        <p className="text-body text-muted max-w-md mx-auto">
          Thanks. We&apos;ll respond within one business day. A senior practitioner reads every
          inquiry.
        </p>
      </div>
    )
  }

  const isSubmitting = status === 'submitting'

  return (
    <form onSubmit={handleSubmit} noValidate>
      {/* Honeypot — visually hidden, never filled by real users; bots that auto-fill are caught server-side */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="honeypot">Leave this field empty</label>
        <input
          id="honeypot"
          name="honeypot"
          type="text"
          value={form.honeypot}
          onChange={handleChange}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="space-y-5">
        {/* Name */}
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-ink mb-1">
            Your name <span className="text-teal">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={handleChange}
            disabled={isSubmitting}
            className="w-full rounded border border-slate-brand/30 px-4 py-2 text-sm text-ink bg-off focus:outline-none focus:ring-2 focus:ring-teal/40 disabled:opacity-60"
          />
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-ink mb-1">
            Email <span className="text-teal">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            disabled={isSubmitting}
            className="w-full rounded border border-slate-brand/30 px-4 py-2 text-sm text-ink bg-off focus:outline-none focus:ring-2 focus:ring-teal/40 disabled:opacity-60"
          />
        </div>

        {/* Company */}
        <div>
          <label htmlFor="company" className="block text-sm font-medium text-ink mb-1">
            Company
          </label>
          <input
            id="company"
            name="company"
            type="text"
            value={form.company}
            onChange={handleChange}
            disabled={isSubmitting}
            className="w-full rounded border border-slate-brand/30 px-4 py-2 text-sm text-ink bg-off focus:outline-none focus:ring-2 focus:ring-teal/40 disabled:opacity-60"
          />
        </div>

        {/* Role */}
        <div>
          <label htmlFor="role" className="block text-sm font-medium text-ink mb-1">
            Your role
          </label>
          <input
            id="role"
            name="role"
            type="text"
            value={form.role}
            onChange={handleChange}
            disabled={isSubmitting}
            className="w-full rounded border border-slate-brand/30 px-4 py-2 text-sm text-ink bg-off focus:outline-none focus:ring-2 focus:ring-teal/40 disabled:opacity-60"
          />
        </div>

        {/* Audience select */}
        <div>
          <label htmlFor="audience" className="block text-sm font-medium text-ink mb-1">
            Which best describes your situation? <span className="text-teal">*</span>
          </label>
          <select
            id="audience"
            name="audience"
            required
            value={form.audience}
            onChange={handleChange}
            disabled={isSubmitting}
            className="w-full rounded border border-slate-brand/30 px-4 py-2 text-sm text-ink bg-off focus:outline-none focus:ring-2 focus:ring-teal/40 disabled:opacity-60"
          >
            <option value="">Select one…</option>
            <option value="enterprise">I lead at an enterprise organization</option>
            <option value="growing">I run a growing business ($5M–$100M)</option>
            <option value="funded">I deploy capital — I fund or invest in businesses</option>
            <option value="builder">I built something with AI and need to scale</option>
            <option value="other">Something else</option>
          </select>
        </div>

        {/* Message */}
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-ink mb-1">
            What&apos;s on your mind? <span className="text-teal">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={6}
            value={form.message}
            onChange={handleChange}
            disabled={isSubmitting}
            placeholder="A few sentences about what you're working on, where you're stuck, or what you're trying to figure out. We don't need a formal RFP — just enough context to know how to help."
            className="w-full rounded border border-slate-brand/30 px-4 py-2 text-sm text-ink bg-off focus:outline-none focus:ring-2 focus:ring-teal/40 disabled:opacity-60 resize-y"
          />
        </div>

        {/* Urgency select */}
        <div>
          <label htmlFor="urgency" className="block text-sm font-medium text-ink mb-1">
            How time-sensitive is this?
          </label>
          <select
            id="urgency"
            name="urgency"
            value={form.urgency}
            onChange={handleChange}
            disabled={isSubmitting}
            className="w-full rounded border border-slate-brand/30 px-4 py-2 text-sm text-ink bg-off focus:outline-none focus:ring-2 focus:ring-teal/40 disabled:opacity-60"
          >
            <option value="">Select one…</option>
            <option value="immediate">Immediate — we&apos;re mid-situation</option>
            <option value="this-quarter">This quarter</option>
            <option value="planning">Planning ahead — no specific timeline</option>
            <option value="curious">Just exploring</option>
          </select>
        </div>
      </div>

      {/* Error message */}
      {status === 'error' && (
        <div role="alert" className="mt-4 rounded border border-red-200 bg-red-50 px-4 py-3">
          <p className="text-sm text-red-700">{errorMessage}</p>
        </div>
      )}

      {/* Submit */}
      <div className="mt-6">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full sm:w-auto px-6 py-3 rounded bg-teal text-navy text-sm font-semibold hover:bg-teal/90 focus:outline-none focus:ring-2 focus:ring-teal/40 disabled:opacity-60 transition-colors duration-150"
        >
          {isSubmitting ? 'Sending…' : 'Send Message'}
        </button>
      </div>

      {/* Privacy notice */}
      <p className="mt-4 text-xs text-muted">
        By submitting this form, you agree to our{' '}
        <Link href="/privacy" className="text-teal hover:underline">
          Privacy Policy
        </Link>
        . We don&apos;t sell your information, share it with third parties, or add you to a
        marketing list. We&apos;ll respond directly to your inquiry.
      </p>
    </form>
  )
}
