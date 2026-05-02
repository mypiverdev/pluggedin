/**
 * Drizzle database instance backed by better-sqlite3.
 *
 * The database file path comes from the DATABASE_URL environment variable.
 * Default: `file:./agent.db` (relative to the project root at runtime).
 *
 * The `file:` prefix is stripped before passing to better-sqlite3, which
 * expects a plain filesystem path or `:memory:`.
 */

import Database from 'better-sqlite3'
import { drizzle } from 'drizzle-orm/better-sqlite3'
import * as schema from './schema'

/** Resolve the SQLite file path from DATABASE_URL, stripping the file: prefix. */
function resolveDbPath(): string {
  const raw = process.env['DATABASE_URL'] ?? 'file:./agent.db'
  return raw.startsWith('file:') ? raw.slice(5) : raw
}

const sqlite = new Database(resolveDbPath())

/**
 * Typed Drizzle ORM instance for the agent database.
 * Exported as a singleton — Next.js module caching keeps one instance
 * per process in both dev (with HMR guard) and production.
 */
export const db = drizzle(sqlite, { schema })

export type DB = typeof db
