/**
 * POST /api/admin/agent/logout
 *
 * Clears the admin auth cookie and returns 200. No body.
 */

import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

const COOKIE_NAME = 'pluggedin_admin_auth'

export async function POST(): Promise<NextResponse> {
  const jar = await cookies()
  jar.set(COOKIE_NAME, '', {
    httpOnly: true,
    sameSite: 'strict',
    secure: process.env['NODE_ENV'] === 'production',
    path: '/admin/agent',
    maxAge: 0,
  })

  return NextResponse.json({ ok: true })
}
