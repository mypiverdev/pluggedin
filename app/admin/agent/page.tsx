/**
 * /admin/agent — Admin dashboard.
 *
 * Server Component. Loads stats + paginated tab data at request time.
 * Tab selection via ?tab=conversations|bookings|leads (default: conversations).
 * Pagination via ?page=N.
 */

import Link from 'next/link'
import { getDashboardStats, getConversationsPage, getBookingsPage, getLeadsPage } from './_data'
import { BookingStatusButton } from '@/components/admin/agent/BookingStatusButton'
import { LeadStatusSelect } from '@/components/admin/agent/LeadStatusSelect'

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function relativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  const days = Math.floor(hrs / 24)
  return `${days}d ago`
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    active: 'bg-blue-50 text-blue-700 border-blue-200',
    completed: 'bg-green-50 text-green-700 border-green-200',
    abandoned: 'bg-slate-100 text-slate-500 border-slate-200',
    escalated: 'bg-red-50 text-red-700 border-red-200',
    archived: 'bg-slate-100 text-slate-400 border-slate-200',
    pending: 'bg-amber-50 text-amber-700 border-amber-200',
    confirmed: 'bg-green-50 text-green-700 border-green-200',
    cancelled: 'bg-slate-100 text-slate-500 border-slate-200',
    new: 'bg-blue-50 text-blue-700 border-blue-200',
    contacted: 'bg-purple-50 text-purple-700 border-purple-200',
    converted: 'bg-green-50 text-green-700 border-green-200',
    closed: 'bg-slate-100 text-slate-500 border-slate-200',
  }
  return (
    <span
      className={`inline-block text-xs font-medium px-2 py-0.5 rounded-full border ${styles[status] ?? 'bg-slate-100 text-slate-500 border-slate-200'}`}
    >
      {status}
    </span>
  )
}

// ---------------------------------------------------------------------------
// Stats block
// ---------------------------------------------------------------------------

function StatCard({ label, value, sub }: { label: string; value: number; sub?: string }) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4">
      <p className="text-xs text-muted uppercase tracking-wider font-medium mb-1">{label}</p>
      <p className="text-3xl font-bold text-navy">{value}</p>
      {sub && <p className="text-xs text-muted mt-1">{sub}</p>}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Pagination controls
// ---------------------------------------------------------------------------

