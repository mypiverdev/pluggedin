/**
 * E2E: Admin auth flow.
 *
 * Verifies:
 * 1. /admin/agent shows login form when unauthenticated
 * 2. Wrong password shows inline error
 * 3. Correct password grants access to dashboard with all 3 tabs
 *
 * ADMIN_PASSWORD must be set in the environment or playwright.config.ts webServer env block.
 */

import { test, expect } from '@playwright/test'

// This must match the ADMIN_PASSWORD set in playwright.config.ts webServer env block.
const ADMIN_PASSWORD = 'test-admin-password-e2e'

/**
 * Wait for React to finish hydrating by checking that the password input
 * becomes interactive (accepts state-driven changes).
 *
 * Playwright's fill() triggers native input events. React 18 listens on the
 * document root via delegation. If the JS bundle hasn't executed yet, the
 * event fires but no state update happens. We detect this by filling, waiting,
 * and checking if the button enabled state changed. If it didn't, we retry.
 */
async function fillPasswordAndWait(page: import('@playwright/test').Page, password: string) {
  const input = page.getByLabel(/password/i)
  const button = page.getByRole('button', { name: /sign in/i })

  // Wait for JS to load and React to hydrate
  await page.waitForLoadState('load')

  // Attempt fill + wait for button to enable, retry once if hydration was late
  for (let attempt = 0; attempt < 3; attempt++) {
    await input.clear()
    await input.fill(password)
    // Give React a tick to process the synthetic event
    await page.waitForTimeout(300)
    const isEnabled = await button.isEnabled()
    if (isEnabled) break
    // Not enabled yet — React may still be hydrating; wait and retry
    await page.waitForTimeout(2000)
  }
}

test.describe('Admin authentication', () => {
  test('shows login form when unauthenticated', async ({ page }) => {
    await page.goto('/admin/agent')
    await page.waitForLoadState('load')

    // Login form should be visible
    await expect(page.getByRole('heading', { name: /agent admin/i })).toBeVisible({
      timeout: 30_000,
    })
    await expect(page.getByLabel(/password/i)).toBeVisible()
    await expect(page.getByRole('button', { name: /sign in/i })).toBeVisible()
  })

  test('wrong password shows error message', async ({ page }) => {
    await page.goto('/admin/agent')

    await fillPasswordAndWait(page, 'definitely-wrong-password-xyz')
    await page.getByRole('button', { name: /sign in/i }).click()

    // Wait for the inline error — Next.js injects its own role="alert" for routing,
    // so we target the specific error paragraph by text content.
    await expect(page.getByText(/incorrect password/i)).toBeVisible({ timeout: 30_000 })
  })

  test('correct password grants dashboard access', async ({ page }) => {
    await page.goto('/admin/agent')

    await fillPasswordAndWait(page, ADMIN_PASSWORD)
    await page.getByRole('button', { name: /sign in/i }).click()

    // After successful login, dashboard should be visible
    // The layout re-renders with tabs
    await expect(page.getByRole('link', { name: /conversations/i })).toBeVisible({
      timeout: 15_000,
    })
    await expect(page.getByRole('link', { name: /bookings/i })).toBeVisible()
    await expect(page.getByRole('link', { name: /leads/i })).toBeVisible()
  })
})
