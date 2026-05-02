/**
 * Knowledge base loader for the PluggedIn Advisory agent.
 *
 * Reads from content files in `content/agent-kb/` (copies of the marketing
 * site content specs) and from `content/insights/*.mdx` (published articles).
 *
 * Applies transformation rules to strip implementation-specific markup and
 * keep only user-facing prose, FAQ, and pricing information.
 *
 * The assembled knowledge base string is cached at module load (static between
 * deploys). Export getKnowledgeBase() and getKnowledgeBaseStats() only.
 */

import fs from 'fs'
import path from 'path'

// ---------------------------------------------------------------------------
// Transformation helpers
// ---------------------------------------------------------------------------

/**
 * Strips markdown frontmatter (--- blocks at the top of a file).
 */
function stripFrontmatter(content: string): string {
  return content.replace(/^---[\s\S]*?---\n?/m, '')
}

/**
 * Strips TypeScript/JSX code blocks (triple-backtick blocks that begin with
 * ```ts, ```tsx, or ```typescript). These are component specs, not user content.
 * Plain ``` blocks without a language tag are left alone in case they contain
 * non-code formatting.
 */
function stripCodeBlocks(content: string): string {
  return content.replace(/```(?:ts|tsx|typescript)[^\n]*\n[\s\S]*?```/g, '')
}

/**
 * Strips **Route:** lines (implementation metadata, not user content).
 */
function stripRouteLines(content: string): string {
  return content.replace(/^\*\*Route:\*\*.*$/gm, '')
}

/**
 * Strips **Component:** lines and the component reference that follows.
 */
function stripComponentLines(content: string): string {
  return content.replace(/^\*\*Component:\*\*.*$/gm, '')
}

/**
 * Strips **Background:** lines (design spec noise).
 */
function stripBackgroundLines(content: string): string {
  return content.replace(/^\*\*Background:\*\*.*$/gm, '')
}

/**
 * Strips heading-level section markers like "## Section 1 — Hero" since
 * these refer to UI layout sections, not knowledge categories. Keeps the
 * content under them.
 */
