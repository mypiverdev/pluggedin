/**
 * /admin/agent/conversations/[id] — Conversation detail view.
 *
 * Server Component. 2-column desktop layout: transcript (main) + metadata (sidebar).
 * Loads conversation + all messages + related bookings + leads from DB.
 */

import Link from 'next/link'
import { notFound } from 'next/navigation'
import { eq, asc } from 'drizzle-orm'
import { db } from '@/app/agent/db'
import { conversations, messages, bookings, leads } from '@/app/agent/db/schema'
import { renderAgentMarkdown } from '@/components/agent/markdown'
import { ConversationActions } from '@/components/admin/agent/ConversationActions'

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function formatTimestamp(iso: string): string {
  return new Date(iso).toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function formatDuration(startIso: string, endIso: string): string {
  const ms = new Date(endIso).getTime() - new Date(startIso).getTime()
  if (ms < 0) return '—'
  const secs = Math.floor(ms / 1000)
  if (secs < 60) return `${secs}s`
  const mins = Math.floor(secs / 60)
  if (mins < 60) return `${mins}m ${secs % 60}s`
  const hrs = Math.floor(mins / 60)
  return `${hrs}h ${mins % 60}m`
}

// ---------------------------------------------------------------------------
// Message rendering
// ---------------------------------------------------------------------------

function ToolMessageBlock({ content, toolCall }: { content: string; toolCall: string | null }) {
  let parsed: { name?: string; arguments?: unknown; result?: unknown } | null = null
  if (toolCall) {
    try {
      parsed = JSON.parse(toolCall) as { name?: string; arguments?: unknown; result?: unknown }
    } catch {
      /* ignore parse errors */
    }
  }

  const toolName = parsed?.name ?? 'unknown'
  const hasResult = parsed?.result !== undefined
  const resultSuccess =
    typeof parsed?.result === 'object' &&
    parsed.result !== null &&
    'success' in (parsed.result as object)
      ? (parsed.result as { success: boolean }).success
      : true

  return (
    <div className="w-full border border-slate-200 rounded-lg bg-slate-50 text-sm font-mono overflow-hidden my-2">
      <div className="flex items-center gap-2 px-3 py-2 bg-slate-100 border-b border-slate-200">
        <span className="text-slate-500 text-xs uppercase tracking-wider font-sans font-medium">
          TOOL: {toolName}
        </span>
        {hasResult && (
          <span className={`text-xs font-sans ${resultSuccess ? 'text-green-600' : 'text-red-500'}`}>
            {resultSuccess ? '✓ success' : '✗ failed'}
          </span>
        )}
      </div>
      <div className="px-3 py-2 overflow-x-auto">
        <pre className="text-xs text-slate-600 whitespace-pre-wrap break-words">{content}</pre>
        {parsed && (
          <pre className="text-xs text-slate-500 whitespace-pre-wrap break-words mt-2 border-t border-slate-200 pt-2">
            {JSON.stringify(parsed, null, 2)}
          </pre>
        )}
      </div>
    </div>
  )
}

function MessageBubble({
  role,
  content,
  toolCall,
  createdAt,
}: {
  role: string
  content: string
  toolCall: string | null
  createdAt: string
}) {
  if (role === 'tool' || role === 'system') {
    return <ToolMessageBlock content={content} toolCall={toolCall} />
  }

  const isUser = role === 'user'
  const htmlContent = role === 'assistant' ? renderAgentMarkdown(content) : null

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-3`}>
      <div className={`max-w-[80%] ${isUser ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
        <span className="text-xs text-muted px-1">
          {isUser ? 'User' : 'Agent'} · {formatTimestamp(createdAt)}
        </span>
        <div
          className={`rounded-xl px-4 py-2.5 text-sm leading-relaxed ${
            isUser
              ? 'bg-navy text-white rounded-tr-sm'
              : 'bg-white border border-slate-200 text-ink rounded-tl-sm'
          }`}
        >
          {htmlContent ? (
            <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
          ) : (
            <p className="whitespace-pre-wrap break-words">{content}</p>
          )}
        </div>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

interface PageProps {
  params: Promise<{ id: string }>
}

export default async function ConversationDetailPage({ params }: PageProps) {
  const { id } = await params

  const [convRows, msgRows, bookingRows, leadRows] = await Promise.all([
    db.select().from(conversations).where(eq(conversations.id, id)).limit(1),
    db
      .select()
      .from(messages)
      .where(eq(messages.conversation_id, id))
      .orderBy(asc(messages.created_at)),
    db.select().from(bookings).where(eq(bookings.conversation_id, id)),
    db.select().from(leads).where(eq(leads.conversation_id, id)),
  ])

  const conv = convRows[0]
  if (!conv) notFound()

  const firstMsg = msgRows[0]
  const lastMsg = msgRows[msgRows.length - 1]

  const roleCounts = msgRows.reduce<Record<string, number>>((acc, m) => {
    acc[m.role] = (acc[m.role] ?? 0) + 1
    return acc
  }, {})

  return (
    <div className="space-y-4">
      {/* Back link */}
      <Link
        href="/admin/agent?tab=conversations"
        className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-navy transition"
      >
        ← Back to conversations
      </Link>

      {/* 2-column layout */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Main — transcript */}
        <div className="flex-1 min-w-0 bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="font-semibold text-navy text-sm">Transcript</h2>
            <span className="text-xs text-muted">{msgRows.length} messages</span>
          </div>
          <div className="px-5 py-4 space-y-1 max-h-[70vh] overflow-y-auto">
            {msgRows.map((msg) => (
              <MessageBubble
                key={msg.id}
                role={msg.role}
                content={msg.content}
                toolCall={msg.tool_call}
                createdAt={msg.created_at}
              />
            ))}
            {msgRows.length === 0 && (
              <p className="text-center text-muted py-8 text-sm">No messages recorded.</p>
            )}
          </div>
        </div>

        {/* Sidebar — metadata */}
        <div className="w-full lg:w-72 xl:w-80 flex-shrink-0 space-y-4">
          {/* Actions */}
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <ConversationActions
              conversationId={conv.id}
              currentStatus={conv.status}
              reviewedAt={conv.reviewed_at}
            />
          </div>

          {/* Metadata */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3 text-sm">
            <p className="text-xs text-muted font-medium uppercase tracking-wider">Metadata</p>

            <div>
              <p className="text-xs text-muted mb-0.5">Conversation ID</p>
              <p className="font-mono text-xs text-navy break-all">{conv.id}</p>
            </div>

            <div>
              <p className="text-xs text-muted mb-0.5">Status</p>
              <span
                className={`inline-block text-xs font-medium px-2 py-0.5 rounded-full border ${
                  conv.status === 'escalated'
                    ? 'bg-red-50 text-red-700 border-red-200'
                    : conv.status === 'archived'
                      ? 'bg-slate-100 text-slate-400 border-slate-200'
                      : 'bg-blue-50 text-blue-700 border-blue-200'
                }`}
              >
                {conv.status}
              </span>
              {conv.reviewed_at && (
                <p className="text-xs text-green-600 mt-1">
                  ✓ Reviewed {formatTimestamp(conv.reviewed_at)}
                </p>
              )}
            </div>

            <div>
              <p className="text-xs text-muted mb-0.5">Created</p>
              <p className="text-xs text-navy">{formatTimestamp(conv.created_at)}</p>
            </div>

            <div>
              <p className="text-xs text-muted mb-0.5">Last updated</p>
              <p className="text-xs text-navy">{formatTimestamp(conv.updated_at)}</p>
            </div>

            {firstMsg && lastMsg && firstMsg.id !== lastMsg.id && (
              <div>
                <p className="text-xs text-muted mb-0.5">Duration</p>
                <p className="text-xs text-navy">
                  {formatDuration(firstMsg.created_at, lastMsg.created_at)}
                </p>
              </div>
            )}

            <div>
              <p className="text-xs text-muted mb-0.5">Messages by role</p>
              <div className="flex flex-wrap gap-1.5 mt-1">
                {Object.entries(roleCounts).map(([role, count]) => (
                  <span key={role} className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
                    {role}: {count}
                  </span>
                ))}
              </div>
            </div>

            {(conv.user_name ?? conv.user_email ?? conv.user_audience) && (
              <div>
                <p className="text-xs text-muted mb-0.5">User</p>
                {conv.user_name && <p className="text-xs text-navy">{conv.user_name}</p>}
                {conv.user_email && (
                  <p className="text-xs text-navy">
                    <a href={`mailto:${conv.user_email}`} className="hover:text-teal">
                      {conv.user_email}
                    </a>
                  </p>
                )}
                {conv.user_audience && (
                  <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
                    {conv.user_audience}
                  </span>
                )}
              </div>
            )}

            {conv.visitor_ip_hash && (
              <div>
                <p className="text-xs text-muted mb-0.5">Visitor IP (hash prefix)</p>
                <p className="font-mono text-xs text-navy">{conv.visitor_ip_hash.slice(0, 8)}…</p>
              </div>
            )}

            {conv.user_agent && (
              <div>
                <p className="text-xs text-muted mb-0.5">User agent</p>
                <p className="text-xs text-navy truncate" title={conv.user_agent}>
                  {conv.user_agent.slice(0, 60)}
                  {conv.user_agent.length > 60 ? '…' : ''}
                </p>
              </div>
            )}
          </div>

          {/* Related bookings */}
          {bookingRows.length > 0 && (
            <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2 text-sm">
              <p className="text-xs text-muted font-medium uppercase tracking-wider">
                Bookings ({bookingRows.length})
              </p>
              {bookingRows.map((b) => (
                <div key={b.id} className="text-xs border border-slate-100 rounded-lg p-2.5 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-navy font-medium">{b.user_name}</span>
                    <span
                      className={`px-1.5 py-0.5 rounded-full border text-xs ${
                        b.status === 'confirmed'
                          ? 'bg-green-50 text-green-700 border-green-200'
                          : b.status === 'cancelled'
                            ? 'bg-slate-100 text-slate-500 border-slate-200'
                            : 'bg-amber-50 text-amber-700 border-amber-200'
                      }`}
                    >
                      {b.status}
                    </span>
                  </div>
                  <p className="text-muted">{b.user_email}</p>
                  <p className="text-muted font-mono text-xs">{b.id.slice(0, 8)}…</p>
                </div>
              ))}
            </div>
          )}

          {/* Related leads */}
          {leadRows.length > 0 && (
            <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2 text-sm">
              <p className="text-xs text-muted font-medium uppercase tracking-wider">
                Leads ({leadRows.length})
              </p>
              {leadRows.map((l) => (
                <div key={l.id} className="text-xs border border-slate-100 rounded-lg p-2.5 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-navy font-medium">{l.user_name}</span>
                    <span className="text-xs bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded-full border border-slate-200">
                      {l.follow_up_status}
                    </span>
                  </div>
                  <p className="text-muted">{l.user_email}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
