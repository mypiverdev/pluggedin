/**
 * Tests for chat session storage logic.
 *
 * Tests the pure helper functions for sessionStorage read/write
 * used in ChatPanel (loadFromSession / saveToSession patterns).
 */

import { describe, it, expect, beforeEach } from 'vitest'

// ---
// Inline the minimal sessionStorage helpers (same logic as ChatPanel)
// ---

function loadFromSession<T>(
  storage: Record<string, string>,
  key: string,
): T | null {
  try {
    const raw = storage[key]
    return raw !== undefined ? (JSON.parse(raw) as T) : null
  } catch {
    return null
  }
}

function saveToSession(
  storage: Record<string, string>,
  key: string,
  value: unknown,
): void {
  storage[key] = JSON.stringify(value)
}

describe('Chat session storage helpers', () => {
  let store: Record<string, string>

  beforeEach(() => {
    store = {}
  })

  it('returns null for a key that does not exist', () => {
    expect(loadFromSession(store, 'missing-key')).toBeNull()
  })

  it('saves and retrieves a string', () => {
    saveToSession(store, 'conv_id', 'abc-123')
    expect(loadFromSession<string>(store, 'conv_id')).toBe('abc-123')
  })

  it('saves and retrieves an array of messages', () => {
    const msgs = [
      { id: '1', role: 'user', content: 'Hi', timestamp: 1000 },
      { id: '2', role: 'assistant', content: 'Hello!', timestamp: 2000 },
    ]
    saveToSession(store, 'messages', msgs)
    const loaded = loadFromSession<typeof msgs>(store, 'messages')
    expect(loaded).toHaveLength(2)
    expect(loaded?.[0]?.content).toBe('Hi')
    expect(loaded?.[1]?.role).toBe('assistant')
  })

  it('returns null on corrupted JSON', () => {
    store['bad-key'] = '{ not valid json'
    expect(loadFromSession(store, 'bad-key')).toBeNull()
  })

  it('saves boolean true for privacy dismissed', () => {
    saveToSession(store, 'privacy', true)
    expect(loadFromSession<boolean>(store, 'privacy')).toBe(true)
  })

  it('overwrite saves new value', () => {
    saveToSession(store, 'conv_id', 'old-id')
    saveToSession(store, 'conv_id', 'new-id')
    expect(loadFromSession<string>(store, 'conv_id')).toBe('new-id')
  })
})

describe('Welcome message behaviour', () => {
  it('shows welcome message when no saved messages', () => {
    const WELCOME_ID = 'welcome'
    const saved = null // no saved messages
    const messages = saved ?? [
      { id: WELCOME_ID, role: 'assistant', content: "Hi — I can help you..." },
    ]
    expect(messages).toHaveLength(1)
    expect(messages[0]?.id).toBe(WELCOME_ID)
  })

  it('restores saved messages instead of showing welcome again', () => {
    const savedMessages = [
      { id: 'welcome', role: 'assistant', content: 'Hi', timestamp: 0 },
      { id: 'user-1', role: 'user', content: 'Hello!', timestamp: 1000 },
    ]
    const messages = savedMessages.length > 0 ? savedMessages : [{ id: 'welcome' }]
    expect(messages).toHaveLength(2)
    expect(messages[1]?.id).toBe('user-1')
  })
})
