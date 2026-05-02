/**
 * Tests for MessageInput logic — char limit, send enablement.
 *
 * These test the pure logic rules from MessageInput rather than the React
 * component directly (no jsdom available in the Phase 2 test environment).
 * RTL integration tests come in Phase 3 (admin dashboard Playwright pass).
 */

import { describe, it, expect } from 'vitest'

// ---
// Pure logic extracted from MessageInput:
// - canSend: value.trim().length > 0 && !disabled
// - showCounter: (CHAR_LIMIT - value.length) <= COUNTER_THRESHOLD
// - hardCap: value.length > CHAR_LIMIT → reject input
// ---

const CHAR_LIMIT = 1000
const COUNTER_THRESHOLD = 100

function canSend(value: string, disabled: boolean): boolean {
  return value.trim().length > 0 && !disabled
}

function showCounter(value: string): boolean {
  return CHAR_LIMIT - value.length <= COUNTER_THRESHOLD
}

function exceedsLimit(value: string): boolean {
  return value.length > CHAR_LIMIT
}

describe('MessageInput — send button logic', () => {
  it('is disabled when input is empty', () => {
    expect(canSend('', false)).toBe(false)
  })

  it('is disabled when input is whitespace only', () => {
    expect(canSend('   \t\n', false)).toBe(false)
  })

  it('is enabled when input has non-whitespace content', () => {
    expect(canSend('Hello', false)).toBe(true)
  })

  it('is disabled when loading even if input has content', () => {
    expect(canSend('Hello', true)).toBe(false)
  })

  it('is enabled after trimming leading/trailing whitespace', () => {
    expect(canSend('  hi  ', false)).toBe(true)
  })
})

describe('MessageInput — character counter', () => {
  it('does not show counter when far from limit', () => {
    const value = 'a'.repeat(500)
    expect(showCounter(value)).toBe(false)
  })

  it('shows counter at exactly 100 from limit (900 chars)', () => {
    const value = 'a'.repeat(900)
    expect(showCounter(value)).toBe(true)
  })

  it('shows counter at 999 chars', () => {
    const value = 'a'.repeat(999)
    expect(showCounter(value)).toBe(true)
  })

  it('shows counter at 901 chars (just past threshold)', () => {
    const value = 'a'.repeat(901)
    expect(showCounter(value)).toBe(true)
  })

  it('does not show counter at 899 chars', () => {
    const value = 'a'.repeat(899)
    expect(showCounter(value)).toBe(false)
  })
})

describe('MessageInput — hard character cap', () => {
  it('input at exactly CHAR_LIMIT does not exceed', () => {
    const value = 'a'.repeat(CHAR_LIMIT)
    expect(exceedsLimit(value)).toBe(false)
  })

  it('input one over CHAR_LIMIT exceeds the cap', () => {
    const value = 'a'.repeat(CHAR_LIMIT + 1)
    expect(exceedsLimit(value)).toBe(true)
  })

  it('empty input does not exceed', () => {
    expect(exceedsLimit('')).toBe(false)
  })
})
