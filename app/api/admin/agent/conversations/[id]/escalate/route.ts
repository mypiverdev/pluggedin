/**
 * POST /api/admin/agent/conversations/[id]/escalate
 *
 * Sets conversation status to 'escalated' and fires a notification email.
 * Loads the last 20 messages for the escalation email body.
 */

import { NextRequest, NextResponse } from 'next/server'
import { requireAdmin } from '@/app/api/admin/agent/_auth'
import { db } from '@/app/agent/db'
import { conversations, messages } from '@/app/agent/db/schema'
import { eq, desc } from 'drizzle-orm'
import { notifyEscalation } from '@/app/agent/lib/notifications'

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  const authErr = await requireAdmin()
  if (authErr) return authErr

  const { id } = await params

  await db
    .update(conversations)
    .set({ status: 'escalated', updated_at: new Date().toISOString() })
    .where(eq(conversations.id, id))

  // Fire notification — non-blocking; errors are swallowed in notifications.ts
  const transcript = await db
    .select()
    .from(messages)
    .where(eq(messages.conversation_id, id))
    .orderBy(desc(messages.created_at))
    .limit(20)

  void notifyEscalation(
    {
      reason: 'advisory_required',
      conversation_summary: 'Escalated via admin dashboard',
      urgency: 'normal',
    },
    transcript.reverse(),
  )

  return NextResponse.json({ ok: true })
}
