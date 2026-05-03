/**
 * email.ts — Server-only email abstraction over the Resend SDK.
 *
 * This module is intentionally server-side only. It must never be imported
 * from a Client Component. RESEND_API_KEY is a server-side secret.
 *
 * Graceful degradation: when RESEND_API_KEY is absent (local dev or misconfigured
 * deploy), submissions are logged to the server console and the function returns
 * without error. Setting the env var activates real sending without any code change.
 *
 * Env vars:
 *   RESEND_API_KEY        — Resend API key; gracefully no-ops when absent
 *   CONTACT_FROM_EMAIL    — sender address (must be a verified Resend domain); default noreply@plugedin.ai
 *   CONTACT_TO_EMAIL      — intake recipient address; default hello@plugedin.ai
 */

import { Resend } from 'resend'

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

/** Shape of a validated contact form submission passed to sendContactEmail. */
export interface ContactInquiry {
  name: string
  email: string
  company?: string
  role?: string
  /** Audience segment the submitter selected. */
  audience: 'enterprise' | 'growing' | 'funded' | 'builder' | 'other'
  message: string
  urgency?: 'immediate' | 'this-quarter' | 'planning' | 'curious'
}

// ---------------------------------------------------------------------------
// Resend client — initialised once at module load, null when key is absent.
// ---------------------------------------------------------------------------

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null

// ---------------------------------------------------------------------------
// Audience + urgency label maps
// ---------------------------------------------------------------------------

const AUDIENCE_LABELS: Record<ContactInquiry['audience'], string> = {
  enterprise: 'Enterprise organization',
  growing: 'Growing business ($5M–$100M)',
  funded: 'Capital deployer / investor',
  builder: 'AI-empowered builder',
  other: 'Other',
}

const URGENCY_LABELS: Record<NonNullable<ContactInquiry['urgency']>, string> = {
  immediate: 'Immediate — mid-situation',
  'this-quarter': 'This quarter',
  planning: 'Planning ahead — no specific timeline',
  curious: 'Just exploring',
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/**
 * Send a contact form inquiry email via Resend.
 *
 * Gracefully no-ops (with a console.warn) when RESEND_API_KEY is not set,
 * so the form never 500s in environments without the key configured.
 *
 * @throws When the Resend API call itself fails — the caller is responsible
 *         for handling the error and returning an appropriate HTTP response.
 */
export async function sendContactEmail(data: ContactInquiry): Promise<void> {
  if (!resend) {
    // Operator has not provisioned RESEND_API_KEY yet.
    // Submissions are logged to the server console only.
    // When the key is set in .env.local or the production environment,
    // real sends activate without any code change.
    console.warn('[email] RESEND_API_KEY not set — submission logged only', {
      audience: data.audience,
      name: data.name,
    })
    return
  }

  const fromEmail = process.env.CONTACT_FROM_EMAIL ?? 'noreply@plugedin.ai'
  const toEmail = process.env.CONTACT_TO_EMAIL ?? 'hello@plugedin.ai'

  const subject = `[PluggedIn Inquiry] ${data.name}${data.company ? ` (${data.company})` : ''} — ${AUDIENCE_LABELS[data.audience]}`

  await resend.emails.send({
    from: `PluggedIn Advisory <${fromEmail}>`,
    to: toEmail,
    replyTo: data.email,
    subject,
    text: formatPlainText(data),
    html: formatHtml(data),
  })
}

// ---------------------------------------------------------------------------
// Formatters — internal
// ---------------------------------------------------------------------------

/**
 * Format the inquiry as a plain-text email body.
 * Used as the text/plain part of the multipart email.
 */
function formatPlainText(data: ContactInquiry): string {
  const lines: string[] = [
    'NEW CONTACT FORM SUBMISSION — PLUGGEDIN ADVISORY',
    '='.repeat(50),
    '',
    `Name:      ${data.name}`,
    `Email:     ${data.email}`,
  ]

  if (data.company) lines.push(`Company:   ${data.company}`)
  if (data.role) lines.push(`Role:      ${data.role}`)

  lines.push(`Audience:  ${AUDIENCE_LABELS[data.audience]}`)

  if (data.urgency) {
    lines.push(`Urgency:   ${URGENCY_LABELS[data.urgency]}`)
  }

  lines.push(
    '',
    'MESSAGE',
    '-'.repeat(50),
    data.message,
    '',
    '-'.repeat(50),
    'Reply directly to this email to respond to the inquiry.',
  )

  return lines.join('\n')
}

/**
 * Format the inquiry as an HTML email body.
 * Uses simple inline styles — no external CSS required.
 */
function formatHtml(data: ContactInquiry): string {
  const row = (label: string, value: string): string =>
    `<tr>
      <td style="padding:8px 12px;font-weight:600;color:#374151;white-space:nowrap;vertical-align:top;background:#f9fafb;border:1px solid #e5e7eb;">${htmlEscape(label)}</td>
      <td style="padding:8px 12px;color:#111827;vertical-align:top;border:1px solid #e5e7eb;">${htmlEscape(value)}</td>
    </tr>`

  const optionalRow = (label: string, value: string | undefined): string =>
    value ? row(label, value) : ''

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New inquiry — PluggedIn Advisory</title>
</head>
<body style="margin:0;padding:0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;background:#f3f4f6;">
  <div style="max-width:640px;margin:32px auto;background:#ffffff;border-radius:8px;overflow:hidden;border:1px solid #e5e7eb;">

    <!-- Header -->
    <div style="background:#0C1A2B;padding:24px 32px;">
      <p style="margin:0;font-size:13px;color:#00B2A9;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;">PluggedIn Advisory</p>
      <h1 style="margin:8px 0 0;font-size:20px;color:#ffffff;font-weight:600;">New contact form submission</h1>
    </div>

    <!-- Fields table -->
    <div style="padding:24px 32px;">
      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        ${row('Name', data.name)}
        ${row('Email', data.email)}
        ${optionalRow('Company', data.company)}
        ${optionalRow('Role', data.role)}
        ${row('Audience', AUDIENCE_LABELS[data.audience])}
        ${optionalRow('Urgency', data.urgency ? URGENCY_LABELS[data.urgency] : undefined)}
      </table>
    </div>

    <!-- Message -->
    <div style="padding:0 32px 24px;">
      <p style="margin:0 0 8px;font-size:12px;font-weight:600;color:#374151;text-transform:uppercase;letter-spacing:0.08em;">Message</p>
      <div style="background:#f9fafb;border:1px solid #e5e7eb;border-radius:4px;padding:16px;font-size:14px;color:#111827;white-space:pre-wrap;line-height:1.6;">${htmlEscape(data.message)}</div>
    </div>

    <!-- Footer -->
    <div style="padding:16px 32px;background:#f9fafb;border-top:1px solid #e5e7eb;">
      <p style="margin:0;font-size:12px;color:#6b7280;">
        Reply directly to this email to respond to the inquiry. The reply-to address is set to the submitter's email.
      </p>
    </div>

  </div>
</body>
</html>`
}

/**
 * Escape characters that have special meaning in HTML.
 * Used to prevent XSS in the HTML email body.
 */
function htmlEscape(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}
