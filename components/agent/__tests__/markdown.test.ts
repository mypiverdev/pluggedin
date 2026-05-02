/**
 * Tests for renderAgentMarkdown — the agent response markdown parser.
 *
 * Runs in node environment (no DOM needed — pure string → HTML conversion).
 */

import { describe, it, expect } from 'vitest'
import { renderAgentMarkdown } from '../markdown'

describe('renderAgentMarkdown', () => {
  // -------------------------------------------------------------------------
  // Allowlist: things that SHOULD be transformed
  // -------------------------------------------------------------------------

  it('renders bold text', () => {
    const html = renderAgentMarkdown('Hello **world**.')
    expect(html).toContain('<strong>world</strong>')
  })

  it('renders italic text', () => {
    const html = renderAgentMarkdown('Hello _world_.')
    expect(html).toContain('<em>world</em>')
  })

  it('renders inline code', () => {
    const html = renderAgentMarkdown('Use `npm install`.')
    expect(html).toContain('<code')
    expect(html).toContain('npm install')
  })

  it('renders unordered list items (- prefix)', () => {
    const html = renderAgentMarkdown('- Item one\n- Item two')
    expect(html).toContain('<ul')
    expect(html).toContain('<li>')
    expect(html).toContain('Item one')
    expect(html).toContain('Item two')
  })

  it('renders unordered list items (* prefix)', () => {
    const html = renderAgentMarkdown('* First\n* Second')
    expect(html).toContain('<ul')
    expect(html).toContain('<li>')
    expect(html).toContain('First')
  })

  it('renders https links with rel=noopener', () => {
    const html = renderAgentMarkdown('[Visit us](https://plugedin.ai)')
    expect(html).toContain('<a ')
    expect(html).toContain('href=')
    expect(html).toContain('plugedin.ai')
    expect(html).toContain('noopener')
    expect(html).toContain('_blank')
  })

  it('renders relative links (starting with /)', () => {
    const html = renderAgentMarkdown('[Privacy Policy](/privacy)')
    expect(html).toContain('<a ')
    expect(html).toContain('/privacy')
  })

  // -------------------------------------------------------------------------
  // Denylist: things that must NOT be rendered
  // -------------------------------------------------------------------------

  it('does NOT render script tags (strips to plain text)', () => {
    const html = renderAgentMarkdown('<script>alert("xss")</script>')
    expect(html).not.toContain('<script>')
    expect(html).not.toContain('</script>')
    // The content should be escaped
    expect(html).toContain('&lt;script&gt;')
  })

  it('does NOT render img tags', () => {
    const html = renderAgentMarkdown('<img src="x" onerror="alert(1)" />')
    expect(html).not.toContain('<img')
    expect(html).toContain('&lt;img')
  })

  it('does NOT render headings (# syntax treated as plain text)', () => {
    const html = renderAgentMarkdown('# Heading One\n## Heading Two')
    // Headings should not produce <h1>/<h2> tags
    expect(html).not.toContain('<h1')
    expect(html).not.toContain('<h2')
  })

  it('does NOT allow javascript: URLs in links', () => {
    const html = renderAgentMarkdown('[Click me](javascript:alert(1))')
    // The URL should not be rendered as a live href
    expect(html).not.toContain('javascript:')
    // Should fall back to the label text
    expect(html).toContain('Click me')
  })

  it('does NOT allow data: URLs in links', () => {
    const html = renderAgentMarkdown('[evil](data:text/html,<script>alert(1)</script>)')
    expect(html).not.toContain('data:text/html')
  })

  it('escapes raw HTML angle brackets', () => {
    const html = renderAgentMarkdown('The type is <string> in TypeScript.')
    expect(html).toContain('&lt;string&gt;')
    expect(html).not.toContain('<string>')
  })

  // -------------------------------------------------------------------------
  // Edge cases
  // -------------------------------------------------------------------------

  it('returns empty string for empty input', () => {
    expect(renderAgentMarkdown('')).toBe('')
  })

  it('handles plain text with no markdown', () => {
    const html = renderAgentMarkdown('Just plain text here.')
    expect(html).toContain('Just plain text here.')
    // No spurious tags
    expect(html).not.toContain('<ul')
    expect(html).not.toContain('<em')
  })

  it('does not double-escape ampersands', () => {
    const html = renderAgentMarkdown('Sales & Marketing')
    expect(html).toContain('Sales &amp; Marketing')
    // Should not become &amp;amp;
    expect(html).not.toContain('&amp;amp;')
  })
})
