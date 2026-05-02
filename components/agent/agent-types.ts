/**
 * Shared types for the chat widget UI layer.
 * These are client-facing types only — server types live in app/agent/lib/types.ts.
 */

export type MessageRole = 'user' | 'assistant'

export interface ChatMessage {
  id: string
  role: MessageRole
  content: string
  toolsExecuted?: Array<{ name: string }>
  timestamp: number
}

export type UiAction = 'show_booking_form' | 'show_lead_form' | null

export interface SendMessageResult {
  conversation_id: string
  response: string
  tools_executed: Array<{ name: string; result: unknown }>
  ui_action: UiAction
  conversation_status: 'active' | 'escalated' | 'completed'
}

export type AudienceSegment = 'enterprise' | 'growing' | 'funded' | 'builder' | 'other'

export interface BookingFormData {
  name: string
  email: string
  company?: string
  role?: string
  audience: AudienceSegment
  situation: string
  proposed_time_1: string
  proposed_time_2?: string
  proposed_time_3?: string
}

export interface LeadFormData {
  name: string
  email: string
  company?: string
  role?: string
  audience?: AudienceSegment
  situation: string
}
