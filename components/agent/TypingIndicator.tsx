'use client'

/**
 * TypingIndicator — three pulsing dots shown while waiting for the agent.
 *
 * - After 800ms of waiting: shows the dots (caller controls this via `visible` prop)
 * - After 5000ms: shows "Preparing a response…" (also controlled via `slowMode` prop)
 * - Respects prefers-reduced-motion (static dots, no animation)
 */

interface TypingIndicatorProps {
  /** Whether to show the indicator at all */
  visible: boolean
  /** Whether the wait has exceeded 5 seconds — shows "Preparing a response…" */
  slowMode?: boolean
}

export function TypingIndicator({ visible, slowMode = false }: TypingIndicatorProps) {
  if (!visible) return null

  return (
    <div
      className="flex items-start gap-2 px-4 py-3"
      role="status"
      aria-label={slowMode ? 'Preparing a response' : 'Agent is typing'}
      aria-live="polite"
    >
      {/* Agent bubble shape */}
      <div className="bg-white border border-slate-brand/20 rounded-lg rounded-bl-none px-4 py-2 max-w-[85%]">
        {slowMode ? (
          <span className="text-sm text-muted italic">Preparing a response…</span>
        ) : (
          <span className="agent-typing-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        )}
      </div>
    </div>
  )
}
