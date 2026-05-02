/**
 * POST /api/agent/lead
 *
 * Direct lead capture endpoint. Used when the chat widget renders an inline
 * lead capture form and the user submits it directly (bypassing the chat flow).
 *
 * Rate limited per-IP.
 */

import { NextRequest, NextResponse } from 'next/server'
import { directLeadSchema } from '@/app/agent/lib/validation'
import { checkRateLimit } from '@/app/agent/lib/rate-limit'
import { createConversation } from '@/app/agent/lib/conversation-store'
import { createLead } from '@/app/agent/lib/lead-store'
import { notifyLeadCaptured } from '@/app/agent/lib/notifications'
import type { ApiErrorResponse } from '@/app/agent/lib/types'

export async function POST(req: NextRequest): Promise<NextResponse> {
  // Rate limit
  const forwarded = req.headers.get('x-forwarded-for')
  const rawIp = forwarded ? (forwarded.split(',')[0] ?? 'unknown').trim() : 'unknown'
  const rateLimitResult = checkRateLimit(rawIp)

  if (!rateLimitResult.allowed) {
    return NextResponse.json<ApiErrorResponse>(
      { error: 'Rate limit exceeded.', code: 'RATE_LIMITED' },
      { status: 429 },
    )
  }

  // Parse body
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json<ApiErrorResponse>(
      { error: 'Request body must be valid JSON.', code: 'INVALID_JSON' },
      { status: 400 },
    )
  }

  const parsed = directLeadSchema.safeParse(body)
  if (!parsed.success) {
    const issue = parsed.error.issues[0]
    return NextResponse.json<ApiErrorResponse>(
      { error: issue?.message ?? 'Invalid input.', code: 'VALIDATION_ERROR' },
      { status: 400 },
    )
  }

  // Create an anonymous conversation to anchor the lead
  const conversation = await createConversation({
    user_agent: req.headers.get('user-agent') ?? undefined,
  })

  // Save the lead
  const lead = await createLead(conversation.id, parsed.data)

  // Send notification (non-blocking)
  notifyLeadCaptured(lead).catch((err) => {
    console.error('[api/agent/lead] Notification failed:', err)
  })

  return NextResponse.json({ success: true, lead_id: lead.id }, { status: 201 })
}
