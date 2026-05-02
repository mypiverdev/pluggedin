import { Button } from '@/components/ui/Button'
import { HeroVideo } from '@/components/brand/HeroVideo'

/**
 * HomeHero — primary hero section.
 * Deep navy + abstract motion-lines video background at 70% navy overlay
 * for legibility. Reduced-motion paused via HeroVideo.
 */
export function HomeHero() {
  return (
    <section className="relative bg-navy overflow-hidden min-h-[70vh] flex items-center">
      <HeroVideo
        src="/video/hero-motion-lines.mp4"
        overlayOpacity={0.72}
      />

      <div className="relative z-10 mx-auto max-w-container px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <h1 className="text-hero font-bold text-off max-w-3xl mb-6 text-balance leading-[1.05]">
          Human-led.{' '}
          <span className="text-teal">AI-amplified.</span>
        </h1>

        <p className="text-lede text-off/75 max-w-2xl mb-6">
          PluggedIn Advisory partners with business leaders — CFOs, CIOs, founders, funders
          (lenders, private equity, grant providers), and teams across every function — to
          do the work that moves the business forward. Finance, technology, and strategy under one roof.
        </p>

        {/* Trust line */}
        <p className="text-sm text-muted mb-10">
          Embedded advisory. Senior practitioners doing the work. Engagement scope and data handling
          locked in writing —{' '}
          <a href="/ai-principles" className="text-teal hover:underline">
            see our AI Principles
          </a>
          .
        </p>

        <div className="flex flex-wrap gap-4">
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
      </div>
    </section>
  )
}
