'use client'

/**
 * ChatPanel — the conversation UI that slides up from bottom-right.
 *
 * Desktop: 400×600, rounded, bottom-right offset 24px.
 * Mobile: full-screen overlay.
 * Header: navy, Mark icon + "PluggedIn Assistant" + close button.
 * Body: MessageList.
 * Footer: MessageInput.
 *
 * State managed here:
 *  - messages[] in sessionStorage (persisted by conversation_id)
 *  - loading / waitMs for TypingIndicator
 *  - pendingUiAction: show BookingFlow / LeadCaptureFlow inline
 *  - privacyDismissed: from sessionStorage
 *  - message queue (rapid messages handled sequentially)
 */

import {
  useState,
  useEffect,
  useRef,
  useCallback,
  useId,
} from 'react'
import { Mark } from '@/components/brand/Mark'
import { MessageList } from './MessageList'
import { MessageInput } from './MessageInput'
import { BookingFlow } from './BookingFlow'
import { LeadCaptureFlow } from './LeadCaptureFlow'
import { PrivacyBanner } from './PrivacyBanner'
import type { ChatMessage, UiAction } from './agent-types'

const WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  content:
    "Hi — I can help you understand what PluggedIn does and connect you with the team if it's a fit. What brought you here?",
  timestamp: 0,
}

const SESSION_KEY_CONV_ID = 'pluggedin_agent_conversation_id'
const SESSION_KEY_MESSAGES = 'pluggedin_agent_messages'
const SESSION_KEY_PRIVACY = 'pluggedin_agent_privacy_dismissed'

function loadFromSession<T>(key: string): T | null {
  try {
    const raw = sessionStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : null
  } catch {
    return null
  }
}

function saveToSession(key: string, value: unknown): void {
  try {
    sessionStorage.setItem(key, JSON.stringify(value))
  } catch {
    // sessionStorage may be unavailable (private mode, quota exceeded)
  }
}

interface ChatPanelProps {
  onClose: () => void
  inputRef: React.RefObject<HTMLTextAreaElement>
  /** Optional CSS class for the slide-up entrance animation. */
  animationClass?: string
}

