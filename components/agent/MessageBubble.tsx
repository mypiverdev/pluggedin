'use client'

/**
 * MessageBubble — renders a single chat message.
 *
 * User: right-aligned, navy background, off-white text.
 * Agent: left-aligned, white background, slate border, dark text + safe markdown.
 *
 * Tool execution indicator: shows above the bubble when tools ran.
 */

import { renderAgentMarkdown } from './markdown'
import type { ChatMessage } from './agent-types'

const TOOL_LABELS: Record<string, string> = {
  capture_lead: 'Captured your info',
  book_discovery_call: 'Booking request submitted',
  escalate_to_human: 'Flagged for our team',
}

interface MessageBubbleProps {
  message: ChatMessage
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === 'user'
  const hasTools = (message.toolsExecuted?.length ?? 0) > 0

  return (
    <div className={`flex flex-col gap-1 px-4 py-1.5 ${isUser ? 'items-end' : 'items-start'}`}>
      {/* Tool execution indicator */}
      {hasTools && message.toolsExecuted && (
        <div className="flex items-center gap-1.5 text-xs text-teal font-medium mb-0.5 px-1">
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <path
              d="M2 6l3 3 5-5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          {message.toolsExecuted
            .map((t) => TOOL_LABELS[t.name] ?? t.name)
            .join(', ')}
        </div>
      )}

      {/* Message bubble */}
      {isUser ? (
        <div className="bg-navy text-off px-4 py-2 rounded-lg rounded-br-none max-w-[80%] text-sm leading-relaxed">
          {/* User content: plain text, no markdown */}
          {message.content}
        </div>
      ) : (
        <div
          className="bg-white border border-slate-brand/20 text-ink px-4 py-2 rounded-lg rounded-bl-none max-w-[85%] text-sm leading-relaxed agent-message-content"
          /* Safe HTML from our tight allowlist parser */
          dangerouslySetInnerHTML={{ __html: renderAgentMarkdown(message.content) }}
        />
      )}
    </div>
  )
}
