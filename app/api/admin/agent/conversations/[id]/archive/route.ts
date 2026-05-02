/**
 * POST /api/admin/agent/conversations/[id]/archive
 *
 * Sets conversation status to 'archived'.
 * Archived conversations are hidden from the default dashboard list
 * but visible with ?status=archived filter.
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
    .set({ status: 'archived', updated_at: new Date().toISOString() })
    .where(eq(conversations.id, id))

  return NextResponse.json({ ok: true })
}
