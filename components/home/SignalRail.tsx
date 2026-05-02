/**
 * SignalRail — three-signal trust strip.
 * Uses .signal-rail CSS already defined in globals.css.
 * Replaces DifferentiationStrip on the home page.
 */

const signals = [
  'Finance discipline',
  'Technology execution',
  'Strategy that leaves the slide deck',
]

export function SignalRail() {
  return (
    <section className="bg-off py-16 border-y border-slate-brand/10" aria-label="What we do">
      <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-muted mb-10">
          THE WORK, THREE WAYS
        </p>

        {/* Signal labels above the rail */}
        <div className="grid grid-cols-3 gap-4 mb-6 text-center">
          {signals.map((label) => (
            <p key={label} className="text-sm font-semibold text-ink leading-snug">
              {label}
            </p>
          ))}
        </div>

        {/* Animated rail */}
        <div className="signal-rail">
          {signals.map((label) => (
            <span key={label} className="signal-node" aria-hidden="true" />
          ))}
        </div>
      </div>
    </section>
  )
}
