/**
 * DifferentiationStrip — four-signal trust strip.
 * Off-white background. Navy bold label, slate sub-text. No icons per spec.
 */

const signals = [
  {
    label: 'Senior practitioners do the work',
    sub: 'The people you meet are the people who deliver',
  },
  {
    label: 'AI accelerates, never decides',
    sub: 'Judgment stays human, always',
  },
  {
    label: 'Your data stays yours',
    sub: 'Enterprise tooling, zero data retention, no training on your information',
  },
  {
    label: 'Productized engagements',
    sub: 'Clear scope, clear price, clear outcomes',
  },
]

export function DifferentiationStrip() {
  return (
    <section className="bg-off py-8 border-y border-slate-brand/10" aria-label="Key differentiators">
      <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          {signals.map((signal) => (
            <div key={signal.label} className="text-center">
              <p className="text-sm font-semibold text-ink mb-1">{signal.label}</p>
              <p className="text-xs text-muted">{signal.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
