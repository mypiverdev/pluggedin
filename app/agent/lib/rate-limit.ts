/**
 * In-memory per-IP rate limiter.
 *
 * Hashes raw IP addresses with SHA-256 before storing — no raw PII retained.
 * Two independent windows: per-minute and per-day.
 *
 * Limitations (by design for v1):
 * - In-memory only — resets on process restart
 * - Single Next.js process — not suitable for multi-instance deployments
 * - Upgrade to Redis when conversation volume justifies it
 *
 * Defaults (configurable via env vars):
 * - RATE_LIMIT_MESSAGES_PER_MINUTE=10
 * - RATE_LIMIT_MESSAGES_PER_DAY=100
 */

import { createHash } from 'crypto'

const PER_MINUTE_LIMIT = parseInt(
  process.env['RATE_LIMIT_MESSAGES_PER_MINUTE'] ?? '10',
  10,
)
const PER_DAY_LIMIT = parseInt(
  process.env['RATE_LIMIT_MESSAGES_PER_DAY'] ?? '100',
  10,
)

interface WindowEntry {
  count: number
  windowStart: number
}

/** Per-minute counters. Key = IP hash. */
const minuteWindows = new Map<string, WindowEntry>()
/** Per-day counters. Key = IP hash. */
const dayWindows = new Map<string, WindowEntry>()

const MINUTE_MS = 60 * 1000
const DAY_MS = 24 * 60 * 60 * 1000

/**
 * Checks whether the given IP address is within rate limits and increments
 * the counters if allowed.
 *
 * @param rawIp - The client's IP address (raw — will be hashed before storage).
 * @returns `{ allowed: true }` if within limits, or `{ allowed: false, retryAfterMs }`.
 */
export function checkRateLimit(rawIp: string): {
  allowed: boolean
  retryAfterMs?: number
  reason?: string
} {
  const ipHash = hashIp(rawIp)
  const now = Date.now()

  // Per-minute check
  const minuteResult = checkWindow(minuteWindows, ipHash, now, MINUTE_MS, PER_MINUTE_LIMIT)
  if (!minuteResult.allowed) {
    return {
      allowed: false,
      retryAfterMs: minuteResult.retryAfterMs,
      reason: 'per_minute',
    }
  }

  // Per-day check
  const dayResult = checkWindow(dayWindows, ipHash, now, DAY_MS, PER_DAY_LIMIT)
  if (!dayResult.allowed) {
    return {
      allowed: false,
      retryAfterMs: dayResult.retryAfterMs,
      reason: 'per_day',
    }
  }

  // Both checks passed — increment both windows
  incrementWindow(minuteWindows, ipHash, now, MINUTE_MS)
  incrementWindow(dayWindows, ipHash, now, DAY_MS)

  return { allowed: true }
}

// ---------------------------------------------------------------------------
// Internal helpers
// ---------------------------------------------------------------------------

function hashIp(ip: string): string {
  return createHash('sha256').update(ip).digest('hex')
}

function checkWindow(
  map: Map<string, WindowEntry>,
  key: string,
  now: number,
  windowMs: number,
  limit: number,
): { allowed: boolean; retryAfterMs?: number } {
  const entry = map.get(key)

  if (!entry || now - entry.windowStart >= windowMs) {
    // No entry or window expired — would be allowed
    return { allowed: true }
  }

  if (entry.count >= limit) {
    const retryAfterMs = windowMs - (now - entry.windowStart)
    return { allowed: false, retryAfterMs }
  }

  return { allowed: true }
}

function incrementWindow(
  map: Map<string, WindowEntry>,
  key: string,
  now: number,
  windowMs: number,
): void {
  const entry = map.get(key)

  if (!entry || now - entry.windowStart >= windowMs) {
    map.set(key, { count: 1, windowStart: now })
  } else {
    entry.count += 1
  }
}

/**
 * Clears all rate limit state. Used in tests only.
 */
export function resetRateLimits(): void {
  minuteWindows.clear()
  dayWindows.clear()
}
