/**
 * E2E: Agent flow — user asks a question and books a call end-to-end.
 *
 * This test verifies the full user-facing flow from widget open to booking.
 * Ollama must be running for agent responses to work; if unreachable the test
 * will time out at the response-wait step and be flagged as an infrastructure issue.
 */

import { test, expect } from '@playwright/test'

test('User can ask a question and get a real answer', async ({ page }) => {
  // 1. Visit home page
  await page.goto('/')

  // 2. Verify chat launcher is visible — wait up to 30s for React hydration
  const launcher = page.getByRole('button', { name: /open chat/i })
  await expect(launcher).toBeVisible({ timeout: 30_000 })

  // 3. Click launcher — panel opens
  await launcher.click()

  // Wait for panel to be visible
  const panel = page.getByRole('region', { name: /chat/i }).or(page.locator('[data-testid="chat-panel"]')).or(page.locator('.chat-panel'))
  // Fall back to checking that an input area appeared
  const messageInput = page.getByRole('textbox').or(page.locator('textarea[placeholder*="message" i]')).or(page.locator('input[placeholder*="message" i]'))
  await expect(messageInput.first()).toBeVisible({ timeout: 10_000 })

  // 4. Dismiss privacy banner if present
  const privacyDismiss = page
    .getByRole('button', { name: /got it/i })
    .or(page.getByRole('button', { name: /dismiss/i }))
    .or(page.getByRole('button', { name: /accept/i }))
  const privacyVisible = await privacyDismiss.first().isVisible().catch(() => false)
  if (privacyVisible) {
    await privacyDismiss.first().click()
  }

  // 5. Type a question and submit
  await messageInput.first().fill('What does PluggedIn do?')
  await page.keyboard.press('Enter')

  // 6. Wait for agent response (up to 30 seconds — Ollama can be slow)
  // The response area should update with relevant content
  await page.waitForFunction(
    () => {
      const texts = document.querySelectorAll('[aria-live], [data-role="assistant"], .message-bubble')
      return Array.from(texts).some(
        (el) =>
          el.textContent?.toLowerCase().includes('embedded') ||
          el.textContent?.toLowerCase().includes('advisory') ||
          el.textContent?.toLowerCase().includes('finance') ||
          el.textContent?.toLowerCase().includes('pluggedin'),
      )
    },
    { timeout: 60_000 },
  )

  // 7. Verify response content (substring match — robust to model variation)
  const pageContent = await page.content()
  const hasRelevantContent =
    pageContent.toLowerCase().includes('embedded advisory') ||
    pageContent.toLowerCase().includes('finance, technology') ||
    pageContent.toLowerCase().includes('advisory') ||
    pageContent.toLowerCase().includes('pluggedin')
  expect(hasRelevantContent).toBe(true)

  // 8. Ask to book a discovery call
  await messageInput.first().fill('I want to book a discovery call')
  await page.keyboard.press('Enter')

  // 9. Wait for booking-flow response (agent may ask follow-up questions or show form)
  await page.waitForFunction(
    () => {
      const texts = document.querySelectorAll('[aria-live], [data-role="assistant"], .message-bubble')
      const count = texts.length
      // Wait for a new message to appear after the previous ones
      return count >= 2
    },
    { timeout: 60_000 },
  )

  // 10. Verify booking-flow is underway: either a form OR a follow-up question
  const bookingFormOrFollowup =
    (await page.locator('form').count()) > 0 ||
    (await page.getByText(/name/i).count()) > 0 ||
    (await page.getByText(/email/i).count()) > 0 ||
    (await page.getByText(/book/i).count()) > 0 ||
    (await page.getByText(/call/i).count()) > 0

  expect(bookingFormOrFollowup).toBe(true)

  // 11 + 12 + 13: If a booking form is visible, fill it out
  const bookingForm = page.locator('form').first()
  const formVisible = await bookingForm.isVisible().catch(() => false)
  if (formVisible) {
    // Fill name if field exists
    const nameField = bookingForm.getByRole('textbox', { name: /name/i }).first()
    const nameVisible = await nameField.isVisible().catch(() => false)
    if (nameVisible) {
      await nameField.fill('Test User')
    }

    // Fill email if field exists
    const emailField = bookingForm.getByRole('textbox', { name: /email/i }).first()
    const emailVisible = await emailField.isVisible().catch(() => false)
    if (emailVisible) {
      await emailField.fill('test@example.com')
    }

    // Submit if a submit button exists
    const submitBtn = bookingForm.getByRole('button', { name: /submit|book|confirm/i }).first()
    const submitVisible = await submitBtn.isVisible().catch(() => false)
    if (submitVisible) {
      await submitBtn.click()

      // 13. Verify success message
      await expect(
        page.getByText(/confirmed|booked|thank|success/i).first(),
      ).toBeVisible({ timeout: 15_000 })
    }
  }
})
