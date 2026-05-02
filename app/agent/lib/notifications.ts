/**
 * Email notification dispatch for the PluggedIn Advisory agent.
 *
 * Wraps the Resend SDK (already installed for the contact form).
 * If RESEND_API_KEY is unset, falls back to console logging and returns
 * success — matches the contact form's graceful-degradation pattern.
 *
 * All failures are caught and logged. Notification errors never surface
 * to the user or block the agent response.
 */

import { Resend } from 'resend'
import type { Lead, Booking } from '../db/schema'
import type { EscalationInputSchema } from './validation'
import type { Message } from '../db/schema'

const NOTIFICATION_EMAIL = process.env['NOTIFICATION_EMAIL'] ?? 'hello@plugedin.ai'

/**
 * Returns a Resend client if RESEND_API_KEY is configured, otherwise null.
 * Null triggers console-only mode (graceful degradation).
 */
function getResendClient(): Resend | null {
  const apiKey = process.env['RESEND_API_KEY']
  if (!apiKey) return null
  return new Resend(apiKey)
}

// ---------------------------------------------------------------------------
// Lead notification
// ---------------------------------------------------------------------------

/**
 * Sends an email notification when a new lead is captured.
 *
 * Subject: `New lead — [name] ([audience])`
 *
 * @param lead - The newly created lead record.
 */
export async function notifyLeadCaptured(lead: Lead): Promise<void> {
  const audience = lead.user_audience ?? 'unknown audience'
  const subject = `New lead — ${lead.user_name} (${audience})`
  const html = buildLeadEmail(lead)

  await sendNotification({ subject, html, context: 'notifyLeadCaptured' })
}

function buildLeadEmail(lead: Lead): string {
  return `
    <h2>New Lead Captured</h2>
    <table cellpadding="8" cellspacing="0" border="1" style="border-collapse:collapse;font-family:sans-serif;font-size:14px;">
      <tr><td><b>Name</b></td><td>${esc(lead.user_name)}</td></tr>
      <tr><td><b>Email</b></td><td>${esc(lead.user_email)}</td></tr>
      ${lead.user_company ? `<tr><td><b>Company</b></td><td>${esc(lead.user_company)}</td></tr>` : ''}
      ${lead.user_audience ? `<tr><td><b>Audience</b></td><td>${esc(lead.user_audience)}</td></tr>` : ''}
      <tr><td><b>Situation</b></td><td>${esc(lead.user_situation)}</td></tr>
      <tr><td><b>Conversation ID</b></td><td>${esc(lead.conversation_id)}</td></tr>
      <tr><td><b>Captured at</b></td><td>${esc(lead.created_at)}</td></tr>
    </table>
  `
}

// ---------------------------------------------------------------------------
// Booking notification
// ---------------------------------------------------------------------------

/**
 * Sends an email notification when a discovery call is booked.
 *
 * Subject: `Discovery call request — [name] ([audience]) — [first proposed time]`
 *
 * @param booking - The newly created booking record.
 */
export async function notifyBookingCreated(booking: Booking): Promise<void> {
  const audience = booking.user_audience
  const subject = `Discovery call request — ${booking.user_name} (${audience}) — ${booking.proposed_time_1}`
  const html = buildBookingEmail(booking)

  await sendNotification({ subject, html, context: 'notifyBookingCreated' })
}

function buildBookingEmail(booking: Booking): string {
  const times = [booking.proposed_time_1, booking.proposed_time_2, booking.proposed_time_3]
    .filter(Boolean)
    .map((t, i) => `<tr><td><b>Proposed time ${i + 1}</b></td><td>${esc(t!)}</td></tr>`)
    .join('')

  return `
    <h2>Discovery Call Request</h2>
    <table cellpadding="8" cellspacing="0" border="1" style="border-collapse:collapse;font-family:sans-serif;font-size:14px;">
      <tr><td><b>Name</b></td><td>${esc(booking.user_name)}</td></tr>
      <tr><td><b>Email</b></td><td>${esc(booking.user_email)}</td></tr>
      ${booking.user_company ? `<tr><td><b>Company</b></td><td>${esc(booking.user_company)}</td></tr>` : ''}
      ${booking.user_role ? `<tr><td><b>Role</b></td><td>${esc(booking.user_role)}</td></tr>` : ''}
      <tr><td><b>Audience</b></td><td>${esc(booking.user_audience)}</td></tr>
      <tr><td><b>Situation</b></td><td>${esc(booking.user_situation)}</td></tr>
      ${times}
      <tr><td><b>Conversation ID</b></td><td>${esc(booking.conversation_id)}</td></tr>
      <tr><td><b>Created at</b></td><td>${esc(booking.created_at)}</td></tr>
    </table>
  `
}

