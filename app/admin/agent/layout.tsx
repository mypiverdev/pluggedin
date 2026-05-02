/**
 * Admin agent layout — auth gate for all /admin/agent/* routes.
 *
 * Reads the pluggedin_admin_auth cookie. If absent or mismatched against
 * SHA-256(ADMIN_PASSWORD), renders the login form in place of children.
 * This is a Server Component — no redirect; layout itself either passes
 * through or renders the login form.
 */

import { cookies } from 'next/headers'
import { createHash, timingSafeEqual } from 'crypto'
import { AdminLoginForm } from '@/components/admin/agent/AdminLoginForm'
import { AdminSignOutButton } from '@/components/admin/agent/AdminSignOutButton'

const COOKIE_NAME = 'pluggedin_admin_auth'

async function isAuthenticated(): Promise<boolean> {
  const adminPassword = process.env['ADMIN_PASSWORD']
  if (!adminPassword) return false

  const jar = await cookies()
  const cookieValue = jar.get(COOKIE_NAME)?.value
  if (!cookieValue) return false

  const expected = createHash('sha256').update(adminPassword).digest('hex')

  const a = Buffer.from(cookieValue.padEnd(64, '\0'))
  const b = Buffer.from(expected.padEnd(64, '\0'))
  return timingSafeEqual(a, b) && cookieValue.length === expected.length
}

export default async function AdminAgentLayout({ children }: { children: React.ReactNode }) {
  const authed = await isAuthenticated()

  if (!authed) {
    return <AdminLoginForm />
  }

  return (
    <div className="min-h-screen bg-off">
      {/* Top chrome */}
      <header className="bg-navy border-b border-white/10 sticky top-0 z-20">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded bg-teal flex items-center justify-center flex-shrink-0">
              <span className="text-navy font-bold text-xs">P</span>
            </div>
            <span className="text-white font-semibold text-sm tracking-tight hidden sm:block">
              PluggedIn Agent Admin
            </span>
            <span className="text-white font-semibold text-sm tracking-tight sm:hidden">Admin</span>
          </div>
          <AdminSignOutButton />
        </div>
      </header>

      {/* Page content */}
      <main className="max-w-screen-xl mx-auto px-4 sm:px-6 py-6">{children}</main>
    </div>
  )
}
