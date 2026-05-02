'use client'

/**
 * AdminSignOutButton — calls /api/admin/agent/logout and then navigates
 * to /admin/agent so the layout re-evaluates and shows the login form.
 */

import { useRouter } from 'next/navigation'

export function AdminSignOutButton() {
  const router = useRouter()

  async function handleSignOut() {
    await fetch('/api/admin/agent/logout', { method: 'POST' })
    router.refresh()
  }

  return (
    <button
      onClick={handleSignOut}
      className="text-white/60 hover:text-white text-xs font-medium px-3 py-1.5 border border-white/20 rounded-lg transition hover:border-white/40"
    >
      Sign out
    </button>
  )
}
