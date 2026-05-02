import Image from 'next/image'

/**
 * TrustStrip — ecosystem / partner / certification trust signals.
 *
 * Each entry renders as a linked logo (when logoPath is provided) or as
 * text. When the array has zero entries the component renders nothing —
 * graceful skip so the homepage slot doesn't leave visual dead air.
 *
 * Source-of-truth: this component is the ONLY place trust signals live.
 *
 * Verified entries only — do not add until credential is confirmed:
 * - Microsoft AI Cloud Partner Program: application submitted, badge pending
 * - SOC 2 Type II: when the report lands
 */

interface TrustEntry {
  /** Short label / accessible alt text */
  label: string
  /** Path to logo PNG/SVG in /public — optional; falls back to text */
  logoPath?: string
  /** Verification or partner URL */
  href?: string
  /** rel attribute for external links */
  rel?: string
  /** target attribute for external links */
  target?: string
  /** Optional status eyebrow e.g. "Pending verification" */
  status?: string
}

const trustEntries: TrustEntry[] = [
  {
    label: 'Accede — Technology Partner',
    logoPath: '/brand/partners/accede-logo.png',
    href: 'https://accede.dev',
    rel: 'noopener noreferrer',
    target: '_blank',
  },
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
          Technology Partners
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {trustEntries.map((entry) => {
            const content = entry.logoPath ? (
              <Image
                src={entry.logoPath}
                alt={entry.label}
                width={106}
                height={29}
                className="h-7 w-auto object-contain sm:h-8"
                style={{ maxHeight: '32px' }}
              />
            ) : (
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
                target={entry.target}
                rel={entry.rel}
                aria-label={entry.label}
                className="opacity-70 hover:opacity-100 transition-opacity"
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
