/**
 * renderAgentMarkdown — converts agent response text to safe HTML.
 *
 * Allowlist only:
 *   - Bold: **text**  → <strong>
 *   - Italic: _text_  → <em>
 *   - Inline code: `code` → <code>
 *   - Bullets: lines starting with "- " or "* " → <ul><li>
 *   - Links: [text](url) → <a> with target="_blank" rel="noopener noreferrer"
 *
 * Deny everything else (headings, images, tables, raw HTML, scripts).
 * The agent's output is constrained enough that a simple regex parser suffices.
 */

const SAFE_URL_RE = /^(https?:\/\/|\/)/i

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

/**
 * Process a single non-list line: apply bold, italic, code, link transforms.
 * Input is already HTML-escaped except for allowed formatting.
 */
function processInline(raw: string): string {
  // Escape HTML first
  let text = escapeHtml(raw)

  // Links: [text](url) — only allow http://, https://, or relative /
  text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_match, label, url) => {
    const decoded = url.replace(/&amp;/g, '&').replace(/&quot;/g, '"')
    if (!SAFE_URL_RE.test(decoded)) return escapeHtml(label)
    const safeUrl = escapeHtml(decoded)
    const safeLabel = escapeHtml(label)
    return `<a href="${safeUrl}" target="_blank" rel="noopener noreferrer" class="text-navy hover:text-teal underline underline-offset-2 transition-colors">${safeLabel}</a>`
  })

  // Bold: **text** (greedy-safe, non-nested)
  text = text.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')

  // Italic: _text_ (word-boundary safe — not inside words)
  text = text.replace(/(?<!\w)_([^_]+)_(?!\w)/g, '<em>$1</em>')

  // Inline code: `code`
  text = text.replace(/`([^`]+)`/g, '<code class="bg-slate-100 text-navy px-1 py-0.5 rounded text-sm font-mono">$1</code>')

  return text
}

/**
 * Parse the agent's response text into safe HTML.
 * Returns an HTML string suitable for dangerouslySetInnerHTML (after this transform).
 *
 * Note: the function name is "renderAgentMarkdown" because it produces the
 * final HTML the component will use via dangerouslySetInnerHTML={{ __html: ... }}.
 */
export function renderAgentMarkdown(text: string): string {
  if (!text) return ''

  const lines = text.split('\n')
  const output: string[] = []
  let inList = false

  for (const rawLine of lines) {
    const trimmed = rawLine.trim()

    // Bullet list items: "- " or "* "
    if (/^[-*] /.test(trimmed)) {
      if (!inList) {
        output.push('<ul class="list-disc list-inside space-y-1 my-2 pl-1">')
        inList = true
      }
      const itemText = trimmed.slice(2)
      output.push(`<li>${processInline(itemText)}</li>`)
      continue
    }

    // Close list if we were in one
    if (inList) {
      output.push('</ul>')
      inList = false
    }

    // Empty line → paragraph break (skip rendering blank)
    if (trimmed === '') {
      output.push('<br />')
      continue
    }

    // Normal paragraph line
    output.push(`<p class="mb-1">${processInline(trimmed)}</p>`)
  }

  // Close any open list
  if (inList) {
    output.push('</ul>')
  }

  return output.join('')
}