function stripSectionNumberedHeadings(content: string): string {
  return content.replace(/^#{1,3} Section \d+.*$/gm, '')
}

/**
 * Collapses 3+ consecutive blank lines to 2. Keeps the result clean.
 */
function collapseBlankLines(content: string): string {
  return content.replace(/\n{3,}/g, '\n\n')
}

/**
 * Strips MDX import/export lines from .mdx insight articles.
 * e.g. `import X from '...'` and `export const metadata = ...`
 */
function stripMdxBoilerplate(content: string): string {
  // Remove import statements
  let out = content.replace(/^import\s+.*$/gm, '')
  // Remove export const/let/function lines (single-line exports)
  out = out.replace(/^export\s+(const|let|function|default)\s+.*$/gm, '')
  // Remove multi-line export const blocks (e.g. export const metadata = { ... })
  out = out.replace(/^export\s+const\s+\w+\s*=\s*\{[\s\S]*?\n\}/gm, '')
  return out
}

/**
 * Applies all transformation rules to a markdown/MDX file's content.
 * Returns cleaned prose suitable for injection into the system prompt.
 */
function transformContent(raw: string, isMdx = false): string {
  let content = raw

  if (isMdx) {
    content = stripMdxBoilerplate(content)
  }

  content = stripFrontmatter(content)
  content = stripCodeBlocks(content)
  content = stripRouteLines(content)
  content = stripComponentLines(content)
  content = stripBackgroundLines(content)
  content = stripSectionNumberedHeadings(content)
  content = collapseBlankLines(content)

  return content.trim()
}

// ---------------------------------------------------------------------------
// File reading helpers
// ---------------------------------------------------------------------------

const PROJECT_ROOT = path.resolve(process.cwd())

function readKbDir(relativeDir: string, extensions: string[]): string[] {
  const fullDir = path.join(PROJECT_ROOT, relativeDir)
  try {
    const files = fs.readdirSync(fullDir).filter((f) => extensions.some((ext) => f.endsWith(ext)))
    files.sort() // lexicographic order = numeric prefix order
    return files.map((f) => path.join(fullDir, f))
  } catch (err) {
    console.warn(`[knowledge-base] Could not read directory ${relativeDir}:`, err)
    return []
  }
}

function readAndTransform(filePath: string): string {
  try {
    const raw = fs.readFileSync(filePath, 'utf8')
    const isMdx = filePath.endsWith('.mdx')
    return transformContent(raw, isMdx)
  } catch (err) {
    console.warn(`[knowledge-base] Could not read ${filePath}:`, err)
    return ''
  }
}

// ---------------------------------------------------------------------------
// Knowledge base assembly
// ---------------------------------------------------------------------------

function wrap(sectionName: string, content: string): string {
  if (!content.trim()) return ''
  return `=== ${sectionName} ===\n\n${content}\n`
}

/**
 * Assembles the full knowledge base string from content source files.
 *
 * Assembly order follows knowledge-base-schema.md:
 * 1. Firm foundation (about + home)
 * 2. AI principles
 * 3. Services overview
 * 4. Office of the CFO
 * 5. Office of the CIO
 * 6. Strategy & Transformation
 * 7. Audiences overview
 * 8. For Enterprises
 * 9. For Growing Businesses
 * 10. For Funded Businesses
 * 11. For AI-Empowered Builders
 * 12. Contact & contact policy
 * 13. Published insights (if INCLUDE_INSIGHTS_IN_KB=true)
 */
function assembleKnowledgeBase(): string {
  const sections: string[] = []

  // 1 — Firm foundation (about.md + home.md)
  const about = readAndTransform(
    path.join(PROJECT_ROOT, 'content/agent-kb/pages/02-about.md'),
  )
  const home = readAndTransform(
    path.join(PROJECT_ROOT, 'content/agent-kb/pages/01-home.md'),
  )
  sections.push(wrap('FIRM FOUNDATION', [about, home].filter(Boolean).join('\n\n')))

  // 2 — AI principles
  const aiPrinciples = readAndTransform(
    path.join(PROJECT_ROOT, 'content/agent-kb/pages/03-ai-principles.md'),
  )
  sections.push(wrap('AI PRINCIPLES', aiPrinciples))

  // 3 — Services overview
  const servicesHub = readAndTransform(
    path.join(PROJECT_ROOT, 'content/agent-kb/pages/04-services-hub.md'),
  )
  sections.push(wrap('SERVICES: OVERVIEW', servicesHub))

  // 4-6 — Service pillars
  const cfo = readAndTransform(
    path.join(PROJECT_ROOT, 'content/agent-kb/services/01-office-of-the-cfo.md'),
  )
  sections.push(wrap('SERVICES: OFFICE OF THE CFO', cfo))

  const cio = readAndTransform(
    path.join(PROJECT_ROOT, 'content/agent-kb/services/02-office-of-the-cio.md'),
  )
  sections.push(wrap('SERVICES: OFFICE OF THE CIO', cio))

  const strategy = readAndTransform(
    path.join(PROJECT_ROOT, 'content/agent-kb/services/03-strategy-and-transformation.md'),
  )
  sections.push(wrap('SERVICES: STRATEGY & TRANSFORMATION', strategy))

  // 7 — Audiences overview
  const audiencesHub = readAndTransform(
    path.join(PROJECT_ROOT, 'content/agent-kb/pages/05-who-we-serve-hub.md'),
  )
  sections.push(wrap('AUDIENCES: OVERVIEW', audiencesHub))

  // 8-11 — Audience detail pages
  const enterprises = readAndTransform(
    path.join(PROJECT_ROOT, 'content/agent-kb/audiences/01-enterprises.md'),
  )
  sections.push(wrap('AUDIENCES: FOR ENTERPRISES', enterprises))

  const growing = readAndTransform(
    path.join(PROJECT_ROOT, 'content/agent-kb/audiences/02-growing-businesses.md'),
  )
  sections.push(wrap('AUDIENCES: FOR GROWING BUSINESSES', growing))

  const funded = readAndTransform(
    path.join(PROJECT_ROOT, 'content/agent-kb/audiences/03-funded-businesses.md'),
  )
  sections.push(wrap('AUDIENCES: FOR FUNDED BUSINESSES', funded))

  const builders = readAndTransform(
    path.join(PROJECT_ROOT, 'content/agent-kb/audiences/04-ai-empowered-builders.md'),
  )
  sections.push(wrap('AUDIENCES: FOR AI-EMPOWERED BUILDERS', builders))

  // 12 — Contact
  const contact = readAndTransform(
    path.join(PROJECT_ROOT, 'content/agent-kb/pages/07-contact.md'),
  )
  sections.push(wrap('CONTACT AND CONTACT POLICY', contact))

  // 13 — Insights (optional)
  if (process.env['INCLUDE_INSIGHTS_IN_KB'] === 'true') {
    const insightFiles = readKbDir('content/insights', ['.mdx'])
    const insightParts: string[] = []
    for (const filePath of insightFiles) {
      const transformed = readAndTransform(filePath)
      if (transformed) {
        insightParts.push(transformed)
      }
    }
    if (insightParts.length > 0) {
      sections.push(wrap('PUBLISHED INSIGHTS', insightParts.join('\n\n---\n\n')))
    }
  }

  return sections.filter(Boolean).join('\n\n')
}

// ---------------------------------------------------------------------------
// Cached singleton
// ---------------------------------------------------------------------------

let _cache: string | null = null

/**
 * Returns the assembled knowledge base string.
 *
 * Cached at first call — static between process restarts.
 * The cache is intentionally not invalidated at runtime; deploy restarts
 * the process and picks up content changes.
 */
export function getKnowledgeBase(): string {
  if (_cache === null) {
    _cache = assembleKnowledgeBase()
  }
  return _cache
}

/**
 * Returns word count and approximate token count for the assembled knowledge
 * base. Used for telemetry and context-window budget verification.
 *
 * Token estimate uses a 1.3× word-count multiplier (rough heuristic for
 * English prose; actual tokenizer ratios vary by model).
 */
export function getKnowledgeBaseStats(): { word_count: number; approx_token_count: number } {
  const kb = getKnowledgeBase()
  const word_count = kb.split(/\s+/).filter(Boolean).length
  const approx_token_count = Math.round(word_count * 1.3)
  return { word_count, approx_token_count }
}
