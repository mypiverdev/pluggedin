/**
 * Shared TypeScript types for the PluggedIn Advisory agent system.
 *
 * This module defines domain types only. Zod schemas live in validation.ts.
 * Database row types live in db/schema.ts.
 */

// ---------------------------------------------------------------------------
// Audience and enumeration types
// ---------------------------------------------------------------------------

/** Self-identified audience segments, matching the DB enum. */
export type AudienceSegment = 'enterprise' | 'growing' | 'funded' | 'builder' | 'other'

/** Conversation lifecycle statuses. */
export type ConversationStatus = 'active' | 'completed' | 'abandoned' | 'escalated' | 'archived'

/** Message role types, compatible with Ollama's chat API. */
export type MessageRole = 'user' | 'assistant' | 'system' | 'tool'

/** Booking lifecycle statuses. */
export type BookingStatus = 'pending' | 'confirmed' | 'cancelled'

/** Lead follow-up statuses. */
export type FollowUpStatus = 'new' | 'contacted' | 'converted' | 'closed'

/** Escalation reasons matching the tool spec. */
export type EscalationReason =
  | 'out_of_scope'
  | 'sensitive_situation'
  | 'advisory_required'
  | 'user_frustrated'
  | 'user_requested_human'
  | 'agent_uncertain'

/** Urgency levels for escalations. */
export type UrgencyLevel = 'normal' | 'high' | 'urgent'

// ---------------------------------------------------------------------------
// Tool input types
// (Zod-inferred equivalents live in validation.ts — these are the TS-only view)
// ---------------------------------------------------------------------------

/** Input to the capture_lead tool. */
export interface LeadInput {
  name: string
  email: string
  situation: string
  company?: string
  role?: string
  audience?: AudienceSegment
}

/** Input to the book_discovery_call tool. */
export interface BookingInput {
  name: string
  email: string
  audience: AudienceSegment
  situation: string
  proposed_time_1: string
  proposed_time_2?: string
  proposed_time_3?: string
  company?: string
  role?: string
}

/** Input to the escalate_to_human tool. */
export interface EscalationInput {
  reason: EscalationReason
  conversation_summary: string
  urgency?: UrgencyLevel
  user_email?: string
  user_name?: string
}

// ---------------------------------------------------------------------------
// Tool execution result types
// ---------------------------------------------------------------------------

/** Outcome of a successful tool execution. */
export interface ToolResult {
  /** Tool that was executed */
  name: string
  /** Whether the tool executed successfully */
  success: boolean
  /** Human-readable result message for the agent to use in its reply */
  message: string
  /** Structured data from the tool (stored in the DB, not shown to user) */
  data?: Record<string, unknown>
}

// ---------------------------------------------------------------------------
// API contract types
// ---------------------------------------------------------------------------

/** POST /api/agent/chat request body. */
export interface ChatRequest {
  conversation_id: string | null
  message: string
  metadata?: {
    page_url?: string
    user_agent?: string
  }
}

/** POST /api/agent/chat response body. */
export interface ChatResponse {
  conversation_id: string
  response: string
  tools_executed: Array<{ name: string; result: ToolResult }>
  ui_action: 'show_booking_form' | 'show_lead_form' | null
  conversation_status: ConversationStatus
}

/** Standardized API error response. */
export interface ApiErrorResponse {
  error: string
  code?: string
}
