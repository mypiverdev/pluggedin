/**
 * CRUD operations for captured leads.
 *
 * Leads are created when the capture_lead tool fires. The human team
 * manages follow-up status via the admin dashboard.
 */

import { eq } from 'drizzle-orm'
import { v4 as uuidv4 } from 'uuid'
import { db } from '../db'
import { leads, type Lead, type NewLead } from '../db/schema'
import type { LeadInputSchema } from './validation'

/**
 * Saves a new lead to the database.
 *
 * @param conversationId - The source conversation UUID.
 * @param input          - Validated lead data from the agent tool.
 * @returns The created lead row.
 */
export async function createLead(
  conversationId: string,
  input: LeadInputSchema,
): Promise<Lead> {
  const row: NewLead = {
    id: uuidv4(),
    conversation_id: conversationId,
    created_at: new Date().toISOString(),
    user_name: input.name,
    user_email: input.email,
    user_company: input.company ?? null,
    user_audience: input.audience ?? null,
    user_situation: input.situation,
    follow_up_status: 'new',
  }

  await db.insert(leads).values(row)
  return row as Lead
}

/**
 * Retrieves a lead by ID.
 *
 * @param id - The lead UUID.
 * @returns The lead row, or null if not found.
 */
export async function getLead(id: string): Promise<Lead | null> {
  const rows = await db.select().from(leads).where(eq(leads.id, id)).limit(1)
  return rows[0] ?? null
}
