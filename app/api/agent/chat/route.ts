/**
 * POST /api/agent/chat
 *
 * Main agent conversation endpoint. Accepts a user message, loads conversation
 * history, calls Ollama, parses and executes any tool blocks, optionally calls
 * Ollama again with tool results for a final response, persists everything, and
 * returns the response to the client.
 *
 * Rate limited per-IP (in-memory, v1).
 */

import { NextRequest, NextResponse } from 'next/server'
import { chatRequestSchema } from '@/app/agent/lib/validation'
import { checkRateLimit } from '@/app/agent/lib/rate-limit'
import {
  createConversation,
  getConversation,
  addMessage,
  getRecentMessages,
} from '@/app/agent/lib/conversation-store'
import { assembleSystemPrompt } from '@/app/agent/lib/system-prompt'
import { callOllama, OllamaError } from '@/app/agent/lib/ollama'
import { processToolsInResponse, formatToolResultsForAgent } from '@/app/agent/lib/tools'
import { createHash } from 'crypto'
import type { ChatResponse, ApiErrorResponse, ConversationStatus } from '@/app/agent/lib/types'
import type { OllamaMessage } from '@/app/agent/lib/ollama'

const OLLAMA_UNREACHABLE_MESSAGE =
  "I'm having trouble reaching my reasoning system. Please try again in a moment, or email us directly at hello@plugedin.ai."

/** Extracts and hashes the client IP from the Next.js request. */
function getIpHash(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for')
  const ip = forwarded ? (forwarded.split(',')[0] ?? 'unknown').trim() : 'unknown'
  return createHash('sha256').update(ip).digest('hex')
}

/** Extracts the raw IP string for rate limiting. */
function getRawIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for')
  return forwarded ? (forwarded.split(',')[0] ?? 'unknown').trim() : 'unknown'
}

