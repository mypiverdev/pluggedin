/**
 * CRUD operations for discovery call bookings.
 *
 * Bookings are created when the book_discovery_call tool fires.
 * Calendar invite generation is handled by the human team for v1.
 */

import { eq } from 'drizzle-orm'
import { v4 as uuidv4 } from 'uuid'
import { db } from '../db'
import { bookings, type Booking, type NewBooking } from '../db/schema'
import type { BookingInputSchema } from './validation'

/**
 * Saves a new booking to the database.
 *
 * @param conversationId - The source conversation UUID.
 * @param input          - Validated booking data from the agent tool.
 * @returns The created booking row.
 */
export async function createBooking(
  conversationId: string,
  input: BookingInputSchema,
): Promise<Booking> {
  const row: NewBooking = {
    id: uuidv4(),
    conversation_id: conversationId,
    created_at: new Date().toISOString(),
    proposed_time_1: input.proposed_time_1,
    proposed_time_2: input.proposed_time_2 ?? null,
    proposed_time_3: input.proposed_time_3 ?? null,
    user_name: input.name,
    user_email: input.email,
    user_company: input.company ?? null,
    user_role: input.role ?? null,
    user_audience: input.audience,
    user_situation: input.situation,
    status: 'pending',
  }

  await db.insert(bookings).values(row)
  return row as Booking
}

/**
 * Retrieves a booking by ID.
 *
 * @param id - The booking UUID.
 * @returns The booking row, or null if not found.
 */
export async function getBooking(id: string): Promise<Booking | null> {
  const rows = await db.select().from(bookings).where(eq(bookings.id, id)).limit(1)
  return rows[0] ?? null
}
