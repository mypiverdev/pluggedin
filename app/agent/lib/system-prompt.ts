/**
 * System prompt assembly for the PluggedIn Advisory agent.
 *
 * Reads the prompt template from `app/agent/config/system-prompt.md`,
 * injects the knowledge base, tool definitions, and conversation examples,
 * then caches the assembled string at module load.
 *
 * The config files use a code-fence convention — the actual prompt content
 * sits between triple-backtick markers. Only the inner content is extracted.
 */

import fs from 'fs'
import path from 'path'
import { getKnowledgeBase } from './knowledge-base'

const PROJECT_ROOT = path.resolve(process.cwd())
const CONFIG_DIR = path.join(PROJECT_ROOT, 'app/agent/config')

/**
 * Reads a config file and extracts the content between the first pair of
 * triple-backtick fences (```). If no fence is found, returns the full file
 * content minus any leading markdown headings.
 */
function extractPromptContent(filePath: string): string {
  let raw: string
  try {
    raw = fs.readFileSync(filePath, 'utf8')
  } catch (err) {
    throw new Error(`[system-prompt] Cannot read ${filePath}: ${String(err)}`)
  }

  // Find the first ```...``` block and extract its contents
  const fenceMatch = raw.match(/```[^\n]*\n([\s\S]*?)```/)
  if (fenceMatch && fenceMatch[1]) {
    return fenceMatch[1].trim()
  }

  // No fence found — strip the markdown wrapper and return the body
  return raw
    .replace(/^#.*\n/, '') // remove h1 title
    .replace(/^>.*\n/gm, '') // remove blockquotes
    .trim()
}

/**
 * For non-fenced files (tool-definitions.md, conversation-examples.md),
 * read the entire file content to be injected verbatim. This preserves
 * headings and structure the agent uses for pattern matching.
 */
function readFullContent(filePath: string): string {
  try {
    return fs.readFileSync(filePath, 'utf8').trim()
  } catch (err) {
    throw new Error(`[system-prompt] Cannot read ${filePath}: ${String(err)}`)
  }
}

// ---------------------------------------------------------------------------
// Assembly
// ---------------------------------------------------------------------------

function buildSystemPrompt(): string {
  const templatePath = path.join(CONFIG_DIR, 'system-prompt.md')
  const toolDefsPath = path.join(CONFIG_DIR, 'tool-definitions.md')
  const examplesPath = path.join(CONFIG_DIR, 'conversation-examples.md')

  let template = extractPromptContent(templatePath)
  const toolDefs = readFullContent(toolDefsPath)
  const examples = readFullContent(examplesPath)
  const knowledgeBase = getKnowledgeBase()

  template = template.replace('{KNOWLEDGE_BASE}', knowledgeBase)
  template = template.replace('{TOOL_DEFINITIONS}', toolDefs)
  template = template.replace('{EXAMPLES}', examples)

  return template
}

// ---------------------------------------------------------------------------
// Cached singleton
// ---------------------------------------------------------------------------

let _cache: string | null = null

/**
 * Returns the fully assembled system prompt string.
 *
 * Assembles on first call, then caches until process restart.
 * Inject tokens are replaced with live content from the knowledge base,
 * tool definitions, and conversation examples.
 *
 * @throws If any required config file cannot be read.
 */
export function assembleSystemPrompt(): string {
  if (_cache === null) {
    _cache = buildSystemPrompt()
  }
  return _cache
}
