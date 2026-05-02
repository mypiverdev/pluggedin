/**
 * Tool parsing and execution for the PluggedIn Advisory agent.
 *
 * The agent emits structured markers in its response text:
 *
 *   [TOOL: tool_name]
 *   { "field": "value", ... }
 *   [/TOOL]
 *
 * This module:
 * 1. Parses the marker syntax from the raw agent response text.
 * 2. Validates the JSON payload against the relevant Zod schema.
 * 3. Executes the tool (DB write + email notification).
 * 4. Strips the tool block from the user-visible response text.
 * 5. Returns tool results for injection into the next Ollama turn.
 */

import { leadInputSchema, bookingInputSchema, escalationInputSchema } from './validation'
import { createLead } from './lead-store'
import { createBooking } from './booking-store'
import { updateConversationStatus } from './conversation-store'
import {
  notifyLeadCaptured,
  notifyBookingCreated,
  notifyEscalation,
} from './notifications'
import type { ToolResult } from './types'
import type { Message } from '../db/schema'

// ---------------------------------------------------------------------------
// Parser
// ---------------------------------------------------------------------------

/**
 * A parsed tool block extracted from an agent response.
 */
export interface ParsedTool {
  /** Tool name (e.g., "capture_lead") */
  name: string
  /** Raw JSON string from between the markers */
  rawJson: string
  /** Parsed JSON object (may be invalid — callers should catch) */
  payload: unknown
  /** Full original text of the block including markers */
  fullMatch: string
}

/**
 * Parses all `[TOOL: name]...[/TOOL]` blocks from an agent response string.
 *
 * @param text - Raw agent response text.
 * @returns Array of parsed tool blocks, in order of appearance.
 */
export function parseToolBlocks(text: string): ParsedTool[] {
  const pattern = /\[TOOL:\s*(\w+)\]\s*([\s\S]*?)\s*\[\/TOOL\]/g
  const results: ParsedTool[] = []
  let match: RegExpExecArray | null

  while ((match = pattern.exec(text)) !== null) {
    const name = match[1] ?? ''
    const rawJson = match[2] ?? ''
    let payload: unknown
    try {
      payload = JSON.parse(rawJson)
    } catch {
      payload = null
    }
    results.push({
      name,
      rawJson,
      payload,
      fullMatch: match[0],
    })
  }

  return results
}

/**
 * Strips all `[TOOL: name]...[/TOOL]` blocks from a response string.
 * Returns the remaining text, trimmed.
 *
 * @param text - Raw agent response text.
 * @returns Text with all tool blocks removed.
 */
export function stripToolBlocks(text: string): string {
  return text.replace(/\[TOOL:\s*\w+\]\s*[\s\S]*?\s*\[\/TOOL\]/g, '').trim()
}

// ---------------------------------------------------------------------------
// Executor
// ---------------------------------------------------------------------------

export interface ToolExecutionResult {
  tool: ParsedTool
  result: ToolResult
}

/**
 * Executes a single parsed tool block.
 *
 * Validates the payload, runs the appropriate handler, and returns the result.
 * All errors are caught — tool failures return a { success: false } result
 * rather than throwing, so the agent can inform the user gracefully.
 *
 * @param tool           - The parsed tool block to execute.
 * @param conversationId - The active conversation UUID.
 * @param transcript     - Recent messages (used for escalation notifications).
 */
export async function executeTool(
  tool: ParsedTool,
  conversationId: string,
  transcript: Message[],
): Promise<ToolResult> {
  try {
    switch (tool.name) {
      case 'capture_lead':
        return await executeCaptureLead(tool.payload, conversationId)

      case 'book_discovery_call':
        return await executeBookDiscoveryCall(tool.payload, conversationId)

      case 'escalate_to_human':
        return await executeEscalateToHuman(tool.payload, conversationId, transcript)

      default:
        return {
          name: tool.name,
          success: false,
          message: `Unknown tool: ${tool.name}`,
        }
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err)
    console.error(`[tools] Error executing ${tool.name}:`, message)
    return {
      name: tool.name,
      success: false,
      message: `Tool execution failed: ${message}`,
    }
  }
}

/**
 * Parses all tool blocks from an agent response, executes each one, and
 * returns the cleaned response text plus a list of tool results.
 *
 * If a tool block has invalid JSON, logs the failure and includes a
 * parse-failure result (does not execute the tool).
 *
 * @param responseText   - The raw agent response.
 * @param conversationId - The active conversation UUID.
 * @param transcript     - Recent messages for escalation context.
 */
