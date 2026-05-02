'use client'

/**
 * AdminLoginForm — password gate rendered by the admin layout when the
 * auth cookie is absent or invalid.
 *
 * POSTs to /api/admin/agent/login. On success, refreshes the page so
 * the server layout re-evaluates the cookie and passes through to children.
 */

import { useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'

export function AdminLoginForm() {
  const router = useRouter()
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      const res = await fetch('/api/admin/agent/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })

      if (res.ok) {
        router.refresh()
      } else if (res.status === 401) {
        setError('Incorrect password.')
      } else {
        setError('Unexpected error. Please try again.')
      }
    } catch {
      setError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-navy flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        {/* Logo / header */}
        <div className="mb-8 text-center">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded bg-teal flex items-center justify-center">
              <span className="text-navy font-bold text-sm">P</span>
            </div>
            <span className="text-white font-semibold text-lg tracking-tight">PluggedIn</span>
          </div>
          <h1 className="text-white text-xl font-semibold">Agent Admin</h1>
          <p className="text-white/50 text-sm mt-1">Enter your admin password to continue.</p>
        </div>

        {/* Form card */}
        <form
          onSubmit={handleSubmit}
          className="bg-white/5 border border-white/10 rounded-xl p-6 space-y-4"
        >
          <div>
            <label htmlFor="admin-password" className="block text-white/70 text-sm mb-1.5">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
              className="w-full bg-white/10 border border-white/20 rounded-lg px-3.5 py-2.5 text-white placeholder-white/30 text-sm focus:outline-none focus:ring-2 focus:ring-teal focus:border-transparent transition disabled:opacity-50"
              placeholder="••••••••••••"
            />
          </div>

          {error && (
            <p role="alert" className="text-red-400 text-sm">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading || !password}
            className="w-full bg-teal hover:bg-teal/90 text-navy font-semibold rounded-lg px-4 py-2.5 text-sm transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
      </div>
    </div>
  )
}
