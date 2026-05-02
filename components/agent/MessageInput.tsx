'use client'

/**
 * MessageInput — textarea with auto-resize, send button, char counter.
 *
 * - Enter = send, Shift+Enter = newline
 * - 1000 char limit; counter shown when within 100 of limit
 * - Disabled during in-flight requests
 * - Send button disabled on empty/whitespace input
 */

import { useRef, useEffect, useCallback } from 'react'

const CHAR_LIMIT = 1000
const COUNTER_THRESHOLD = 100

interface MessageInputProps {
  value: string
  onChange: (value: string) => void
  onSend: () => void
  disabled: boolean
  placeholder?: string
}

export function MessageInput({
  value,
  onChange,
  onSend,
  disabled,
  placeholder = 'Ask a question…',
}: MessageInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  // Auto-resize textarea (max 4 lines ≈ 96px)
  useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    const maxHeight = 96 // 4 lines
    el.style.height = `${Math.min(el.scrollHeight, maxHeight)}px`
    el.style.overflowY = el.scrollHeight > maxHeight ? 'auto' : 'hidden'
  }, [value])

  const canSend = value.trim().length > 0 && !disabled

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault()
        if (canSend) onSend()
      }
    },
    [canSend, onSend],
  )

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      // Hard-cap at CHAR_LIMIT — cannot type past it
      if (e.target.value.length <= CHAR_LIMIT) {
        onChange(e.target.value)
      }
    },
    [onChange],
  )

  const remaining = CHAR_LIMIT - value.length
  const showCounter = remaining <= COUNTER_THRESHOLD

  return (
    <div className="border-t border-slate-brand/10 bg-white p-3">
      <div
        className={`flex items-end gap-2 rounded-lg border transition-colors ${
          disabled
            ? 'border-slate-200 bg-slate-50'
            : 'border-slate-brand/20 bg-white focus-within:border-teal/50 focus-within:ring-2 focus-within:ring-teal/20'
        }`}
      >
        <textarea
          ref={textareaRef}
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={disabled}
          rows={1}
          maxLength={CHAR_LIMIT}
          aria-label="Message input"
          className={`flex-1 resize-none bg-transparent py-2.5 pl-3 pr-1 text-sm leading-5 text-ink placeholder-muted outline-none ${
            disabled ? 'cursor-not-allowed opacity-50' : ''
          }`}
          style={{ minHeight: '40px' }}
        />

        {/* Send button */}
        <button
          type="button"
          onClick={onSend}
          disabled={!canSend}
          aria-label="Send message"
          className={`mb-1.5 mr-1.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md transition-all ${
            canSend
              ? 'bg-teal text-navy hover:bg-teal/90 active:bg-teal/80'
              : 'bg-slate-100 text-slate-400 cursor-not-allowed'
          }`}
        >
          {disabled ? (
            /* Spinner when loading */
            <svg
              className="animate-spin h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
          ) : (
            /* Arrow icon */
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 8h12M8 2l6 6-6 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Character counter */}
      {showCounter && (
        <p
          className={`mt-1 text-right text-xs ${remaining <= 20 ? 'text-red-500' : 'text-muted'}`}
          aria-live="polite"
        >
          {remaining}/{CHAR_LIMIT}
        </p>
      )}

      {/* Hint text */}
      <p className="mt-1 text-xs text-muted opacity-60 select-none">
        Enter to send · Shift+Enter for new line
      </p>
    </div>
  )
}
