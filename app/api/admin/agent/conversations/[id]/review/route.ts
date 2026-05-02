/**
 * POST /api/admin/agent/conversations/[id]/review
 *
 * Sets reviewed_at on the conversation to the current timestamp.
 * Idempotent — calling again updates the timestamp.
 */

import { NextRequest, NextResponse } from 'next/server'
import { requireAdmin } from '@/app/api/admin/agent/_auth'
import { db } from '@/app/agent/db'
import { conversations } from '@/app/agent/db/schema'
import { eq } from 'drizzle-orm'

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  const authErr = await requireAdmin()
  if (authErr) return authErr

  const { id } = await params

  await db
    .update(conversations)
    .set({ reviewed_at: new Date().toISOString() })
    .where(eq(conversations.id, id))

  return NextResponse.json({ ok: true })
}
