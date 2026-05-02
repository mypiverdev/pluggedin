/**
 * Drizzle ORM schema for the PluggedIn Advisory agent data layer.
 *
 * Uses SQLite via better-sqlite3. UUIDs are stored as text since
 * SQLite has no native UUID type.
 */

import { sqliteTable, text } from 'drizzle-orm/sqlite-core'

// ---------------------------------------------------------------------------
// Conversations
// ---------------------------------------------------------------------------

/**
 * A conversation session between a website visitor and the agent.
 */
export const conversations = sqliteTable('conversations', {
  /** UUID primary key */
  id: text('id').primaryKey(),
  /** ISO8601 creation timestamp stored as text */
  created_at: text('created_at').notNull(),
  /** ISO8601 last-updated timestamp stored as text */
  updated_at: text('updated_at').notNull(),
  /** Lifecycle status of the conversation */
  status: text('status', {
    enum: ['active', 'completed', 'abandoned', 'escalated', 'archived'],
  })
    .notNull()
    .default('active'),
  /** Email captured during the conversation, if any */
  user_email: text('user_email'),
  /** Name captured during the conversation, if any */
  user_name: text('user_name'),
  /** Self-identified audience segment */
  user_audience: text('user_audience', {
    enum: ['enterprise', 'growing', 'funded', 'builder', 'other'],
  }),
  /** SHA-256 hash of visitor IP for abuse tracking (no raw PII stored) */
  visitor_ip_hash: text('visitor_ip_hash'),
  /** User-agent string from the request */
  user_agent: text('user_agent'),
  /** Timestamp when an admin marked this conversation reviewed. Nullable. */
  reviewed_at: text('reviewed_at'),
  /** Metadata JSON blob (page_url, etc.) captured at conversation start */
  metadata: text('metadata'),
})

// ---------------------------------------------------------------------------
// Messages
// ---------------------------------------------------------------------------

/**
 * Individual messages within a conversation.
 */
export const messages = sqliteTable('messages', {
  /** UUID primary key */
  id: text('id').primaryKey(),
  /** Foreign key to the parent conversation */
  conversation_id: text('conversation_id')
    .notNull()
    .references(() => conversations.id),
  /** ISO8601 creation timestamp */
  created_at: text('created_at').notNull(),
  /** Who authored this message */
  role: text('role', { enum: ['user', 'assistant', 'system', 'tool'] }).notNull(),
  /** Message body */
  content: text('content').notNull(),
  /** JSON blob for tool calls: { name, arguments, result } — nullable */
  tool_call: text('tool_call'),
})

// ---------------------------------------------------------------------------
// Bookings
// ---------------------------------------------------------------------------

/**
 * Discovery call bookings. Calendar invite generation is handled by the
 * human team for v1; this record is the source of truth for what was requested.
 */
export const bookings = sqliteTable('bookings', {
  /** UUID primary key */
  id: text('id').primaryKey(),
  /** Foreign key to the conversation that produced this booking */
  conversation_id: text('conversation_id')
    .notNull()
    .references(() => conversations.id),
  /** ISO8601 creation timestamp */
  created_at: text('created_at').notNull(),
  /** First proposed time (required) — ISO8601 with timezone */
  proposed_time_1: text('proposed_time_1').notNull(),
  /** Second proposed time — ISO8601 with timezone, optional */
  proposed_time_2: text('proposed_time_2'),
  /** Third proposed time — ISO8601 with timezone, optional */
  proposed_time_3: text('proposed_time_3'),
  /** Requester's name */
  user_name: text('user_name').notNull(),
  /** Requester's email */
  user_email: text('user_email').notNull(),
  /** Company name, optional */
  user_company: text('user_company'),
  /** Job title / role, optional */
  user_role: text('user_role'),
  /** Audience segment */
  user_audience: text('user_audience').notNull(),
  /** What they want to discuss */
  user_situation: text('user_situation').notNull(),
  /** Booking lifecycle status */
  status: text('status', { enum: ['pending', 'confirmed', 'cancelled'] })
    .notNull()
    .default('pending'),
})

// ---------------------------------------------------------------------------
// Leads
// ---------------------------------------------------------------------------

/**
 * Captured leads — visitors who expressed interest but weren't ready to book.
 */
export const leads = sqliteTable('leads', {
  /** UUID primary key */
  id: text('id').primaryKey(),
  /** Foreign key to the source conversation */
  conversation_id: text('conversation_id')
    .notNull()
    .references(() => conversations.id),
  /** ISO8601 creation timestamp */
  created_at: text('created_at').notNull(),
  /** Lead's name */
  user_name: text('user_name').notNull(),
  /** Lead's email */
  user_email: text('user_email').notNull(),
  /** Company name, optional */
  user_company: text('user_company'),
  /** Audience segment, optional */
  user_audience: text('user_audience'),
  /** Their situation / what they're working on */
  user_situation: text('user_situation').notNull(),
  /** CRM follow-up status */
  follow_up_status: text('follow_up_status', {
    enum: ['new', 'contacted', 'converted', 'closed'],
  })
    .notNull()
    .default('new'),
})

// ---------------------------------------------------------------------------
// Inferred row types
// ---------------------------------------------------------------------------

export type Conversation = typeof conversations.$inferSelect
export type NewConversation = typeof conversations.$inferInsert
export type Message = typeof messages.$inferSelect
export type NewMessage = typeof messages.$inferInsert
export type Booking = typeof bookings.$inferSelect
export type NewBooking = typeof bookings.$inferInsert
export type Lead = typeof leads.$inferSelect
export type NewLead = typeof leads.$inferInsert
