/**
 * Tests for the in-memory rate limiter.
 */

import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest'

// We need to control time for rate limit tests.
// We must reset the module state between tests via the exported resetRateLimits().

describe('rate-limit', () => {
  let checkRateLimit: (ip: string) => { allowed: boolean; retryAfterMs?: number; reason?: string }
  let resetRateLimits: () => void

  beforeEach(async () => {
    vi.resetModules()
    const mod = await import('../rate-limit')
    checkRateLimit = mod.checkRateLimit
    resetRateLimits = mod.resetRateLimits
  })

  afterEach(() => {
    resetRateLimits()
    vi.restoreAllMocks()
  })

  it('allows the first request from a new IP', () => {
    const result = checkRateLimit('192.168.1.1')
    expect(result.allowed).toBe(true)
  })

  it('blocks after per-minute limit is exceeded', () => {
    // Default limit is 10/min. With vi.resetModules we get defaults from env.
    // Override by setting env var before reimporting (not easily doable here).
    // Instead, fire 11 requests and expect the 11th to be blocked.
    for (let i = 0; i < 10; i++) {
      const r = checkRateLimit('1.2.3.4')
      expect(r.allowed).toBe(true)
    }
    const r = checkRateLimit('1.2.3.4')
    expect(r.allowed).toBe(false)
    expect(r.reason).toBe('per_minute')
    expect(r.retryAfterMs).toBeGreaterThan(0)
  })

  it('allows a different IP independently', () => {
    for (let i = 0; i < 10; i++) {
      checkRateLimit('1.2.3.4')
    }
    // Different IP should still be allowed
    const r = checkRateLimit('5.6.7.8')
    expect(r.allowed).toBe(true)
  })

  it('resets after reset is called', () => {
    for (let i = 0; i < 10; i++) {
      checkRateLimit('1.2.3.4')
    }
    expect(checkRateLimit('1.2.3.4').allowed).toBe(false)

    resetRateLimits()

    expect(checkRateLimit('1.2.3.4').allowed).toBe(true)
  })

  it('hashes the IP (same IP increments the same counter)', () => {
    for (let i = 0; i < 10; i++) {
      checkRateLimit('10.0.0.1')
    }
    // Calling with the same IP again should be blocked
    expect(checkRateLimit('10.0.0.1').allowed).toBe(false)
  })
})