// ---------------------------------------------------------------------------
// Escalation notification
// ---------------------------------------------------------------------------

/**
 * Sends an escalation email with the conversation transcript.
 *
 * Subject prefix varies by urgency:
 * - urgent  → [URGENT]
 * - high    → [HIGH PRIORITY]
 * - normal  → [REVIEW NEEDED]
 *
 * @param escalation - Validated escalation tool input.
 * @param transcript - Recent conversation messages for context.
 */
export async function notifyEscalation(
  escalation: EscalationInputSchema,
  transcript: Message[],
): Promise<void> {
  const urgency = escalation.urgency ?? 'normal'
  const prefix =
    urgency === 'urgent' ? '[URGENT]' : urgency === 'high' ? '[HIGH PRIORITY]' : '[REVIEW NEEDED]'
  const subject = `${prefix} Escalation — ${escalation.reason}`
  const html = buildEscalationEmail(escalation, transcript)

  await sendNotification({ subject, html, context: 'notifyEscalation' })
}

function buildEscalationEmail(escalation: EscalationInputSchema, transcript: Message[]): string {
  const transcriptHtml = transcript
    .map(
      (m) =>
        `<tr style="background:${m.role === 'user' ? '#f0f0f0' : '#fff'}">
          <td style="font-weight:bold;padding:4px 8px;vertical-align:top;white-space:nowrap">${esc(m.role)}</td>
          <td style="padding:4px 8px">${esc(m.content)}</td>
        </tr>`,
    )
    .join('')

  return `
    <h2>Agent Escalation</h2>
    <table cellpadding="8" cellspacing="0" border="1" style="border-collapse:collapse;font-family:sans-serif;font-size:14px;margin-bottom:24px;">
      <tr><td><b>Reason</b></td><td>${esc(escalation.reason)}</td></tr>
      <tr><td><b>Urgency</b></td><td>${esc(escalation.urgency ?? 'normal')}</td></tr>
      <tr><td><b>Summary</b></td><td>${esc(escalation.conversation_summary)}</td></tr>
      ${escalation.user_name ? `<tr><td><b>User name</b></td><td>${esc(escalation.user_name)}</td></tr>` : ''}
      ${escalation.user_email ? `<tr><td><b>User email</b></td><td>${esc(escalation.user_email)}</td></tr>` : ''}
    </table>

    <h3>Conversation Transcript</h3>
    <table cellpadding="4" cellspacing="0" border="1" style="border-collapse:collapse;font-family:sans-serif;font-size:13px;width:100%;">
      ${transcriptHtml || '<tr><td colspan="2" style="padding:8px">No messages recorded.</td></tr>'}
    </table>
  `
}

// ---------------------------------------------------------------------------
// Internal send helper
// ---------------------------------------------------------------------------

interface SendParams {
  subject: string
  html: string
  context: string
}

async function sendNotification(params: SendParams): Promise<void> {
  const resend = getResendClient()

  if (!resend) {
    console.log(`[notifications][${params.context}] RESEND_API_KEY not set — logging to console:`)
    console.log(`  Subject: ${params.subject}`)
    console.log(`  To: ${NOTIFICATION_EMAIL}`)
    return
  }

  try {
    await resend.emails.send({
      from: 'PluggedIn Advisory Agent <agent@plugedin.ai>',
      to: NOTIFICATION_EMAIL,
      subject: params.subject,
      html: params.html,
    })
  } catch (err) {
    // Log but do not re-throw — notifications are non-blocking
    console.error(`[notifications][${params.context}] Send failed:`, err)
  }
}

// ---------------------------------------------------------------------------
// Utility: HTML escape
// ---------------------------------------------------------------------------

function esc(str: string | null | undefined): string {
  if (!str) return ''
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}