function Pagination({
  page,
  total,
  tab,
}: {
  page: number
  total: number
  tab: string
}) {
  const pageSize = 25
  const totalPages = Math.ceil(total / pageSize)
  if (totalPages <= 1) return null

  const prev = page > 1 ? page - 1 : null
  const next = page < totalPages ? page + 1 : null

  return (
    <div className="flex items-center justify-between mt-4 text-sm text-muted">
      <span>
        {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, total)} of {total}
      </span>
      <div className="flex gap-2">
        {prev ? (
          <Link
            href={`?tab=${tab}&page=${prev}`}
            className="px-3 py-1 border border-slate-200 rounded hover:bg-slate-50 text-slate-600"
          >
            Previous
          </Link>
        ) : (
          <span className="px-3 py-1 border border-slate-100 rounded text-slate-300 cursor-not-allowed">
            Previous
          </span>
        )}
        {next ? (
          <Link
            href={`?tab=${tab}&page=${next}`}
            className="px-3 py-1 border border-slate-200 rounded hover:bg-slate-50 text-slate-600"
          >
            Next
          </Link>
        ) : (
          <span className="px-3 py-1 border border-slate-100 rounded text-slate-300 cursor-not-allowed">
            Next
          </span>
        )}
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

interface PageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export default async function AdminDashboardPage({ searchParams }: PageProps) {
  const params = await searchParams
  const tab = (typeof params['tab'] === 'string' ? params['tab'] : 'conversations') as
    | 'conversations'
    | 'bookings'
    | 'leads'
  const page = Math.max(1, parseInt(typeof params['page'] === 'string' ? params['page'] : '1', 10))

  const [stats, convsData, bookingsData, leadsData] = await Promise.all([
    getDashboardStats(),
    tab === 'conversations' ? getConversationsPage(page) : Promise.resolve(null),
    tab === 'bookings' ? getBookingsPage(page) : Promise.resolve(null),
    tab === 'leads' ? getLeadsPage(page) : Promise.resolve(null),
  ])

  const tabs = [
    { id: 'conversations', label: 'Conversations' },
    { id: 'bookings', label: 'Bookings' },
    { id: 'leads', label: 'Leads' },
  ] as const

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard
          label="Conversations today"
          value={stats.conversations.today}
          sub={`${stats.conversations.thisWeek} this week · ${stats.conversations.thisMonth} this month`}
        />
        <StatCard
          label="Bookings pending"
          value={stats.bookings.pending}
          sub={`${stats.bookings.confirmed} confirmed · ${stats.bookings.cancelled} cancelled`}
        />
        <StatCard
          label="Leads (new)"
          value={stats.leads.new}
          sub={`${stats.leads.contacted} contacted · ${stats.leads.converted} converted`}
        />
        <StatCard
          label="Escalations this week"
          value={stats.escalatedThisWeek}
          sub="Conversations marked escalated"
        />
      </div>

      {/* Tabs */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="border-b border-slate-200 flex">
          {tabs.map((t) => (
            <Link
              key={t.id}
              href={`?tab=${t.id}&page=1`}
              className={`px-5 py-3 text-sm font-medium transition ${
                tab === t.id
                  ? 'text-navy border-b-2 border-teal -mb-px'
                  : 'text-muted hover:text-navy'
              }`}
            >
              {t.label}
            </Link>
          ))}
        </div>

        <div className="p-4 overflow-x-auto">
          {/* Conversations tab */}
          {tab === 'conversations' && convsData && (
            <>
              <table className="w-full text-sm min-w-[700px]">
                <thead>
                  <tr className="text-left text-xs text-muted uppercase tracking-wider">
                    <th className="pb-2 pr-3 font-medium">Created</th>
                    <th className="pb-2 pr-3 font-medium">User</th>
                    <th className="pb-2 pr-3 font-medium">Audience</th>
                    <th className="pb-2 pr-3 font-medium">Status</th>
                    <th className="pb-2 pr-3 font-medium">Messages</th>
                    <th className="pb-2 pr-3 font-medium">Last message</th>
                    <th className="pb-2 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {convsData.rows.map((row) => (
                    <tr
                      key={row.id}
                      className={`${row.status === 'escalated' ? 'bg-red-50/60' : 'hover:bg-slate-50'} transition`}
                    >
                      <td className="py-2.5 pr-3 text-muted whitespace-nowrap">
                        {relativeTime(row.created_at)}
                      </td>
                      <td className="py-2.5 pr-3 text-navy font-medium">
                        {row.user_name ?? (
                          <span className="text-muted italic">anonymous</span>
                        )}
                      </td>
                      <td className="py-2.5 pr-3">
                        {row.user_audience ? (
                          <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
                            {row.user_audience}
                          </span>
                        ) : (
                          <span className="text-muted">—</span>
                        )}
                      </td>
                      <td className="py-2.5 pr-3">
                        <StatusBadge status={row.status} />
                        {row.reviewed_at && (
                          <span className="ml-1.5 text-xs text-green-600 font-medium">
                            ✓ reviewed
                          </span>
                        )}
                      </td>
                      <td className="py-2.5 pr-3 text-muted">{row.messageCount}</td>
                      <td className="py-2.5 pr-3 text-muted max-w-[200px] truncate">
                        {row.lastMessagePreview ?? '—'}
                      </td>
                      <td className="py-2.5">
                        <Link
                          href={`/admin/agent/conversations/${row.id}`}
                          className="text-xs text-teal hover:text-teal/80 font-medium"
                        >
                          View →
                        </Link>
                      </td>
                    </tr>
                  ))}
                  {convsData.rows.length === 0 && (
                    <tr>
                      <td colSpan={7} className="py-8 text-center text-muted">
                        No conversations yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
              <Pagination page={page} total={convsData.total} tab="conversations" />
            </>
          )}

          {/* Bookings tab */}
          {tab === 'bookings' && bookingsData && (
            <>
              <table className="w-full text-sm min-w-[800px]">
                <thead>
                  <tr className="text-left text-xs text-muted uppercase tracking-wider">
                    <th className="pb-2 pr-3 font-medium">Created</th>
                    <th className="pb-2 pr-3 font-medium">Name</th>
                    <th className="pb-2 pr-3 font-medium">Email</th>
                    <th className="pb-2 pr-3 font-medium">Company</th>
                    <th className="pb-2 pr-3 font-medium">Audience</th>
                    <th className="pb-2 pr-3 font-medium">First proposed</th>
                    <th className="pb-2 pr-3 font-medium">Status</th>
                    <th className="pb-2 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {bookingsData.rows.map((row) => (
                    <tr key={row.id} className="hover:bg-slate-50 transition">
                      <td className="py-2.5 pr-3 text-muted whitespace-nowrap">
                        {relativeTime(row.created_at)}
                      </td>
                      <td className="py-2.5 pr-3 text-navy font-medium">{row.user_name}</td>
                      <td className="py-2.5 pr-3 text-muted">{row.user_email}</td>
                      <td className="py-2.5 pr-3 text-muted">{row.user_company ?? '—'}</td>
                      <td className="py-2.5 pr-3">
                        <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
                          {row.user_audience}
                        </span>
                      </td>
                      <td className="py-2.5 pr-3 text-muted whitespace-nowrap text-xs">
                        {new Date(row.proposed_time_1).toLocaleDateString(undefined, {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </td>
                      <td className="py-2.5 pr-3">
                        <StatusBadge status={row.status} />
                      </td>
                      <td className="py-2.5">
                        <div className="flex items-center gap-2 flex-wrap">
                          <Link
                            href={`/admin/agent/conversations/${row.conversation_id}`}
                            className="text-xs text-teal hover:text-teal/80 font-medium"
                          >
                            Conversation →
                          </Link>
                          {row.status === 'pending' && (
                            <>
                              <BookingStatusButton
                                bookingId={row.id}
                                newStatus="confirmed"
                                label="Confirm"
                                className="bg-green-50 text-green-700 border border-green-200 hover:bg-green-100"
                              />
                              <BookingStatusButton
                                bookingId={row.id}
                                newStatus="cancelled"
                                label="Cancel"
                                className="bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100"
                              />
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                  {bookingsData.rows.length === 0 && (
                    <tr>
                      <td colSpan={8} className="py-8 text-center text-muted">
                        No bookings yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
              <Pagination page={page} total={bookingsData.total} tab="bookings" />
            </>
          )}

          {/* Leads tab */}
          {tab === 'leads' && leadsData && (
            <>
              <table className="w-full text-sm min-w-[800px]">
                <thead>
                  <tr className="text-left text-xs text-muted uppercase tracking-wider">
                    <th className="pb-2 pr-3 font-medium">Created</th>
                    <th className="pb-2 pr-3 font-medium">Name</th>
                    <th className="pb-2 pr-3 font-medium">Email</th>
                    <th className="pb-2 pr-3 font-medium">Company</th>
                    <th className="pb-2 pr-3 font-medium">Audience</th>
                    <th className="pb-2 pr-3 font-medium">Situation</th>
                    <th className="pb-2 pr-3 font-medium">Follow-up</th>
                    <th className="pb-2 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {leadsData.rows.map((row) => (
                    <tr key={row.id} className="hover:bg-slate-50 transition">
                      <td className="py-2.5 pr-3 text-muted whitespace-nowrap">
                        {relativeTime(row.created_at)}
                      </td>
                      <td className="py-2.5 pr-3 text-navy font-medium">{row.user_name}</td>
                      <td className="py-2.5 pr-3 text-muted">{row.user_email}</td>
                      <td className="py-2.5 pr-3 text-muted">{row.user_company ?? '—'}</td>
                      <td className="py-2.5 pr-3">
                        {row.user_audience ? (
                          <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
                            {row.user_audience}
                          </span>
                        ) : (
                          <span className="text-muted">—</span>
                        )}
                      </td>
                      <td className="py-2.5 pr-3 text-muted max-w-[200px] truncate text-xs">
                        {row.user_situation.slice(0, 80)}
                        {row.user_situation.length > 80 ? '…' : ''}
                      </td>
                      <td className="py-2.5 pr-3">
                        <LeadStatusSelect
                          leadId={row.id}
                          currentStatus={row.follow_up_status as 'new' | 'contacted' | 'converted' | 'closed'}
                        />
                      </td>
                      <td className="py-2.5">
                        <Link
                          href={`/admin/agent/conversations/${row.conversation_id}`}
                          className="text-xs text-teal hover:text-teal/80 font-medium"
                        >
                          Conversation →
                        </Link>
                      </td>
                    </tr>
                  ))}
                  {leadsData.rows.length === 0 && (
                    <tr>
                      <td colSpan={8} className="py-8 text-center text-muted">
                        No leads yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
              <Pagination page={page} total={leadsData.total} tab="leads" />
            </>
          )}
        </div>
      </div>
    </div>
  )
}
