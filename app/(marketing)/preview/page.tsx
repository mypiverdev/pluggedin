import type { Metadata } from 'next'
import Image from 'next/image'
import { AnimatedMark } from '@/components/brand/AnimatedMark'
import { Container } from '@/components/layout/Container'
import { Section } from '@/components/ui/Section'
import { Heading } from '@/components/ui/Heading'
import { Eyebrow } from '@/components/ui/Eyebrow'

/**
 * /preview — internal asset review page. NOT linked from nav.
 * Shows operator-candidate visual assets in their intended context
 * so the operator can pick which to ship.
 */

export const metadata: Metadata = {
  title: 'Preview — Visual Assets',
  robots: { index: false, follow: false },
}

const photos = [
  {
    src: '/photos/team-09-about-whiteboard.jpg',
    name: 'Team at whiteboard with financial charts',
    photographer: 'Karola G',
    use: 'About hero / Office of CFO',
    note: 'Strongest finance-specific shot — 3 people, real chart content, standing working posture',
  },
  {
    src: '/photos/team-02-home-candid.jpg',
    name: 'Candid Unsplash team',
    photographer: 'Annie Spratt',
    use: 'Home mid-section',
    note: 'Strongest editorial — genuinely documentary, headphones visible, grey palette',
  },
  {
    src: '/photos/team-08-cfo-charts.jpg',
    name: '3 colleagues reviewing financial charts',
    photographer: 'Karola G',
    use: 'Office of CFO',
    note: 'Modern office, natural light, business casual, collaborative body language',
  },
  {
    src: '/photos/team-01-cio-proof-tech.jpg',
    name: '4 people at Proof Technologies office',
    photographer: 'Austin Distel',
    use: 'Office of CIO',
    note: '3 with laptops + person at whiteboard, real company context',
  },
  {
    src: '/photos/team-06-cio-paired-eng.jpg',
    name: '2 men at dual-monitor workstation',
    photographer: 'Shamin Haky',
    use: 'Office of CIO (paired engineering)',
    note: 'Code review setting, focused technical collaboration',
  },
  {
    src: '/photos/team-07-cio-monitors.jpg',
    name: '2 men at multi-monitor setup',
    photographer: 'Alvaro Reyes',
    use: 'Office of CIO',
    note: 'Coder/engineer collaboration, neutral grey office',
  },
  {
    src: '/photos/team-03-strategy-3men.jpg',
    name: '3 men at office table with laptops',
    photographer: 'Austin Distel',
    use: 'Strategy & Transformation',
    note: 'Consulting/startup context, neutral tones',
  },
  {
    src: '/photos/team-11-enterprise-presentation.jpg',
    name: 'Group examining charts on presentation screen',
    photographer: 'Srijonism',
    use: 'For Enterprises',
    note: 'Casual business attire, engaged with displayed data',
  },
  {
    src: '/photos/team-04-builders-startup.jpg',
    name: 'IT startup meeting in Lviv',
    photographer: 'Lyubomyr Reverchuk',
    use: 'For AI-Empowered Builders',
    note: 'Young professionals, multiple laptops, bright modern office',
  },
  {
    src: '/photos/team-05-funded-leaders.jpg',
    name: 'Group at white table, brick wall office',
    photographer: 'Sable Flow',
    use: 'For Funded Businesses',
    note: 'FLAG: agent suggested visual confirmation — may lean creative-agency aesthetic',
  },
  {
    src: '/photos/team-10-insights-topdown.jpg',
    name: 'Top-down view of financial reports + people',
    photographer: 'Tiger Lily',
    use: 'Insights divider / texture',
    note: 'Aerial composition, breaks up usual eye-level grid',
  },
]

