/**
 * POST /api/admin/agent/login
 *
 * Accepts { password: string }. If it matches ADMIN_PASSWORD, sets an
 * httpOnly cookie containing SHA-256(password) and returns 200.
 * Returns 401 on mismatch — no body detail to avoid information leakage.
 *
 * Cookie spec:
 *   Name:     pluggedin_admin_auth
 *   Value:    SHA-256(ADMIN_PASSWORD) hex
 *   HttpOnly: true
 *   SameSite: Strict
 *   Secure:   true in production
 *   Path:     /admin/agent
 *   MaxAge:   86400 (24 hours)
 */

import { createHash, timingSafeEqual } from 'crypto'
import { cookies } from 'next/headers'
import { NextRequest, NextResponse } from 'next/server'

const COOKIE_NAME = 'pluggedin_admin_auth'
const COOKIE_MAX_AGE = 60 * 60 * 24 // 24 hours in seconds

interface LoginBody {
  password: string
}

function isLoginBody(v: unknown): v is LoginBody {
  return typeof v === 'object' && v !== null && typeof (v as Record<string, unknown>)['password'] === 'string'
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  if (!isLoginBody(body)) {
    return NextResponse.json({ error: 'Missing password field' }, { status: 400 })
  }

  const adminPassword = process.env['ADMIN_PASSWORD']
  if (!adminPassword) {
    return NextResponse.json({ error: 'Server misconfiguration' }, { status: 500 })
  }

  // Constant-time comparison
  const submitted = Buffer.from(body.password.padEnd(64, '\0'))
  const expected = Buffer.from(adminPassword.padEnd(64, '\0'))
  const match =
    timingSafeEqual(submitted, expected) && body.password.length === adminPassword.length

  if (!match) {
    // Delay to further mitigate timing attacks
    await new Promise((r) => setTimeout(r, 200))
    return new NextResponse(null, { status: 401 })
  }

  const cookieValue = createHash('sha256').update(adminPassword).digest('hex')

  const jar = await cookies()
  jar.set(COOKIE_NAME, cookieValue, {
    httpOnly: true,
    sameSite: 'strict',
    secure: process.env['NODE_ENV'] === 'production',
    path: '/admin/agent',
    maxAge: COOKIE_MAX_AGE,
  })

  return NextResponse.json({ ok: true })
}
