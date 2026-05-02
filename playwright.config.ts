/**
 * Playwright configuration for PluggedIn Advisory E2E tests.
 *
 * Single project: Chromium.
 * baseURL: http://localhost:3000
 * webServer: starts `pnpm dev` and waits for port 3000.
 * timeout: 90s per test — Ollama can be slow on first inference.
 * retries: 1 on CI to handle flaky cold-starts.
 */

import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './e2e',
  timeout: 90_000,
  retries: process.env['CI'] ? 2 : 1,
  workers: 1, // Sequential — one DB, one server
  reporter: [['list'], ['html', { open: 'never' }]],

  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],

  webServer: {
    command: 'pnpm dev',
    port: 3000,
    // Always start a fresh server so our env overrides (ADMIN_PASSWORD, DATABASE_URL) take effect.
    // reuseExistingServer:true would inherit the running server's env, causing password mismatch.
    reuseExistingServer: false,
    timeout: 120_000,
    stdout: 'pipe',
    stderr: 'pipe',
    env: {
      // Use a separate E2E test DB so tests don't pollute or depend on development data
      DATABASE_URL: 'file:./agent-e2e-test.db',
      // Known test password — test file uses the same value as default
      ADMIN_PASSWORD: 'test-admin-password-e2e',
    },
  },
})
