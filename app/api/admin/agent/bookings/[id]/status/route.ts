/**
 * PATCH /api/admin/agent/bookings/[id]/status
 *
 * Updates booking status. Accepted values: 'confirmed' | 'cancelled'
 * Body: { status: 'confirmed' | 'cancelled' }
 */

import { NextRequest, NextResponse } from 'next/server'
import { requireAdmin } from '@/app/api/admin/agent/_auth'
import { db } from '@/app/agent/db'
import { bookings } from '@/app/agent/db/schema'
import { eq } from 'drizzle-orm'

const ALLOWED_STATUSES = ['confirmed', 'cancelled'] as const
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
      { error: 'status must be "confirmed" or "cancelled"' },
      { status: 400 },
    )
  }

  await db.update(bookings).set({ status: newStatus }).where(eq(bookings.id, id))

  return NextResponse.json({ ok: true })
}
