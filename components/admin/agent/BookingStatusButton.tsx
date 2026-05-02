'use client'

/**
 * BookingStatusButton — confirms or cancels a booking via PATCH.
 * Refreshes the page on success.
 */

import { useState } from 'react'
import { useRouter } from 'next/navigation'

interface Props {
  bookingId: string
  newStatus: 'confirmed' | 'cancelled'
  label: string
  className?: string
}

export function BookingStatusButton({ bookingId, newStatus, label, className = '' }: Props) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  async function handleClick() {
    setLoading(true)
    try {
      await fetch(`/api/admin/agent/bookings/${bookingId}/status`, {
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
    <button
      onClick={handleClick}
      disabled={loading}
      className={`text-xs px-2 py-1 rounded font-medium transition disabled:opacity-50 ${className}`}
    >
      {loading ? '…' : label}
    </button>
  )
}
