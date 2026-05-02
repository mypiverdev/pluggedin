'use client'

/**
 * ConversationActions — Review / Escalate / Archive buttons on the
 * conversation detail view. Each POSTs to the corresponding admin API route.
 */

import { useState } from 'react'
import { useRouter } from 'next/navigation'

interface Props {
  conversationId: string
  currentStatus: string
  reviewedAt: string | null | undefined
}

export function ConversationActions({ conversationId, currentStatus, reviewedAt }: Props) {
  const router = useRouter()
  const [loading, setLoading] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<string | null>(null)

  async function postAction(action: 'review' | 'escalate' | 'archive') {
    setLoading(action)
    setFeedback(null)
    try {
      const res = await fetch(`/api/admin/agent/conversations/${conversationId}/${action}`, {
        method: 'POST',
      })
      if (res.ok) {
        const confirmation = {
          review: 'Marked reviewed.',
          escalate: 'Escalated.',
          archive: 'Archived.',
        }[action]
        setFeedback(confirmation)
        router.refresh()
      } else {
        setFeedback('Action failed — please try again.')
      }
    } catch {
      setFeedback('Network error.')
    } finally {
      setLoading(null)
    }
  }

  return (
    <div className="space-y-2">
      <p className="text-xs text-muted font-medium uppercase tracking-wider mb-3">Actions</p>

      <button
        onClick={() => postAction('review')}
        disabled={loading !== null}
        className="w-full text-left text-sm px-3 py-2 rounded-lg border border-green-200 bg-green-50 text-green-800 hover:bg-green-100 transition disabled:opacity-50"
      >
        {loading === 'review' ? 'Marking reviewed…' : reviewedAt ? '✓ Mark reviewed again' : '✓ Mark reviewed'}
      </button>

      {currentStatus !== 'escalated' && (
        <button
          onClick={() => postAction('escalate')}
          disabled={loading !== null}
          className="w-full text-left text-sm px-3 py-2 rounded-lg border border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100 transition disabled:opacity-50"
        >
          {loading === 'escalate' ? 'Escalating…' : '⚠ Escalate'}
        </button>
      )}

      {currentStatus !== 'archived' && (
        <button
          onClick={() => postAction('archive')}
          disabled={loading !== null}
          className="w-full text-left text-sm px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 transition disabled:opacity-50"
        >
          {loading === 'archive' ? 'Archiving…' : '⊘ Archive'}
        </button>
      )}

      {feedback && (
        <p className="text-xs text-muted mt-1">{feedback}</p>
      )}
    </div>
  )
}
