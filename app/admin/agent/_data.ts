/**
 * Admin dashboard data helpers.
 *
 * All queries hit the DB directly — Server Components only.
 * No caching: admin views need fresh data on every request.
 */

import { desc, eq, ne, and, gte, sql } from 'drizzle-orm'
import { db } from '@/app/agent/db'
import { conversations, bookings, leads, messages } from '@/app/agent/db/schema'
import type { Conversation, Booking, Lead } from '@/app/agent/db/schema'

const PAGE_SIZE = 25

// ---------------------------------------------------------------------------
// Stats
// ---------------------------------------------------------------------------

export interface DashboardStats {
  conversations: {
    today: number
    thisWeek: number
    thisMonth: number
  }
  bookings: {
    pending: number
    confirmed: number
    cancelled: number
  }
  leads: {
    new: number
    contacted: number
    converted: number
    closed: number
  }
  escalatedThisWeek: number
}

function startOf(unit: 'day' | 'week' | 'month'): string {
  const now = new Date()
  if (unit === 'day') {
    return new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString()
  }
  if (unit === 'week') {
    const d = new Date(now)
    d.setDate(d.getDate() - d.getDay())
    d.setHours(0, 0, 0, 0)
    return d.toISOString()
  }
  // month
  return new Date(now.getFullYear(), now.getMonth(), 1).toISOString()
}

export async function getDashboardStats(): Promise<DashboardStats> {
  const todayStart = startOf('day')
  const weekStart = startOf('week')
  const monthStart = startOf('month')

  const [convsToday, convsWeek, convsMonth] = await Promise.all([
    db
      .select({ count: sql<number>`count(*)` })
      .from(conversations)
      .where(gte(conversations.created_at, todayStart)),
    db
      .select({ count: sql<number>`count(*)` })
      .from(conversations)
      .where(gte(conversations.created_at, weekStart)),
    db
      .select({ count: sql<number>`count(*)` })
      .from(conversations)
      .where(gte(conversations.created_at, monthStart)),
  ])

  const [bPending, bConfirmed, bCancelled] = await Promise.all([
    db
      .select({ count: sql<number>`count(*)` })
      .from(bookings)
      .where(eq(bookings.status, 'pending')),
    db
      .select({ count: sql<number>`count(*)` })
      .from(bookings)
      .where(eq(bookings.status, 'confirmed')),
    db
      .select({ count: sql<number>`count(*)` })
      .from(bookings)
      .where(eq(bookings.status, 'cancelled')),
  ])

  const [lNew, lContacted, lConverted, lClosed] = await Promise.all([
    db.select({ count: sql<number>`count(*)` }).from(leads).where(eq(leads.follow_up_status, 'new')),
    db
      .select({ count: sql<number>`count(*)` })
      .from(leads)
      .where(eq(leads.follow_up_status, 'contacted')),
    db
      .select({ count: sql<number>`count(*)` })
      .from(leads)
      .where(eq(leads.follow_up_status, 'converted')),
    db
      .select({ count: sql<number>`count(*)` })
      .from(leads)
      .where(eq(leads.follow_up_status, 'closed')),
  ])

  const escalated = await db
    .select({ count: sql<number>`count(*)` })
    .from(conversations)
    .where(and(eq(conversations.status, 'escalated'), gte(conversations.updated_at, weekStart)))

  return {
    conversations: {
      today: Number(convsToday[0]?.count ?? 0),
      thisWeek: Number(convsWeek[0]?.count ?? 0),
      thisMonth: Number(convsMonth[0]?.count ?? 0),
    },
    bookings: {
      pending: Number(bPending[0]?.count ?? 0),
      confirmed: Number(bConfirmed[0]?.count ?? 0),
      cancelled: Number(bCancelled[0]?.count ?? 0),
    },
    leads: {
      new: Number(lNew[0]?.count ?? 0),
      contacted: Number(lContacted[0]?.count ?? 0),
      converted: Number(lConverted[0]?.count ?? 0),
      closed: Number(lClosed[0]?.count ?? 0),
    },
    escalatedThisWeek: Number(escalated[0]?.count ?? 0),
  }
}

// ---------------------------------------------------------------------------
// Conversations list
// ---------------------------------------------------------------------------

export interface ConversationRow extends Conversation {
  messageCount: number
  lastMessagePreview: string | null
}

export async function getConversationsPage(
  page: number,
  statusFilter?: string,
): Promise<{ rows: ConversationRow[]; total: number }> {
  const offset = (page - 1) * PAGE_SIZE

  // By default exclude archived; show archived only if explicitly requested
  const whereClause =
    statusFilter && statusFilter !== 'all'
      ? eq(conversations.status, statusFilter as Conversation['status'])
      : ne(conversations.status, 'archived')

  const [rows, totalRows] = await Promise.all([
    db
      .select()
      .from(conversations)
      .where(whereClause)
      .orderBy(desc(conversations.updated_at))
      .limit(PAGE_SIZE)
      .offset(offset),
    db.select({ count: sql<number>`count(*)` }).from(conversations).where(whereClause),
  ])

  // Enrich each row with message count + last message preview
  const enriched: ConversationRow[] = await Promise.all(
    rows.map(async (row) => {
      const msgRows = await db
        .select({ content: messages.content, created_at: messages.created_at })
        .from(messages)
        .where(eq(messages.conversation_id, row.id))
        .orderBy(desc(messages.created_at))
        .limit(1)

      const lastMsg = msgRows[0]
      const countRows = await db
        .select({ count: sql<number>`count(*)` })
        .from(messages)
        .where(eq(messages.conversation_id, row.id))

      return {
        ...row,
        messageCount: Number(countRows[0]?.count ?? 0),
        lastMessagePreview: lastMsg
          ? (lastMsg.content.slice(0, 60) + (lastMsg.content.length > 60 ? '…' : ''))
          : null,
      }
    }),
  )

  return {
    rows: enriched,
    total: Number(totalRows[0]?.count ?? 0),
  }
}

// ---------------------------------------------------------------------------
// Bookings list
// ---------------------------------------------------------------------------

export async function getBookingsPage(
  page: number,
): Promise<{ rows: Booking[]; total: number }> {
  const offset = (page - 1) * PAGE_SIZE
  const [rows, totalRows] = await Promise.all([
    db
      .select()
      .from(bookings)
      .orderBy(desc(bookings.created_at))
      .limit(PAGE_SIZE)
      .offset(offset),
    db.select({ count: sql<number>`count(*)` }).from(bookings),
  ])

  return { rows, total: Number(totalRows[0]?.count ?? 0) }
}

// ---------------------------------------------------------------------------
// Leads list
// ---------------------------------------------------------------------------

export async function getLeadsPage(page: number): Promise<{ rows: Lead[]; total: number }> {
  const offset = (page - 1) * PAGE_SIZE
  const [rows, totalRows] = await Promise.all([
    db.select().from(leads).orderBy(desc(leads.created_at)).limit(PAGE_SIZE).offset(offset),
    db.select({ count: sql<number>`count(*)` }).from(leads),
  ])

  return { rows, total: Number(totalRows[0]?.count ?? 0) }
}
