/**
 * POST /api/contact — Contact form submission handler.
 *
 * Validates payload, checks honeypot, applies in-memory rate limiting,
 * sends via Resend to the firm's intake address.
 *
 * Env vars:
 *   RESEND_API_KEY       — required for actual sending; gracefully degrades if absent
 *   CONTACT_INTAKE_EMAIL — defaults to hello@plugedin.ai
 *   CONTACT_FROM_EMAIL   — defaults to noreply@plugedin.ai
 */

import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

// ---------------------------------------------------------------------------
// In-memory rate limiter — max 5 submissions per IP per hour.
// Resets on server restart / deploy. Acceptable for v1.
// ---------------------------------------------------------------------------
const rateLimitMap = new Map<string, { count: number; resetAt: number }>()
const RATE_LIMIT_MAX = 5
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000 // 1 hour

function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  const entry = rateLimitMap.get(ip)

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS })
    return true // allowed
  }

  if (entry.count >= RATE_LIMIT_MAX) {
    return false // blocked
  }

  entry.count += 1
  return true // allowed
}

// ---------------------------------------------------------------------------
// Payload type
// ---------------------------------------------------------------------------
interface ContactPayload {
  name: string
  email: string
  company?: string
  role?: string
  audience: string
  message: string
  urgency?: string
  website?: string // honeypot
}

// ---------------------------------------------------------------------------
// POST handler
// ---------------------------------------------------------------------------
export async function POST(req: NextRequest): Promise<NextResponse> {
  // Parse body
  let payload: ContactPayload
  try {
    payload = (await req.json()) as ContactPayload
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 })
  }

  // Honeypot check — bots fill the hidden `website` field
  if (payload.website) {
    // Return 200 to not tip off bots
    return NextResponse.json({ ok: true })
  }

  // Basic validation
  const missing: string[] = []
  if (!payload.name?.trim()) missing.push('name')
  if (!payload.email?.trim()) missing.push('email')
  if (!payload.audience?.trim()) missing.push('audience')
  if (!payload.message?.trim()) missing.push('message')

  if (missing.length > 0) {
    return NextResponse.json(
      { error: `Missing required fields: ${missing.join(', ')}.` },
      { status: 400 }
    )
  }

  // Email format check
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRe.test(payload.email)) {
    return NextResponse.json({ error: 'Invalid email address.' }, { status: 400 })
  }

  // Rate limiting — use forwarded IP or fallback
  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0].trim() ??
    req.headers.get('x-real-ip') ??
    'unknown'

  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { error: 'Too many submissions. Please try again later.' },
      { status: 429 }
    )
  }

  // Env config
  const resendApiKey = process.env.RESEND_API_KEY
  const intakeEmail = process.env.CONTACT_INTAKE_EMAIL ?? 'hello@plugedin.ai'
  const fromEmail = process.env.CONTACT_FROM_EMAIL ?? 'noreply@plugedin.ai'

  // Format email body
  const emailHtml = `
    <h2>New contact form submission</h2>
    <table cellpadding="8" cellspacing="0" border="1" style="border-collapse:collapse">
      <tr><td><strong>Name</strong></td><td>${htmlEscape(payload.name)}</td></tr>
      <tr><td><strong>Email</strong></td><td>${htmlEscape(payload.email)}</td></tr>
      ${payload.company ? `<tr><td><strong>Company</strong></td><td>${htmlEscape(payload.company)}</td></tr>` : ''}
      ${payload.role ? `<tr><td><strong>Role</strong></td><td>${htmlEscape(payload.role)}</td></tr>` : ''}
      <tr><td><strong>Audience</strong></td><td>${htmlEscape(payload.audience)}</td></tr>
      ${payload.urgency ? `<tr><td><strong>Urgency</strong></td><td>${htmlEscape(payload.urgency)}</td></tr>` : ''}
      <tr><td><strong>Message</strong></td><td style="white-space:pre-wrap">${htmlEscape(payload.message)}</td></tr>
    </table>
  `

  if (!resendApiKey) {
    // Graceful degradation — log to server console in non-production environments
    if (process.env.NODE_ENV !== 'production') {
      console.warn('[contact] RESEND_API_KEY not set — logging submission to console:')
      console.info({
        to: intakeEmail,
        from: payload.email,
        name: payload.name,
        message: payload.message,
      })
    } else {
      // Production without a key is a deployment misconfiguration
      console.error('[contact] RESEND_API_KEY is not set in production. Form submission received but not sent.')
    }

    // Return 200 so the form flow doesn't break
    return NextResponse.json({ ok: true })
  }

  try {
    const resend = new Resend(resendApiKey)

    await resend.emails.send({
      from: `PluggedIn Advisory <${fromEmail}>`,
      to: intakeEmail,
      replyTo: payload.email,
      subject: `New inquiry from ${payload.name}${payload.company ? ` — ${payload.company}` : ''}`,
      html: emailHtml,
    })

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('[contact] Resend error:', err)
    return NextResponse.json(
      { error: 'Failed to send message. Please try again or email us directly at hello@plugedin.ai.' },
      { status: 500 }
    )
  }
}

function htmlEscape(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}
