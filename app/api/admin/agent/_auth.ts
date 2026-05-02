/**
 * Admin auth helper — shared by all admin API routes.
 *
 * Cookie: pluggedin_admin_auth
 * Value:  SHA-256(ADMIN_PASSWORD) as hex string
 *
 * Usage in a route:
 *   const err = requireAdmin(request)
 *   if (err) return err
 */

import { createHash, timingSafeEqual } from 'crypto'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

const COOKIE_NAME = 'pluggedin_admin_auth'

/** Derives the expected cookie value from ADMIN_PASSWORD env var. */
export function expectedCookieValue(): string {
  const pwd = process.env['ADMIN_PASSWORD']
  if (!pwd) throw new Error('ADMIN_PASSWORD env var is not set')
  return createHash('sha256').update(pwd).digest('hex')
}

/**
 * Returns null if the admin cookie is valid.
 * Returns a 401 NextResponse if the cookie is absent or mismatched.
 *
 * Comparison is constant-time to mitigate timing attacks.
 */
export async function requireAdmin(): Promise<NextResponse | null> {
  const jar = await cookies()
  const cookieValue = jar.get(COOKIE_NAME)?.value

  if (!cookieValue) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  let expected: string
  try {
    expected = expectedCookieValue()
  } catch {
    return NextResponse.json({ error: 'Server misconfiguration' }, { status: 500 })
  }

  // Constant-time comparison — both buffers must be equal length
  const a = Buffer.from(cookieValue.padEnd(64, '\0'))
  const b = Buffer.from(expected.padEnd(64, '\0'))
  const match = timingSafeEqual(a, b) && cookieValue.length === expected.length

  if (!match) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  return null
}