export function ChatPanel({ onClose, inputRef, animationClass = '' }: ChatPanelProps) {
  const headerId = useId()

  // -------------------------------------------------------------------------
  // Conversation state
  // -------------------------------------------------------------------------
  const [conversationId, setConversationId] = useState<string | null>(null)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [waitMs, setWaitMs] = useState(0)
  const [pendingUiAction, setPendingUiAction] = useState<UiAction>(null)
  const [networkError, setNetworkError] = useState<string | null>(null)

  // Privacy banner state
  const [privacyDismissed, setPrivacyDismissed] = useState(false)

  // Message queue for rapid-fire messages
  const messageQueueRef = useRef<string[]>([])
  const isProcessingRef = useRef(false)

  // Timer ref for TypingIndicator wait tracking
  const waitTimerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  // -------------------------------------------------------------------------
  // Restore from sessionStorage on mount
  // -------------------------------------------------------------------------
  useEffect(() => {
    const savedId = loadFromSession<string>(SESSION_KEY_CONV_ID)
    const savedMessages = loadFromSession<ChatMessage[]>(SESSION_KEY_MESSAGES)
    const savedPrivacy = loadFromSession<boolean>(SESSION_KEY_PRIVACY)

    if (savedId) setConversationId(savedId)
    if (savedMessages && savedMessages.length > 0) {
      setMessages(savedMessages)
    } else {
      setMessages([WELCOME_MESSAGE])
    }
    if (savedPrivacy) setPrivacyDismissed(true)
  }, [])

  // -------------------------------------------------------------------------
  // Persist messages to sessionStorage when they change
  // -------------------------------------------------------------------------
  useEffect(() => {
    if (messages.length > 0 && messages[0]?.id !== 'welcome') {
      saveToSession(SESSION_KEY_MESSAGES, messages)
    } else if (messages.length > 1) {
      // Has welcome + real messages
      saveToSession(SESSION_KEY_MESSAGES, messages)
    }
  }, [messages])

  // -------------------------------------------------------------------------
  // Wait timer for TypingIndicator
  // -------------------------------------------------------------------------
  useEffect(() => {
    if (isLoading) {
      setWaitMs(0)
      waitTimerRef.current = setInterval(() => {
        setWaitMs((prev) => prev + 200)
      }, 200)
    } else {
      if (waitTimerRef.current) {
        clearInterval(waitTimerRef.current)
        waitTimerRef.current = null
      }
      setWaitMs(0)
    }
    return () => {
      if (waitTimerRef.current) clearInterval(waitTimerRef.current)
    }
  }, [isLoading])

  // -------------------------------------------------------------------------
  // Focus input when panel opens
  // -------------------------------------------------------------------------
  useEffect(() => {
    // Small delay to allow slide-up animation
    const t = setTimeout(() => {
      inputRef.current?.focus()
    }, 150)
    return () => clearTimeout(t)
  }, [inputRef])

  // -------------------------------------------------------------------------
  // Escape key closes panel
  // -------------------------------------------------------------------------
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  // -------------------------------------------------------------------------
  // Send a message to the API
  // -------------------------------------------------------------------------
  const sendMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim()
      if (!trimmed) return

      setNetworkError(null)

      // Optimistically add the user message
      const userMsg: ChatMessage = {
        id: `user-${Date.now()}`,
        role: 'user',
        content: trimmed,
        timestamp: Date.now(),
      }
      setMessages((prev) => [...prev, userMsg])
      setIsLoading(true)

      try {
        const res = await fetch('/api/agent/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            conversation_id: conversationId,
            message: trimmed,
            metadata: {
              page_url: window.location.href,
              user_agent: navigator.userAgent,
            },
          }),
        })

        if (!res.ok) {
          const err = (await res.json()) as { error?: string }
          throw new Error(err.error ?? 'Request failed')
        }

        const data = (await res.json()) as {
          conversation_id: string
          response: string
          tools_executed: Array<{ name: string }>
          ui_action: UiAction
          conversation_status: string
        }

        // Persist conversation ID
        const convId = data.conversation_id
        setConversationId(convId)
        saveToSession(SESSION_KEY_CONV_ID, convId)

        // Add agent response
        const agentMsg: ChatMessage = {
          id: `agent-${Date.now()}`,
          role: 'assistant',
          content: data.response,
          toolsExecuted: data.tools_executed,
          timestamp: Date.now(),
        }
        setMessages((prev) => [...prev, agentMsg])

        // Handle ui_action
        if (data.ui_action) {
          setPendingUiAction(data.ui_action)
        }
      } catch (err) {
        const msg =
          err instanceof Error
            ? err.message
            : 'We could not reach the assistant. Check your connection, or email hello@plugedin.ai.'
        setNetworkError(msg)
      } finally {
        setIsLoading(false)
      }
    },
    [conversationId],
  )

  // -------------------------------------------------------------------------
  // Queue-aware send handler
  // -------------------------------------------------------------------------
  const processQueue = useCallback(async () => {
    if (isProcessingRef.current) return
    isProcessingRef.current = true

    while (messageQueueRef.current.length > 0) {
      const next = messageQueueRef.current.shift()
      if (next) {
        await sendMessage(next)
      }
    }

    isProcessingRef.current = false
  }, [sendMessage])

  const handleSend = useCallback(() => {
    const trimmed = inputValue.trim()
    if (!trimmed) return
    setInputValue('')
    messageQueueRef.current.push(trimmed)
    processQueue().catch(console.error)
  }, [inputValue, processQueue])

  const handleRetry = useCallback(() => {
    // Re-send the last user message
    const lastUserMsg = [...messages].reverse().find((m) => m.role === 'user')
    if (lastUserMsg) {
      setNetworkError(null)
      messageQueueRef.current.push(lastUserMsg.content)
      processQueue().catch(console.error)
    }
  }, [messages, processQueue])

  const handlePrivacyDismiss = useCallback(() => {
    setPrivacyDismissed(true)
    saveToSession(SESSION_KEY_PRIVACY, true)
  }, [])

  // -------------------------------------------------------------------------
  // Render
  // -------------------------------------------------------------------------
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={headerId}
      className={[
        // Mobile: full screen. Desktop: fixed 400×600 bottom-right.
        'fixed inset-0 z-[60] flex flex-col bg-off',
        'sm:inset-auto sm:bottom-24 sm:right-6 sm:w-[400px] sm:h-[600px]',
        'sm:rounded-lg sm:shadow-2xl sm:border sm:border-slate-brand/15',
        'overflow-hidden',
        animationClass,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {/* ------------------------------------------------------------------ */}
      {/* Header */}
      {/* ------------------------------------------------------------------ */}
      <header className="flex items-center gap-3 bg-navy px-4 py-3 shrink-0">
        <Mark size={20} theme="light" aria-hidden="true" />
        <span
          id={headerId}
          className="flex-1 text-sm font-semibold text-off tracking-wide"
        >
          PluggedIn Assistant
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close chat"
          className="flex h-8 w-8 items-center justify-center rounded text-off/70 hover:text-off hover:bg-white/10 transition-colors focus-visible:ring-2 focus-visible:ring-teal/50"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path
              d="M1 1l12 12M13 1L1 13"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </header>

      {/* ------------------------------------------------------------------ */}
      {/* Privacy banner (first open only) */}
      {/* ------------------------------------------------------------------ */}
      {!privacyDismissed && <PrivacyBanner onDismiss={handlePrivacyDismiss} />}

      {/* ------------------------------------------------------------------ */}
      {/* Message list */}
      {/* ------------------------------------------------------------------ */}
      <MessageList messages={messages} isLoading={isLoading} waitMs={waitMs} />

      {/* ------------------------------------------------------------------ */}
      {/* Inline forms from ui_action */}
      {/* ------------------------------------------------------------------ */}
      {pendingUiAction === 'show_booking_form' && (
        <BookingFlow conversationId={conversationId} />
      )}
      {pendingUiAction === 'show_lead_form' && (
        <LeadCaptureFlow conversationId={conversationId} />
      )}

      {/* ------------------------------------------------------------------ */}
      {/* Network error banner */}
      {/* ------------------------------------------------------------------ */}
      {networkError && (
        <div
          className="border-t border-red-200 bg-red-50 px-4 py-2 flex items-center gap-3 shrink-0"
          role="alert"
        >
          <p className="flex-1 text-xs text-red-700">{networkError}</p>
          <button
            type="button"
            onClick={handleRetry}
            className="text-xs font-semibold text-red-700 border border-red-300 rounded px-2 py-1 hover:bg-red-100 transition-colors"
          >
            Retry
          </button>
        </div>
      )}

      {/* ------------------------------------------------------------------ */}
      {/* Input */}
      {/* ------------------------------------------------------------------ */}
      <MessageInput
        value={inputValue}
        onChange={setInputValue}
        onSend={handleSend}
        disabled={isLoading}
      />
    </div>
  )
}
