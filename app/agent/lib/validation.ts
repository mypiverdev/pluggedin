/**
 * Zod validation schemas for the PluggedIn Advisory agent.
 *
 * Schemas match the tool-definitions.md spec exactly.
 * All proposed_time fields are validated for:
 * - ISO 8601 format with timezone
 * - Must be in the future
 * - Must fall within Mon-Fri 9:00am–4:30pm in the timezone encoded in the string
 *   (ensures at least a 30-minute window before 5pm cutoff)
 *
 * @module validation
 */

import { z } from 'zod'
import { isBefore, parseISO } from 'date-fns'

// ---------------------------------------------------------------------------
// Reusable field schemas
// ---------------------------------------------------------------------------

const emailSchema = z.string().email('Must be a valid email address')

const audienceSchema = z.enum(['enterprise', 'growing', 'funded', 'builder', 'other'])

// ---------------------------------------------------------------------------
// Business-hour validator for booking times
// ---------------------------------------------------------------------------

/**
 * Validates that a proposed meeting time is:
 * 1. A valid ISO 8601 string with explicit timezone offset
 * 2. In the future (relative to now)
 * 3. On a weekday (Monday–Friday)
 * 4. Between 9:00 AM and 4:30 PM in the stated timezone offset
 *    (4:30 PM = latest start allowing a 30-minute meeting ending by 5 PM)
 */
function validateBusinessHours(timeStr: string): boolean {
  let date: Date
  try {
    date = parseISO(timeStr)
  } catch {
    return false
  }

  if (isNaN(date.getTime())) return false

  // Must be in the future
  if (!isBefore(new Date(), date)) return false

  // Extract the UTC offset from the ISO string, e.g. "-05:00" or "+00:00"
  const offsetMatch = timeStr.match(/([+-]\d{2}):(\d{2})$/)
  if (!offsetMatch) return false // No timezone offset — reject

  const offsetHours = parseInt(offsetMatch[1] ?? '0', 10)
  const offsetMinutes = parseInt(offsetMatch[2] ?? '0', 10)
  const totalOffsetMinutes = offsetHours * 60 + (offsetHours < 0 ? -offsetMinutes : offsetMinutes)

  // Compute local time at the stated offset
  const utcMs = date.getTime()
  const localMs = utcMs + totalOffsetMinutes * 60 * 1000
  const localDate = new Date(localMs)

  // Check weekday (0=Sunday, 6=Saturday in UTC — but we need the LOCAL weekday)
  const localDayOfWeek = localDate.getUTCDay()
  if (localDayOfWeek === 0 || localDayOfWeek === 6) return false

  // Check time: 9:00 AM (540 minutes) to 4:30 PM (990 minutes)
  const localHour = localDate.getUTCHours()
  const localMinute = localDate.getUTCMinutes()
  const localTotalMinutes = localHour * 60 + localMinute

  return localTotalMinutes >= 540 && localTotalMinutes <= 990
}

const proposedTimeSchema = z
  .string()
  .refine(
    (val) => {
      // Must have a timezone offset (Z or +/-HH:MM)
      return /([+-]\d{2}:\d{2}|Z)$/.test(val)
    },
    { message: 'Proposed time must include a timezone offset (e.g. -05:00)' },
  )
  .refine(validateBusinessHours, {
    message:
      'Proposed time must be in the future and within Mon-Fri 9:00am–4:30pm in the stated timezone',
  })

// ---------------------------------------------------------------------------
// Tool schemas
// ---------------------------------------------------------------------------

/**
 * Schema for the capture_lead tool input.
 */
export const leadInputSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: emailSchema,
  situation: z.string().min(1, 'Situation is required'),
  company: z.string().optional(),
  role: z.string().optional(),
  audience: audienceSchema.optional(),
})

/**
 * Schema for the book_discovery_call tool input.
 */
export const bookingInputSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: emailSchema,
  audience: audienceSchema,
  situation: z.string().min(1, 'Situation is required'),
  proposed_time_1: proposedTimeSchema,
  proposed_time_2: proposedTimeSchema.optional(),
  proposed_time_3: proposedTimeSchema.optional(),
  company: z.string().optional(),
  role: z.string().optional(),
})

/**
 * Schema for the escalate_to_human tool input.
 */
export const escalationInputSchema = z.object({
  reason: z.enum([
    'out_of_scope',
    'sensitive_situation',
    'advisory_required',
    'user_frustrated',
    'user_requested_human',
    'agent_uncertain',
  ]),
  conversation_summary: z.string().min(1, 'Conversation summary is required'),
  urgency: z.enum(['normal', 'high', 'urgent']).optional().default('normal'),
  user_email: z.string().email().optional(),
  user_name: z.string().optional(),
})

// ---------------------------------------------------------------------------
// API request schemas
// ---------------------------------------------------------------------------

/**
 * Schema for POST /api/agent/chat request body.
 */
export const chatRequestSchema = z.object({
  conversation_id: z.string().nullable(),
  message: z
    .string()
    .min(1, 'Message cannot be empty')
    .max(1000, 'Message must be 1000 characters or fewer')
    .refine((val) => val.trim().length > 0, { message: 'Message cannot be whitespace only' }),
  metadata: z
    .object({
      page_url: z.string().optional(),
      user_agent: z.string().optional(),
    })
    .optional(),
})

/**
 * Schema for POST /api/agent/lead request body (direct form submission).
 */
export const directLeadSchema = leadInputSchema

/**
 * Schema for POST /api/agent/book request body (direct form submission).
 */
export const directBookingSchema = bookingInputSchema

// ---------------------------------------------------------------------------
// Inferred types
// ---------------------------------------------------------------------------

export type LeadInputSchema = z.infer<typeof leadInputSchema>
export type BookingInputSchema = z.infer<typeof bookingInputSchema>
export type EscalationInputSchema = z.infer<typeof escalationInputSchema>
export type ChatRequestSchema = z.infer<typeof chatRequestSchema>
