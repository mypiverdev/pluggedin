import type { Config } from 'drizzle-kit'

const config: Config = {
  schema: './app/agent/db/schema.ts',
  out: './app/agent/db/migrations',
  dialect: 'sqlite',
  dbCredentials: {
    url: process.env['DATABASE_URL'] ?? 'file:./agent.db',
  },
}

export default config
