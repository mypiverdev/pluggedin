/**
 * POST /api/contact — Contact form submission handler.
 *
 * Pipeline:
 *   1. Parse JSON body
 *   2. Honeypot check (bots fill hidden fields; silent 200 return)
 *   3. Zod validation — structured 400 on invalid input
 *   4. In-memory rate limit — 5 submissions per IP per 15-minute window
 *   5. Delegate to lib/email.ts → sendContactEmail
 *   6. Return { ok: true } 200 or { error: 'send_failed' } 500
 *
 * Rate limit note: uses a module-scoped Map — process-local, resets on restart/deploy.
 * Sufficient for v1 single-instance deployment. For multi-instance or serverless
 * environments swap the Map for a real KV store (Redis, Upstash, Vercel KV, etc.).
 *
 * Env vars consumed (via lib/email.ts):
 *   RESEND_API_KEY       — required for actual sending; gracefully degrades if absent
 *   CONTACT_FROM_EMAIL   — defaults to noreply@plugedin.ai
 *   CONTACT_TO_EMAIL     — defaults to hello@plugedin.ai
 */

import { NextResponse } from 'next/server'
import { z } from 'zod'
import { sendContactEmail } from '@/lib/email'

// ---------------------------------------------------------------------------
// Validation schema
// ---------------------------------------------------------------------------

const contactSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100, 'Name must be 100 characters or fewer'),
  email: z.string().email('A valid email address is required'),
  company: z.string().max(100, 'Company must be 100 characters or fewer').optional(),
  role: z.string().max(100, 'Role must be 100 characters or fewer').optional(),
  audience: z.enum(['enterprise', 'growing', 'funded', 'builder', 'other'], {
    error: 'Please select a valid audience.',
  }),
  message: z
    .string()
    .min(10, 'Message must be at least 10 characters')
    .max(5000, 'Message must be 5,000 characters or fewer'),
  urgency: z
    .enum(['immediate', 'this-quarter', 'planning', 'curious'])
    .optional(),
  /** Honeypot field — present in form but hidden from humans; bots fill it. */
  honeypot: z.string().optional(),
})

type ContactInput = z.infer<typeof contactSchema>

// ---------------------------------------------------------------------------
// In-memory rate limiter
//
// Keyed by IP address. 5 submissions per 15-minute window per IP.
// PROCESS-LOCAL — acceptable for v1 single-instance deploy.
// For multi-instance / serverless, replace with Redis or a KV store.
// ---------------------------------------------------------------------------

const rateLimitMap = new Map<string, { count: number; resetAt: number }>()
const RATE_LIMIT_MAX = 5
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000 // 15 minutes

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
// POST handler
// ---------------------------------------------------------------------------

/**
 * Handle POST /api/contact.
 * Validates, rate-limits, and delegates to sendContactEmail.
 */
export async function POST(request: Request): Promise<NextResponse> {
  // 1. Parse JSON body
  let raw: unknown
  try {
    raw = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 })
  }

  // 2. Honeypot check — extract before full validation so bots get a fast 200
  //    without triggering any downstream work. Cast is safe: we only read a string field.
  const honeypotValue = (raw as Record<string, unknown>)['honeypot']
  if (typeof honeypotValue === 'string' && honeypotValue.length > 0) {
    // Bot detected — return 200 silently, do not send email.
    return NextResponse.json({ ok: true })
  }

  // 3. Zod validation
  const parsed = contactSchema.safeParse(raw)
  if (!parsed.success) {
    // Return the first Zod issue message. Never expose internal schema details.
    const firstError = parsed.error.issues[0]?.message ?? 'Invalid form data.'
    return NextResponse.json({ error: firstError }, { status: 400 })
  }

  const data: ContactInput = parsed.data

  // 4. Rate limiting — use forwarded IP or fallback to a fixed key
  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    request.headers.get('x-real-ip') ??
    'unknown'

  if (!checkRateLimit(ip)) {
    return NextResponse.json({ error: 'rate_limited' }, { status: 429 })
  }

  // 5. Send email via lib/email.ts
  try {
    await sendContactEmail({
      name: data.name,
      email: data.email,
      company: data.company,
      role: data.role,
      audience: data.audience,
      message: data.message,
      urgency: data.urgency,
    })
  } catch (err) {
    // Log internally — never expose send details to the client.
    console.error('[contact] sendContactEmail failed:', err)
    return NextResponse.json({ error: 'send_failed' }, { status: 500 })
  }

  // 6. Success
  return NextResponse.json({ ok: true })
}
