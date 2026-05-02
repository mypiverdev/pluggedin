'use client'

/**
 * MessageList — scrollable list of chat messages.
 *
 * - Auto-scrolls to bottom on new messages.
 * - aria-live="polite" so screen readers announce new agent messages.
 */

import { useEffect, useRef } from 'react'
import { MessageBubble } from './MessageBubble'
import { TypingIndicator } from './TypingIndicator'
import type { ChatMessage } from './agent-types'

interface MessageListProps {
  messages: ChatMessage[]
  /** Whether the agent is currently generating a response */
  isLoading: boolean
  /** How long we've been waiting (ms) — used for "Still thinking…" */
  waitMs: number
}

const TYPING_SHOW_DELAY_MS = 800
const TYPING_SLOW_THRESHOLD_MS = 5000

export function MessageList({ messages, isLoading, waitMs }: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null)
  const liveRef = useRef<HTMLDivElement>(null)

  // Auto-scroll to bottom when messages change or loading state changes
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  const showTyping = isLoading && waitMs >= TYPING_SHOW_DELAY_MS
  const slowMode = isLoading && waitMs >= TYPING_SLOW_THRESHOLD_MS

  return (
    <div className="flex-1 overflow-y-auto py-3" role="log" aria-label="Conversation">
      {/* aria-live region for screen reader announcements */}
      <div
        ref={liveRef}
        aria-live="polite"
        aria-atomic="false"
        className="sr-only"
        aria-label="New agent message"
      >
        {messages.length > 0 && messages[messages.length - 1]?.role === 'assistant'
          ? messages[messages.length - 1]?.content
          : ''}
      </div>

      {/* Message bubbles */}
      {messages.map((msg) => (
        <MessageBubble key={msg.id} message={msg} />
      ))}

      {/* Typing indicator */}
      <TypingIndicator visible={showTyping} slowMode={slowMode} />

      {/* Scroll anchor */}
      <div ref={bottomRef} aria-hidden="true" />
    </div>
  )
}
