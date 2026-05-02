import Link from 'next/link'
import { HeroPattern } from '@/components/brand/HeroPattern'
import { Button } from '@/components/ui/Button'
import { Heading } from '@/components/ui/Heading'

/**
 * HomeClosing — closing CTA block at the bottom of the home page.
 * Deep navy background with HeroPattern at 10% opacity per spec.
 */
export function HomeClosing() {
  return (
    <section className="relative bg-navy overflow-hidden py-section">
      <HeroPattern opacity={0.1} />
      <div className="relative z-10 mx-auto max-w-container px-4 sm:px-6 lg:px-8 text-center">
        <Heading variant="h2" color="light" className="mb-4 max-w-2xl mx-auto">
          Let&apos;s talk about what comes next.
        </Heading>
        <p className="text-lede text-off/70 max-w-xl mx-auto mb-8">
          Whether you&apos;re scaling a business, leading a transformation, deploying capital, or
          building the next thing — start a conversation. We&apos;ll tell you within one call
          whether we&apos;re the right fit. And if we are, we&apos;ll plug in and make it work.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button href="/contact" variant="primary" size="lg">
            Start a Conversation
          </Button>
          <p className="text-sm text-off/50">
            Or read our{' '}
            <Link href="/ai-principles" className="text-teal hover:underline">
              AI Principles
            </Link>{' '}
            to see exactly how we work.
          </p>
        </div>
      </div>
    </section>
  )
}
