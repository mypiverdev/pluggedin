import { Button } from '@/components/ui/Button'
import { HeroVideo } from '@/components/brand/HeroVideo'
import { HeroMotion } from '@/components/brand/HeroMotion'

/**
 * HomeHero — primary hero section, split-pane layout (PR 5).
 *
 * Desktop (lg+): grid-cols-2.
 *   Left  — copy stack: eyebrow, H1, sub-lede, CTAs, trust line.
 *   Right — HeroMotion animated SVG visual anchor.
 *
 * Mobile (<lg): single column; copy first, HeroMotion below (hidden below sm).
 *
 * HeroVideo stays as full-bleed ambient background across both columns
 * (Option A). The 72% navy overlay provides legibility; HeroMotion renders
 * in front of it on the right pane via z-index layering.
 *
 * Reduced-motion: HeroVideo pauses (handled in HeroVideo); HeroMotion CSS
 * animations freeze (handled globally in globals.css @media prefers-reduced-motion).
 */
export function HomeHero() {
  return (
    <section className="relative bg-navy overflow-hidden min-h-[85vh] flex items-center">
      {/* Full-bleed ambient video background — sits behind both columns */}
      <HeroVideo
        src="/video/hero-motion-lines.mp4"
        overlayOpacity={0.72}
      />

      {/* Split-pane content grid — z-10 to sit above the video overlay */}
      <div className="relative z-10 w-full mx-auto max-w-container px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-0">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center lg:min-h-[85vh] lg:py-28">

          {/* ── Left column: copy stack ── */}
          <div className="flex flex-col justify-center">
            {/* H1 — locked invariant: "Advise. Build. Run." */}
            <h1 className="text-hero font-bold text-off max-w-xl mb-6 text-balance leading-[1.05]">
              Advise. Build.{' '}
              <span className="text-teal">Run.</span>
            </h1>

            {/* Sub-lede — locked invariant */}
            <p className="text-lede text-off/75 max-w-lg mb-10">
              Domain expertise and delivery depth — across finance, technology, and strategy.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mb-10">
              <Button href="/contact" variant="primary" size="lg">
                Start a Conversation
              </Button>
              <Button
                href="/about"
                variant="secondary"
                size="lg"
                className="border-off/30 text-off hover:bg-off/10 hover:text-off"
              >
                See how we work
              </Button>
            </div>

            {/* Trust line */}
            <p className="text-xs text-off/50 tracking-wide max-w-md">
              Embedded advisory. Practitioner teams that do the work. Your data and
              decisions, never out of your control.
            </p>
          </div>

          {/* ── Right column: HeroMotion visual anchor ── */}
          {/* Hidden on mobile (<sm) to avoid cramped layout at 375px.
              Shown sm: and up as a stacked element below copy.
              On lg: it sits in the right grid column alongside copy. */}
          <div className="hidden sm:flex lg:flex items-center justify-center mt-12 lg:mt-0">
            <div className="w-full max-w-md lg:max-w-lg">
              <HeroMotion variant="home" />
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
