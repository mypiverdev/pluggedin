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
        <h1 className="text-hero font-bold text-off max-w-4xl mb-6 text-balance leading-[1.05]">
          Advise. Build.{' '}
          <span className="text-teal">Run.</span>
        </h1>

        <p className="text-lede text-off/75 max-w-2xl mb-10">
          Three practices — finance, technology, strategy. Three engagement shapes — project,
          fractional leadership, full operational ownership. The team depth to take any of them
          from scoping to operating.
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
