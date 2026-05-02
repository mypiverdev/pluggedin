/**
 * TrustStrip — ecosystem / partner / certification trust signals.
 *
 * v1 ships as a near-empty placeholder by design. The slot exists on the
 * homepage (and on services pages where applicable) so the structural
 * shape is in place when verified credentials land. We do NOT claim
 * partnerships, certifications, or memberships we don't yet hold.
 *
 * Future entries (each requires verification before adding):
 * - Microsoft AI Cloud Partner Program (badge + link to verification)
 * - SOC 2 Type II (when the report lands)
 * - ISO 27001 (if pursued)
 * - Industry association memberships
 *
 * Add an entry by appending a TrustEntry to the array below. When the
 * array has zero entries, the component renders nothing (graceful skip).
 *
 * Source-of-truth pattern: this component is the ONLY place trust signals
 * live. If you need a trust signal on another page, import this component
 * — don't duplicate the logic.
 */

interface TrustEntry {
  /** Short label, e.g. "Microsoft AI Cloud Partner" */
  label: string
  /** Verification URL — typically the partner-program registry entry */
  href?: string
  /** Optional eyebrow text — e.g. "Pending verification" until the badge is live */
  status?: string
}

const trustEntries: TrustEntry[] = [
  // Add entries here once verified. Examples (commented out until earned):
  //
  // {
  //   label: 'Microsoft AI Cloud Partner',
  //   href: 'https://partner.microsoft.com/...',
  // },
  // {
  //   label: 'SOC 2 Type II',
  //   status: 'Independently audited',
  // },
]

export function TrustStrip() {
  if (trustEntries.length === 0) {
    return null
  }

  return (
    <section
      aria-label="Trust signals and partnerships"
      className="bg-navy/5 border-y border-slate-brand/15 py-8"
    >
      <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted text-center mb-6">
          Built to enterprise standards
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {trustEntries.map((entry) => {
            const content = (
              <div className="flex flex-col items-center text-center">
                <span className="text-sm font-semibold text-ink">{entry.label}</span>
                {entry.status ? (
                  <span className="text-xs text-muted mt-1">{entry.status}</span>
                ) : null}
              </div>
            )
            return entry.href ? (
              <a
                key={entry.label}
                href={entry.href}
                target="_blank"
                rel="noopener noreferrer"
                className="opacity-80 hover:opacity-100 transition-opacity"
              >
                {content}
              </a>
            ) : (
              <div key={entry.label}>{content}</div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
