/**
 * Tests for tool parsing and execution logic.
 */

import { describe, it, expect } from 'vitest'
import { parseToolBlocks, stripToolBlocks } from '../tools'

describe('parseToolBlocks', () => {
  it('parses a single valid tool block', () => {
    const text = `Some intro text.
[TOOL: capture_lead]
{
  "name": "Sarah Chen",
  "email": "sarah@example.com",
  "situation": "Scaling issues"
}
[/TOOL]
Some closing text.`

    const blocks = parseToolBlocks(text)
    expect(blocks).toHaveLength(1)
    expect(blocks[0]?.name).toBe('capture_lead')
    expect((blocks[0]?.payload as Record<string, string>)['name']).toBe('Sarah Chen')
    expect((blocks[0]?.payload as Record<string, string>)['email']).toBe('sarah@example.com')
  })

  it('returns empty array when no tool blocks present', () => {
    const text = 'This is a normal response with no tools.'
    expect(parseToolBlocks(text)).toHaveLength(0)
  })

  it('parses multiple tool blocks (one per response is the rule, but parser handles multiple)', () => {
    const text = `
[TOOL: capture_lead]
{"name":"Alice","email":"alice@x.com","situation":"test"}
[/TOOL]
Some text.
[TOOL: book_discovery_call]
{"name":"Bob","email":"bob@x.com","audience":"growing","situation":"stuff","proposed_time_1":"2030-01-10T10:00:00-05:00"}
[/TOOL]`

    const blocks = parseToolBlocks(text)
    expect(blocks).toHaveLength(2)
    expect(blocks[0]?.name).toBe('capture_lead')
    expect(blocks[1]?.name).toBe('book_discovery_call')
  })

  it('returns null payload for invalid JSON', () => {
    const text = `[TOOL: capture_lead]
not valid json
[/TOOL]`
    const blocks = parseToolBlocks(text)
    expect(blocks).toHaveLength(1)
    expect(blocks[0]?.payload).toBeNull()
  })

  it('handles the escalate_to_human tool', () => {
    const text = `[TOOL: escalate_to_human]
{
  "reason": "sensitive_situation",
  "conversation_summary": "User mentioned a regulatory issue.",
  "urgency": "urgent"
}
[/TOOL]`
    const blocks = parseToolBlocks(text)
    expect(blocks).toHaveLength(1)
    expect(blocks[0]?.name).toBe('escalate_to_human')
    expect((blocks[0]?.payload as Record<string, string>)['reason']).toBe('sensitive_situation')
  })
})

describe('stripToolBlocks', () => {
  it('removes a tool block from response text', () => {
    const text = `Here is my answer.
[TOOL: capture_lead]
{"name":"X","email":"x@x.com","situation":"test"}
[/TOOL]
And this is after.`

    const stripped = stripToolBlocks(text)
    expect(stripped).not.toContain('[TOOL:')
    expect(stripped).not.toContain('[/TOOL]')
    expect(stripped).toContain('Here is my answer.')
    expect(stripped).toContain('And this is after.')
  })

  it('returns original text unchanged when no blocks present', () => {
    const text = 'Normal response with no tool blocks.'
    expect(stripToolBlocks(text)).toBe(text)
  })

  it('removes multiple blocks', () => {
    const text = `A\n[TOOL: t1]\n{}\n[/TOOL]\nB\n[TOOL: t2]\n{}\n[/TOOL]\nC`
    const stripped = stripToolBlocks(text)
    expect(stripped).not.toContain('[TOOL:')
    expect(stripped).not.toContain('[/TOOL]')
    expect(stripped).toContain('A')
    expect(stripped).toContain('B')
    expect(stripped).toContain('C')
  })
})