export async function processToolsInResponse(
  responseText: string,
  conversationId: string,
  transcript: Message[],
): Promise<{
  cleanedResponse: string
  toolResults: ToolResult[]
  hasTools: boolean
}> {
  const blocks = parseToolBlocks(responseText)

  if (blocks.length === 0) {
    return {
      cleanedResponse: responseText,
      toolResults: [],
      hasTools: false,
    }
  }

  const toolResults: ToolResult[] = []

  for (const block of blocks) {
    if (block.payload === null) {
      // JSON parse failed
      console.error(`[tools] Failed to parse JSON for tool ${block.name}:`, block.rawJson)
      toolResults.push({
        name: block.name,
        success: false,
        message: 'Tool invocation had invalid JSON payload — could not execute.',
      })
      continue
    }

    const result = await executeTool(block, conversationId, transcript)
    toolResults.push(result)
  }

  const cleanedResponse = stripToolBlocks(responseText)

  return {
    cleanedResponse,
    toolResults,
    hasTools: true,
  }
}

/**
 * Formats tool results into a message the agent can read in the next turn.
 *
 * This string is injected as a `tool` role message in the conversation history
 * so the agent knows what happened and can produce the appropriate confirmation.
 *
 * @param toolResults - Array of tool execution results.
 */
export function formatToolResultsForAgent(toolResults: ToolResult[]): string {
  const parts = toolResults.map((r) => {
    const status = r.success ? 'SUCCESS' : 'FAILED'
    return `[TOOL_RESULT: ${r.name}]\nStatus: ${status}\nMessage: ${r.message}\n[/TOOL_RESULT]`
  })
  return parts.join('\n\n')
}

// ---------------------------------------------------------------------------
// Tool handlers
// ---------------------------------------------------------------------------

async function executeCaptureLead(
  payload: unknown,
  conversationId: string,
): Promise<ToolResult> {
  const parsed = leadInputSchema.safeParse(payload)
  if (!parsed.success) {
    const issues = parsed.error.issues.map((i) => i.message).join('; ')
    return {
      name: 'capture_lead',
      success: false,
      message: `Validation failed: ${issues}`,
    }
  }

  const lead = await createLead(conversationId, parsed.data)
  await notifyLeadCaptured(lead).catch((err) => {
    console.error('[tools] capture_lead notification failed (non-blocking):', err)
  })

  return {
    name: 'capture_lead',
    success: true,
    message: `Lead saved. Name: ${parsed.data.name}, Email: ${parsed.data.email}. Team will follow up within one business day.`,
    data: { lead_id: lead.id },
  }
}

async function executeBookDiscoveryCall(
  payload: unknown,
  conversationId: string,
): Promise<ToolResult> {
  const parsed = bookingInputSchema.safeParse(payload)
  if (!parsed.success) {
    const issues = parsed.error.issues.map((i) => i.message).join('; ')
    return {
      name: 'book_discovery_call',
      success: false,
      message: `Validation failed: ${issues}`,
    }
  }

  const booking = await createBooking(conversationId, parsed.data)
  await notifyBookingCreated(booking).catch((err) => {
    console.error('[tools] book_discovery_call notification failed (non-blocking):', err)
  })

  const times = [parsed.data.proposed_time_1, parsed.data.proposed_time_2, parsed.data.proposed_time_3]
    .filter(Boolean)
    .join(', ')

  return {
    name: 'book_discovery_call',
    success: true,
    message: `Booking saved with status: pending. Proposed times: ${times}. Calendar invite will be sent to ${parsed.data.email} within one business day.`,
    data: { booking_id: booking.id },
  }
}

async function executeEscalateToHuman(
  payload: unknown,
  conversationId: string,
  transcript: Message[],
): Promise<ToolResult> {
  const parsed = escalationInputSchema.safeParse(payload)
  if (!parsed.success) {
    const issues = parsed.error.issues.map((i) => i.message).join('; ')
    return {
      name: 'escalate_to_human',
      success: false,
      message: `Validation failed: ${issues}`,
    }
  }

  // Mark conversation as escalated
  await updateConversationStatus(conversationId, 'escalated')

  // Send notification with full transcript
  await notifyEscalation(parsed.data, transcript).catch((err) => {
    console.error('[tools] escalate_to_human notification failed (non-blocking):', err)
  })

  return {
    name: 'escalate_to_human',
    success: true,
    message: `Conversation escalated. Reason: ${parsed.data.reason}. Urgency: ${parsed.data.urgency ?? 'normal'}. Team has been notified.`,
    data: { reason: parsed.data.reason, urgency: parsed.data.urgency },
  }
}
