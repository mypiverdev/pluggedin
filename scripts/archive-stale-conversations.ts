/**
 * Archive stale conversations.
 *
 * Per privacy policy + security-considerations.md, abandoned conversations
 * (no activity for 30 days) auto-archive after 90 days. This script:
 *
 * 1. Marks active conversations with no activity in 30 days as 'abandoned'.
 * 2. Marks abandoned conversations >90 days old as 'archived'.
 * 3. Reports counts.
 *
 * Run manually:   pnpm archive-stale
 * Cron suggestion: weekly, e.g. `0 3 * * 0` (Sunday 3am UTC)
 *
 * Idempotent: safe to run multiple times. Conversations only progress
 * forward through statuses (active → abandoned → archived).
 *
 * Doesn't delete data — archive status hides conversations from the
 * default admin list but preserves them for recall and DSAR fulfillment.
 * Hard deletion happens only on a verified DSAR request.
 */

import { db } from '../app/agent/db/index'
import { conversations } from '../app/agent/db/schema'
import { eq, and, lt } from 'drizzle-orm'

const DAY_MS = 24 * 60 * 60 * 1000
const ABANDON_THRESHOLD_DAYS = 30
const ARCHIVE_THRESHOLD_DAYS = 90

async function archiveStaleConversations() {
  const now = Date.now()
  const nowIso = new Date(now).toISOString()
  const abandonCutoff = new Date(now - ABANDON_THRESHOLD_DAYS * DAY_MS).toISOString()
  const archiveCutoff = new Date(now - ARCHIVE_THRESHOLD_DAYS * DAY_MS).toISOString()

  // -------------------------------------------------------------------------
  // Step 1: active → abandoned (no activity in 30 days)
  // ISO8601 string comparison works lexicographically for UTC-normalized dates.
  // -------------------------------------------------------------------------
  const abandonResult = await db
    .update(conversations)
    .set({ status: 'abandoned', updated_at: nowIso })
    .where(
      and(
        eq(conversations.status, 'active'),
        lt(conversations.updated_at, abandonCutoff),
      ),
    )
    .returning({ id: conversations.id })

  const abandonedCount = abandonResult.length

  // -------------------------------------------------------------------------
  // Step 2: abandoned → archived (created >90 days ago)
  // -------------------------------------------------------------------------
  const archiveResult = await db
    .update(conversations)
    .set({ status: 'archived', updated_at: nowIso })
    .where(
      and(
        eq(conversations.status, 'abandoned'),
        lt(conversations.created_at, archiveCutoff),
      ),
    )
    .returning({ id: conversations.id })

  const archivedCount = archiveResult.length

  // -------------------------------------------------------------------------
  // Report
  // -------------------------------------------------------------------------
  // eslint-disable-next-line no-console
  console.log(
    `[archive-stale] ${new Date().toISOString()} — ${abandonedCount} → abandoned, ${archivedCount} → archived`,
  )

  return { abandonedCount, archivedCount }
}

archiveStaleConversations()
  .then(() => process.exit(0))
  .catch((err) => {
    // eslint-disable-next-line no-console
    console.error('[archive-stale] FAILED:', err)
    process.exit(1)
  })
