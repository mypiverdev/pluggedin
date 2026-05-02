/**
 * SignalRail — static three-pillar proof strip.
 * Replaces the animated wire-and-node SVG with three defensible proof claims.
 * No animation, no icons — pure editorial credibility.
 */

const pillars = [
  {
    claim: 'Practitioners and operators across finance, technology, and strategy.',
  },
  {
    claim:
      'A team for every layer — leaders, practitioners, support — backed by a deep specialist network.',
  },
  {
    claim: 'Modern delivery infrastructure — current tooling, automation, and a documented method.',
  },
]

export function SignalRail() {
  return (
    <section className="bg-off py-16 border-y border-slate-brand/10" aria-label="What we do">
      <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-muted mb-10">
          THE WORK, THREE WAYS
        </p>

        <div className="grid gap-8 lg:grid-cols-3">
          {pillars.map((pillar, i) => (
            <div key={i} className="text-center lg:text-left">
              <p className="text-sm font-semibold text-ink leading-snug">{pillar.claim}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
