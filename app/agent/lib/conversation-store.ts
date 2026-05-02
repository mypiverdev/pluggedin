/**
 * CRUD operations for conversations and messages.
 *
 * All functions accept and return typed Drizzle schema objects.
 * tenant_id is not applicable at v1 (single-tenant), but all queries
 * explicitly select by conversation_id for defense-in-depth.
 */

import { eq, desc } from 'drizzle-orm'
import { v4 as uuidv4 } from 'uuid'
import { db } from '../db'
import {
  conversations,
  messages,
  type Conversation,
  type NewConversation,
  type Message,
  type NewMessage,
} from '../db/schema'
import type { ConversationStatus, MessageRole } from './types'

// ---------------------------------------------------------------------------
// Conversations
// ---------------------------------------------------------------------------

/**
 * Creates a new conversation record.
 *
 * @param params - Partial conversation fields. id and timestamps are auto-set.
 * @returns The created conversation row.
 */
export async function createConversation(params: {
  user_agent?: string
  visitor_ip_hash?: string
  user_email?: string
  user_name?: string
}): Promise<Conversation> {
  const now = new Date().toISOString()
  const row: NewConversation = {
    id: uuidv4(),
    created_at: now,
    updated_at: now,
    status: 'active',
    user_agent: params.user_agent ?? null,
    visitor_ip_hash: params.visitor_ip_hash ?? null,
    user_email: params.user_email ?? null,
    user_name: params.user_name ?? null,
    user_audience: null,
  }

  await db.insert(conversations).values(row)
  return row as Conversation
}

/**
 * Loads a conversation by ID. Returns null if not found.
 *
 * @param id - The conversation UUID.
 */
export async function getConversation(id: string): Promise<Conversation | null> {
  const rows = await db.select().from(conversations).where(eq(conversations.id, id)).limit(1)
  return rows[0] ?? null
}

/**
 * Updates a conversation's status and updated_at timestamp.
 *
 * @param id     - The conversation UUID.
 * @param status - The new lifecycle status.
 */
export async function updateConversationStatus(
  id: string,
  status: ConversationStatus,
): Promise<void> {
  await db
    .update(conversations)
    .set({ status, updated_at: new Date().toISOString() })
    .where(eq(conversations.id, id))
}

/**
 * Updates enriched user information on a conversation (name, email, audience)
 * as it's captured during the chat flow.
 *
 * @param id     - The conversation UUID.
 * @param fields - Partial user fields to update.
 */
export async function updateConversationUser(
  id: string,
  fields: {
    user_name?: string
    user_email?: string
    user_audience?: Conversation['user_audience']
  },
): Promise<void> {
  await db
    .update(conversations)
    .set({ ...fields, updated_at: new Date().toISOString() })
    .where(eq(conversations.id, id))
}

// ---------------------------------------------------------------------------
// Messages
// ---------------------------------------------------------------------------

/**
 * Appends a message to a conversation.
 *
 * @param params - Message fields. id and created_at are auto-set.
 * @returns The created message row.
 */
export async function addMessage(params: {
  conversation_id: string
  role: MessageRole
  content: string
  tool_call?: {
    name: string
    arguments: Record<string, unknown>
    result?: unknown
  }
}): Promise<Message> {
  const row: NewMessage = {
    id: uuidv4(),
    conversation_id: params.conversation_id,
    created_at: new Date().toISOString(),
    role: params.role,
    content: params.content,
    tool_call: params.tool_call ? JSON.stringify(params.tool_call) : null,
  }

  await db.insert(messages).values(row)
  return row as Message
}

/**
 * Retrieves the last N messages from a conversation, in chronological order.
 *
 * @param conversationId - The parent conversation UUID.
 * @param limit          - Maximum number of messages to return (default 20).
 * @returns Messages sorted oldest-first.
 */
export async function getRecentMessages(
  conversationId: string,
  limit = 20,
): Promise<Message[]> {
  // Fetch most-recent `limit` messages in DESC order, then reverse for chron order
  const rows = await db
    .select()
    .from(messages)
    .where(eq(messages.conversation_id, conversationId))
    .orderBy(desc(messages.created_at))
    .limit(limit)

  return rows.reverse()
}
