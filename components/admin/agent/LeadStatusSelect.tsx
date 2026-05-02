'use client'

/**
 * LeadStatusSelect — inline dropdown to update a lead's follow-up status.
 * PATCHes /api/admin/agent/leads/[id]/status and refreshes on success.
 */

import { useState } from 'react'
import { useRouter } from 'next/navigation'

type FollowUpStatus = 'new' | 'contacted' | 'converted' | 'closed'

interface Props {
  leadId: string
  currentStatus: FollowUpStatus
}

const STATUS_LABELS: Record<FollowUpStatus, string> = {
  new: 'New',
  contacted: 'Contacted',
  converted: 'Converted',
  closed: 'Closed',
}

export function LeadStatusSelect({ leadId, currentStatus }: Props) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  async function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const newStatus = e.target.value as FollowUpStatus
    if (newStatus === currentStatus) return
    setLoading(true)
    try {
      await fetch(`/api/admin/agent/leads/${leadId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      })
      router.refresh()
    } finally {
      setLoading(false)
    }
  }

  return (
    <select
      defaultValue={currentStatus}
      onChange={handleChange}
      disabled={loading}
      className="text-xs border border-slate-200 rounded px-1.5 py-1 bg-white text-slate-700 focus:outline-none focus:ring-1 focus:ring-teal disabled:opacity-50"
    >
      {(Object.keys(STATUS_LABELS) as FollowUpStatus[]).map((s) => (
        <option key={s} value={s}>
          {STATUS_LABELS[s]}
        </option>
      ))}
    </select>
  )
}
