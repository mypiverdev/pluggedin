/**
 * PATCH /api/admin/agent/leads/[id]/status
 *
 * Updates lead follow_up_status.
 * Body: { status: 'new' | 'contacted' | 'converted' | 'closed' }
 */

import { NextRequest, NextResponse } from 'next/server'
import { requireAdmin } from '@/app/api/admin/agent/_auth'
import { db } from '@/app/agent/db'
import { leads } from '@/app/agent/db/schema'
import { eq } from 'drizzle-orm'

const ALLOWED_STATUSES = ['new', 'contacted', 'converted', 'closed'] as const
type AllowedStatus = (typeof ALLOWED_STATUSES)[number]

function isAllowedStatus(v: unknown): v is AllowedStatus {
  return typeof v === 'string' && (ALLOWED_STATUSES as readonly string[]).includes(v)
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  const authErr = await requireAdmin()
  if (authErr) return authErr

  const { id } = await params

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const newStatus = (body as Record<string, unknown>)['status']
  if (!isAllowedStatus(newStatus)) {
    return NextResponse.json(
      { error: 'status must be "new", "contacted", "converted", or "closed"' },
      { status: 400 },
    )
  }

  await db.update(leads).set({ follow_up_status: newStatus }).where(eq(leads.id, id))

  return NextResponse.json({ ok: true })
}