export async function POST(req: NextRequest): Promise<NextResponse<ChatResponse | ApiErrorResponse>> {
  // ---------------------------------------------------------------------------
  // 1. Rate limit check
  // ---------------------------------------------------------------------------
  const rawIp = getRawIp(req)
  const rateLimitResult = checkRateLimit(rawIp)

  if (!rateLimitResult.allowed) {
    const retryAfterSec = rateLimitResult.retryAfterMs
      ? Math.ceil(rateLimitResult.retryAfterMs / 1000)
      : 60

    return NextResponse.json<ApiErrorResponse>(
      { error: 'Rate limit exceeded. Please slow down.', code: 'RATE_LIMITED' },
      {
        status: 429,
        headers: { 'Retry-After': String(retryAfterSec) },
      },
    )
  }

  // ---------------------------------------------------------------------------
  // 2. Parse and validate request body
  // ---------------------------------------------------------------------------
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json<ApiErrorResponse>(
      { error: 'Request body must be valid JSON.', code: 'INVALID_JSON' },
      { status: 400 },
    )
  }

  const parsed = chatRequestSchema.safeParse(body)
  if (!parsed.success) {
    const issue = parsed.error.issues[0]
    const message = issue?.message ?? 'Invalid request.'
    return NextResponse.json<ApiErrorResponse>(
      { error: message, code: 'VALIDATION_ERROR' },
      { status: 400 },
    )
  }

  const { conversation_id, message, metadata } = parsed.data

  // ---------------------------------------------------------------------------
  // 3. Load or create conversation
  // ---------------------------------------------------------------------------
  let conversationId: string

  if (conversation_id) {
    const existing = await getConversation(conversation_id).catch(() => null)
    if (!existing) {
      return NextResponse.json<ApiErrorResponse>(
        { error: 'Conversation not found.', code: 'NOT_FOUND' },
        { status: 404 },
      )
    }
    conversationId = existing.id
  } else {
    const ipHash = getIpHash(req)
    const userAgent = metadata?.user_agent ?? req.headers.get('user-agent') ?? undefined
    const newConv = await createConversation({
      visitor_ip_hash: ipHash,
      user_agent: userAgent,
    })
    conversationId = newConv.id
  }

  // ---------------------------------------------------------------------------
  // 4. Load recent conversation history (last 20 messages)
  // ---------------------------------------------------------------------------
  const history = await getRecentMessages(conversationId, 20).catch(() => [])

  // ---------------------------------------------------------------------------
  // 5. Save the user message to DB before calling Ollama (crash-safe)
  // ---------------------------------------------------------------------------
  await addMessage({
    conversation_id: conversationId,
    role: 'user',
    content: message,
  }).catch((err) => {
    console.error('[chat] Failed to save user message:', err)
  })

  // ---------------------------------------------------------------------------
  // 6. Assemble message list for Ollama
  // ---------------------------------------------------------------------------
  const systemPrompt = assembleSystemPrompt()

  const ollamaMessages: OllamaMessage[] = [
    { role: 'system', content: systemPrompt },
    ...history.map((m) => ({
      role: m.role as OllamaMessage['role'],
      content: m.content,
    })),
    { role: 'user', content: message },
  ]

  // ---------------------------------------------------------------------------
  // 7. First Ollama call
  // ---------------------------------------------------------------------------
  let ollamaResponse: Awaited<ReturnType<typeof callOllama>>

  try {
    ollamaResponse = await callOllama(ollamaMessages)
  } catch (err) {
    if (err instanceof OllamaError) {
      console.error('[chat] Ollama unreachable:', err.message)
    } else {
      console.error('[chat] Unexpected Ollama error:', err)
    }

    // Save a fallback assistant message and return gracefully
    await addMessage({
      conversation_id: conversationId,
      role: 'assistant',
      content: OLLAMA_UNREACHABLE_MESSAGE,
    }).catch(() => {})

    return NextResponse.json<ChatResponse>({
      conversation_id: conversationId,
      response: OLLAMA_UNREACHABLE_MESSAGE,
      tools_executed: [],
      ui_action: null,
      conversation_status: 'active',
    })
  }

  // ---------------------------------------------------------------------------
  // 8. Parse tool blocks and execute tools
  // ---------------------------------------------------------------------------
  const currentTranscript = await getRecentMessages(conversationId, 30).catch(() => history)

  const { cleanedResponse, toolResults, hasTools } = await processToolsInResponse(
    ollamaResponse.content,
    conversationId,
    currentTranscript,
  )

  let finalResponse = cleanedResponse

  // ---------------------------------------------------------------------------
  // 9. If tools were executed, call Ollama again for the final user-facing reply
  // ---------------------------------------------------------------------------
  if (hasTools && toolResults.length > 0) {
    const toolResultMessage = formatToolResultsForAgent(toolResults)

    const followUpMessages: OllamaMessage[] = [
      ...ollamaMessages,
      // Include the original assistant response (with tools stripped for clarity)
      { role: 'assistant', content: cleanedResponse || '(processing tools)' },
      // Inject tool results as a tool message
      { role: 'tool', content: toolResultMessage },
    ]

    try {
      const followUpResponse = await callOllama(followUpMessages)
      finalResponse = stripToolBlocks(followUpResponse.content)
    } catch (err) {
      console.error('[chat] Follow-up Ollama call failed after tool execution:', err)
      // Use the cleaned first response if the follow-up fails
    }
  }

  // ---------------------------------------------------------------------------
  // 10. Save assistant response to DB
  // ---------------------------------------------------------------------------
  await addMessage({
    conversation_id: conversationId,
    role: 'assistant',
    content: finalResponse,
  }).catch((err) => {
    console.error('[chat] Failed to save assistant message:', err)
  })

  // ---------------------------------------------------------------------------
  // 11. Determine UI action and conversation status
  // ---------------------------------------------------------------------------
  const executedToolNames = toolResults.map((r) => r.name)
  const uiAction = deriveUiAction(executedToolNames)
  const conversationStatus = deriveConversationStatus(executedToolNames)

  // ---------------------------------------------------------------------------
  // 12. Return response
  // ---------------------------------------------------------------------------
  return NextResponse.json<ChatResponse>({
    conversation_id: conversationId,
    response: finalResponse,
    tools_executed: toolResults.map((r) => ({ name: r.name, result: r })),
    ui_action: uiAction,
    conversation_status: conversationStatus,
  })
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Strip any residual tool blocks from follow-up responses. */
function stripToolBlocks(text: string): string {
  return text.replace(/\[TOOL:\s*\w+\]\s*[\s\S]*?\s*\[\/TOOL\]/g, '').trim()
}

function deriveUiAction(
  executedTools: string[],
): ChatResponse['ui_action'] {
  if (executedTools.includes('book_discovery_call')) return 'show_booking_form'
  if (executedTools.includes('capture_lead')) return 'show_lead_form'
  return null
}

function deriveConversationStatus(executedTools: string[]): ConversationStatus {
  if (executedTools.includes('escalate_to_human')) return 'escalated'
  return 'active'
}
