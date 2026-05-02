/**
 * Database migration runner.
 *
 * Applies all pending Drizzle migrations from `app/agent/db/migrations/`.
 * Runs automatically via `predev` and `prebuild` hooks.
 *
 * Usage: `pnpm db:migrate`
 */

import Database from 'better-sqlite3'
import { drizzle } from 'drizzle-orm/better-sqlite3'
import { migrate } from 'drizzle-orm/better-sqlite3/migrator'
import path from 'path'

function resolveDbPath(): string {
  const raw = process.env['DATABASE_URL'] ?? 'file:./agent.db'
  return raw.startsWith('file:') ? raw.slice(5) : raw
}

async function main(): Promise<void> {
  const dbPath = resolveDbPath()
  console.log(`[migrate-db] Applying migrations to: ${dbPath}`)

  const sqlite = new Database(dbPath)
  const db = drizzle(sqlite)

  const migrationsFolder = path.resolve(process.cwd(), 'app/agent/db/migrations')

  migrate(db, { migrationsFolder })

  console.log('[migrate-db] Migrations complete.')
  sqlite.close()
}

main().catch((err: unknown) => {
  console.error('[migrate-db] Migration failed:', err)
  process.exit(1)
})
