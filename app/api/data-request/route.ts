/**
 * Data Subject Access Request (DSAR) endpoint.
 *
 * Honors visitor rights under GDPR (EU/UK), CCPA/CPRA (California), and
 * similar US state privacy laws. Accepts requests for: access, correction,
 * deletion, or export of personal data PluggedIn holds about the requester.
 *
 * v1: requests are forwarded to the firm's intake email for manual handling.
 * v2: build an admin surface to act on requests inside the dashboard.
 *
 * Pattern matches the existing /api/contact route — same Resend integration,
 * graceful degradation if RESEND_API_KEY is unset, honeypot, in-memory rate
 * limit by IP hash.
 */

import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'
import { z } from 'zod'
import { Resend } from 'resend'
import { createHash } from 'crypto'

const dataRequestSchema = z.object({
  action: z.enum(['access', 'correction', 'deletion', 'export']),
  name: z.string().trim().min(1, 'Name is required').max(200),
  email: z.string().trim().email('Valid email required').max(320),
  details: z.string().trim().max(2000).optional(),
  // Honeypot — bots fill this; humans don't see it.
  website: z.string().max(0).optional(),
})

type DataRequestPayload = z.infer<typeof dataRequestSchema>

// In-memory rate limit. 3 requests per IP per day — DSARs should be rare.
const requestsByIp = new Map<string, { count: number; resetAt: number }>()
const DAILY_LIMIT = 3
const WINDOW_MS = 24 * 60 * 60 * 1000

function checkRateLimit(rawIp: string): { allowed: boolean; remaining: number } {
  const ipHash = createHash('sha256').update(rawIp).digest('hex')
  const now = Date.now()
  const entry = requestsByIp.get(ipHash)

  if (!entry || entry.resetAt < now) {
    requestsByIp.set(ipHash, { count: 1, resetAt: now + WINDOW_MS })
    return { allowed: true, remaining: DAILY_LIMIT - 1 }
  }

  if (entry.count >= DAILY_LIMIT) {
    return { allowed: false, remaining: 0 }
  }

  entry.count += 1
  return { allowed: true, remaining: DAILY_LIMIT - entry.count }
}

const ACTION_LABELS: Record<DataRequestPayload['action'], string> = {
  access: 'Access (copy of data we hold)',
  correction: 'Correction (update inaccurate data)',
  deletion: 'Deletion (right to erasure)',
  export: 'Export (portability — structured copy)',
}

const NOTIFICATION_EMAIL = process.env.NOTIFICATION_EMAIL ?? 'hello@plugedin.ai'
const FROM_EMAIL = process.env.CONTACT_FROM_EMAIL ?? 'noreply@plugedin.ai'

export async function POST(req: NextRequest) {
  // -------------------------------------------------------------------------
  // Rate limit
  // -------------------------------------------------------------------------
  const rawIp =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    req.headers.get('x-real-ip') ??
    'unknown'

  const rate = checkRateLimit(rawIp)
  if (!rate.allowed) {
    return NextResponse.json(
      { error: 'Daily request limit reached. Please email hello@plugedin.ai directly.' },
      { status: 429 },
    )
  }

  // -------------------------------------------------------------------------
  // Validate
  // -------------------------------------------------------------------------
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 })
  }

  const parsed = dataRequestSchema.safeParse(body)
  if (!parsed.success) {
    const firstError = parsed.error.issues[0]?.message ?? 'Invalid request.'
    return NextResponse.json({ error: firstError }, { status: 400 })
  }

  const { action, name, email, details, website } = parsed.data

  // Honeypot triggered — silently succeed (bot will think it worked, we ignore).
  if (website && website.length > 0) {
    return NextResponse.json({ ok: true }, { status: 200 })
  }

  // -------------------------------------------------------------------------
  // Notify firm intake
  // -------------------------------------------------------------------------
  const subject = `[DATA REQUEST] ${ACTION_LABELS[action]} — ${name}`
  const text = [
    `A privacy data-subject request was submitted via plugedin.ai/privacy.`,
    ``,
    `Action requested: ${ACTION_LABELS[action]}`,
    `Name: ${name}`,
    `Email: ${email}`,
    `Details: ${details || '(none provided)'}`,
    ``,
    `--`,
    `Process per GDPR Article 12 and CCPA §1798.130: respond within 30 days.`,
    `Verify the requester's identity before fulfilling. Document the response.`,
    `Update the iteration log when complete.`,
  ].join('\n')

  if (!process.env.RESEND_API_KEY) {
    // Graceful degradation — log to server stdout so it's not lost.
    // eslint-disable-next-line no-console
    console.warn('[data-request] RESEND_API_KEY not set — logging request to console:')
    // eslint-disable-next-line no-console
    console.info({ subject, name, email, action, details })
    return NextResponse.json({ ok: true, degraded: true }, { status: 200 })
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY)
    await resend.emails.send({
      from: FROM_EMAIL,
      to: NOTIFICATION_EMAIL,
      subject,
      text,
      replyTo: email,
    })
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('[data-request] Resend failed:', err)
    return NextResponse.json(
      { error: 'We could not submit your request. Please email hello@plugedin.ai directly.' },
      { status: 500 },
    )
  }

  return NextResponse.json({ ok: true }, { status: 200 })
}
