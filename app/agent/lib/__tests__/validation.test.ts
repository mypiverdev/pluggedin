/**
 * Tests for Zod validation schemas.
 *
 * Focuses on booking time validation (the most business-logic-heavy piece)
 * and basic field validation for leads and escalations.
 */

import { describe, it, expect } from 'vitest'
import { leadInputSchema, bookingInputSchema, escalationInputSchema, chatRequestSchema } from '../validation'

// A well-formed future business-hour time (Monday 2026-05-11 10:00 AM Eastern)
const VALID_TIME = '2026-05-11T10:00:00-04:00'
// A past time
const PAST_TIME = '2020-01-01T10:00:00-05:00'
// A weekend time
const WEEKEND_TIME = '2026-05-09T10:00:00-04:00' // Saturday
// Before 9 AM
const TOO_EARLY_TIME = '2026-05-11T08:00:00-04:00'
// After 4:30 PM
const TOO_LATE_TIME = '2026-05-11T17:00:00-04:00'

describe('leadInputSchema', () => {
  it('validates a complete lead', () => {
    const result = leadInputSchema.safeParse({
      name: 'Sarah Chen',
      email: 'sarah@example.com',
      situation: 'We need fractional CFO support.',
      company: 'Acme',
      role: 'VP Finance',
      audience: 'growing',
    })
    expect(result.success).toBe(true)
  })

  it('validates a minimal lead (no optional fields)', () => {
    const result = leadInputSchema.safeParse({
      name: 'Jane',
      email: 'jane@example.com',
      situation: 'Exploring options.',
    })
    expect(result.success).toBe(true)
  })

  it('rejects an invalid email', () => {
    const result = leadInputSchema.safeParse({
      name: 'Jane',
      email: 'not-an-email',
      situation: 'test',
    })
    expect(result.success).toBe(false)
  })

  it('rejects an invalid audience value', () => {
    const result = leadInputSchema.safeParse({
      name: 'Jane',
      email: 'jane@example.com',
      situation: 'test',
      audience: 'invalid_segment',
    })
    expect(result.success).toBe(false)
  })

  it('rejects empty name', () => {
    const result = leadInputSchema.safeParse({
      name: '',
      email: 'jane@example.com',
      situation: 'test',
    })
    expect(result.success).toBe(false)
  })
})

describe('bookingInputSchema — time validation', () => {
  it('accepts valid future business-hours time', () => {
    const result = bookingInputSchema.safeParse({
      name: 'Marcus',
      email: 'marcus@co.com',
      audience: 'growing',
      situation: 'Need help with Series A prep.',
      proposed_time_1: VALID_TIME,
    })
    expect(result.success).toBe(true)
  })

  it('rejects past time', () => {
    const result = bookingInputSchema.safeParse({
      name: 'Marcus',
      email: 'marcus@co.com',
      audience: 'growing',
      situation: 'test',
      proposed_time_1: PAST_TIME,
    })
    expect(result.success).toBe(false)
  })

  it('rejects weekend time', () => {
    const result = bookingInputSchema.safeParse({
      name: 'Marcus',
      email: 'marcus@co.com',
      audience: 'growing',
      situation: 'test',
      proposed_time_1: WEEKEND_TIME,
    })
    expect(result.success).toBe(false)
  })

  it('rejects time before 9am', () => {
    const result = bookingInputSchema.safeParse({
      name: 'Marcus',
      email: 'marcus@co.com',
      audience: 'growing',
      situation: 'test',
      proposed_time_1: TOO_EARLY_TIME,
    })
    expect(result.success).toBe(false)
  })

  it('rejects time after 4:30pm', () => {
    const result = bookingInputSchema.safeParse({
      name: 'Marcus',
      email: 'marcus@co.com',
      audience: 'growing',
      situation: 'test',
      proposed_time_1: TOO_LATE_TIME,
    })
    expect(result.success).toBe(false)
  })

  it('rejects a time without timezone offset', () => {
    const result = bookingInputSchema.safeParse({
      name: 'Marcus',
      email: 'marcus@co.com',
      audience: 'growing',
      situation: 'test',
      proposed_time_1: '2026-05-11T10:00:00', // no offset
    })
    expect(result.success).toBe(false)
  })

  it('accepts up to three optional proposed times', () => {
    const result = bookingInputSchema.safeParse({
      name: 'Marcus',
      email: 'marcus@co.com',
      audience: 'growing',
      situation: 'test',
      proposed_time_1: VALID_TIME,
      proposed_time_2: '2026-05-12T14:00:00-04:00',
      proposed_time_3: '2026-05-13T09:00:00-04:00',
    })
    expect(result.success).toBe(true)
  })
})

describe('escalationInputSchema', () => {
  it('validates a complete escalation', () => {
    const result = escalationInputSchema.safeParse({
      reason: 'sensitive_situation',
      conversation_summary: 'User mentioned a regulatory investigation.',
      urgency: 'urgent',
      user_email: 'ceo@bank.com',
      user_name: 'Patricia',
    })
    expect(result.success).toBe(true)
  })

  it('defaults urgency to normal when not provided', () => {
    const result = escalationInputSchema.safeParse({
      reason: 'out_of_scope',
      conversation_summary: 'User asked about the weather.',
    })
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.urgency).toBe('normal')
    }
  })

  it('rejects invalid reason', () => {
    const result = escalationInputSchema.safeParse({
      reason: 'not_a_valid_reason',
      conversation_summary: 'test',
    })
    expect(result.success).toBe(false)
  })
})

describe('chatRequestSchema', () => {
  it('accepts valid request', () => {
    const result = chatRequestSchema.safeParse({
      conversation_id: null,
      message: 'What does PluggedIn Advisory do?',
    })
    expect(result.success).toBe(true)
  })

  it('rejects whitespace-only message', () => {
    const result = chatRequestSchema.safeParse({
      conversation_id: null,
      message: '   ',
    })
    expect(result.success).toBe(false)
  })

  it('rejects message over 1000 chars', () => {
    const result = chatRequestSchema.safeParse({
      conversation_id: null,
      message: 'a'.repeat(1001),
    })
    expect(result.success).toBe(false)
  })

  it('accepts message at exactly 1000 chars', () => {
    const result = chatRequestSchema.safeParse({
      conversation_id: null,
      message: 'a'.repeat(1000),
    })
    expect(result.success).toBe(true)
  })
})