export default function PreviewPage() {
  return (
    <div>
      <Section variant="dark" className="py-16">
        <Container>
          <Eyebrow>INTERNAL · NOT FOR RELEASE</Eyebrow>
          <Heading variant="display" className="text-off mt-2 mb-4">
            Visual asset preview
          </Heading>
          <p className="text-off/75 max-w-2xl">
            Candidate hero videos, audience photography, and brand-mark animation. Browse, then
            tell me which to keep.
          </p>
        </Container>
      </Section>

      {/* Hero video options */}
      <Section className="bg-navy py-16">
        <Container>
          <Eyebrow className="text-teal">HERO VIDEO · OPTION A (currently live on home)</Eyebrow>
          <Heading variant="h2" className="text-off mt-2 mb-6">
            Motion lines on black
          </Heading>
          <div className="relative aspect-video rounded-lg overflow-hidden border border-slate-brand/40">
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="absolute inset-0 w-full h-full object-cover"
            >
              <source src="/video/hero-motion-lines.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-navy/70" />
            <div className="absolute inset-0 flex items-center justify-center">
              <p className="text-off text-2xl font-semibold">As it would render in the home hero</p>
            </div>
          </div>
          <p className="text-off/60 text-sm mt-3">
            File: <code className="text-teal">/video/hero-motion-lines.mp4</code> · 17 MB ·
            Pexels License (commercial use, no attribution required)
          </p>
        </Container>

        <Container className="mt-16">
          <Eyebrow className="text-teal">HERO VIDEO · OPTION B (alternative)</Eyebrow>
          <Heading variant="h2" className="text-off mt-2 mb-6">
            Blue particle wave
          </Heading>
          <div className="relative aspect-video rounded-lg overflow-hidden border border-slate-brand/40">
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="absolute inset-0 w-full h-full object-cover"
            >
              <source src="/video/hero-blue-particles.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-navy/70" />
            <div className="absolute inset-0 flex items-center justify-center">
              <p className="text-off text-2xl font-semibold">If we swap to this one instead</p>
            </div>
          </div>
          <p className="text-off/60 text-sm mt-3">
            File: <code className="text-teal">/video/hero-blue-particles.mp4</code> · 6.5 MB ·
            Pexels License
          </p>
        </Container>
      </Section>

      {/* Animated brand mark */}
      <Section className="bg-navy py-16 border-t border-slate-brand/30">
        <Container>
          <Eyebrow className="text-teal">ANIMATION · CSS-ONLY, ZERO DEPS</Eyebrow>
          <Heading variant="h2" className="text-off mt-2 mb-6">
            Brand mark, drawing-loop
          </Heading>
          <div className="bg-navy rounded-lg p-12 flex items-center justify-center border border-slate-brand/40">
            <AnimatedMark theme="dark" width={400} />
          </div>
          <p className="text-off/60 text-sm mt-3 max-w-2xl">
            Each of the three strokes draws over 2.4s on a 7s loop, staggered. Pauses fully drawn
            for ~3s. Pure CSS — no JS, no library, no network cost beyond the inline SVG. Respects{' '}
            <code className="text-teal">prefers-reduced-motion</code> (freezes at fully drawn).
          </p>
        </Container>
      </Section>

      {/* Photo gallery — round 2 (collaborative teams, finance + tech) */}
      <Section className="bg-off py-16">
        <Container>
          <Eyebrow>COLLABORATIVE TEAM PHOTOGRAPHY · CANDIDATES</Eyebrow>
          <Heading variant="h2" className="text-navy mt-2 mb-4">
            Eleven photos: teams working on finance and technology
          </Heading>
          <p className="text-navy/70 max-w-2xl mb-2">
            Multiple people in frame, documentary style, no handshakes/suits/fake-smiles. Each
            photo tagged with a suggested page placement. License: Unsplash + Pexels free —
            commercial use, no attribution required.
          </p>
          <p className="text-navy/60 text-sm mb-10">
            The previous solo-subject batch is moved to{' '}
            <code className="text-teal">/photos/_solo-rejected/</code> — kept for reference, not in
            rotation.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {photos.map((p) => (
              <figure key={p.src} className="border border-slate-brand/15 rounded-lg overflow-hidden bg-white">
                <div className="relative aspect-[3/2] bg-slate-brand/10">
                  <Image
                    src={p.src}
                    alt={p.name}
                    fill
                    className="object-cover"
                    sizes="(min-width: 768px) 50vw, 100vw"
                  />
                </div>
                <figcaption className="p-4">
                  <div className="font-semibold text-navy">{p.name}</div>
                  <div className="text-sm text-muted mt-1">
                    Photo by {p.photographer}
                  </div>
                  <div className="text-sm text-teal font-medium mt-2">→ {p.use}</div>
                  <p className="text-xs text-navy/60 mt-2 italic">{p.note}</p>
                  <code className="text-xs text-muted mt-2 block">{p.src}</code>
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-navy py-16">
        <Container>
          <Eyebrow className="text-teal">DECISIONS NEEDED</Eyebrow>
          <Heading variant="h2" className="text-off mt-2 mb-6">
            Tell me which to keep
          </Heading>
          <ul className="text-off/80 space-y-3 max-w-2xl">
            <li>
              <strong className="text-off">Hero video:</strong> A (motion lines) or B (blue
              particles)? Currently A is live on the home page.
            </li>
            <li>
              <strong className="text-off">Photos:</strong> which of the 5 to keep, which to drop.
              Tell me which audience/service page each belongs on.
            </li>
            <li>
              <strong className="text-off">Animated mark:</strong> ship it on the home hero (replacing
              the static logo)? Or keep it as a one-off accent somewhere else?
            </li>
            <li>
              <strong className="text-off">Anything else:</strong> Lottie animations for the four
              brand-essence concepts (Integration / Focus / Growth / Partnership) are still
              available — research-agent gave search criteria but LottieFiles blocks programmatic
              browse. Tell me if you want me to wire a Lottie pipeline anyway.
            </li>
          </ul>
        </Container>
      </Section>
    </div>
  )
}
