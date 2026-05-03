# Home Page

**Route:** `/`
**Component:** `app/(marketing)/page.tsx`

---

## Metadata

```ts
export const metadata = {
  title: 'PluggedIn Advisory — Advise. Build. Run.',
  description: 'Three practices across finance, technology, and strategy in three engagement shapes — project, fractional, full operational ownership. The right team at every level. Modern delivery infrastructure built in.',
  openGraph: {
    title: 'PluggedIn Advisory — Advise. Build. Run.',
    description: 'Three practices across finance, technology, and strategy in three engagement shapes.',
    images: ['/og/home.png'],
    type: 'website',
  },
}
```

---

## Section 1 — Hero

**Component:** `<HomeHero />`

**Headline (display, off-white on navy):**
Advise. Build. Run.

**Sub-headline (lede style):**
Three practices — finance, technology, strategy. Three engagement shapes — project, fractional leadership, full operational ownership. The team depth to take any of them from scoping to operating.

**Trust line (smaller, accents):**
Embedded advisory and delivery. Modern delivery infrastructure built in. Your data and decisions, never out of your control.

**Primary CTA:** Start a Conversation → `/contact`
**Secondary CTA:** See how we work → `/about`

**Background:** Deep navy with `<HeroPattern />` at 15% opacity.

---

## Section 2 — Differentiation Strip

**Component:** `<DifferentiationStrip />`

Four signals on off-white background. No icons. Navy bold label, slate sub-text.

```ts
const signals = [
  {
    label: 'Practitioners and operators across finance, technology, and strategy.',
    sub: 'The people you meet are the people who deliver',
  },
  {
    label: 'A team for every layer — leaders, practitioners, support — backed by a deep specialist network.',
    sub: 'Right-sized depth for what the engagement actually requires',
  },
  {
    label: 'Modern delivery infrastructure — current tooling, automation, and a documented method.',
    sub: 'Built-in productivity without compromising accountability',
  },
]
```

---

## Section 3 — What We Do

**Component:** `<WhatWeDoSection />`

**Eyebrow:** WHAT WE DO

**Heading:**
The work that crosses functions, delivered without coordination overhead.

**Section intro:**
Most firms make you choose between strategic advisors and the people who execute. We don't. PluggedIn delivers finance leadership, technology leadership, and transformation strategy in the same engagement when that's what the work requires — same senior team, no handoff to a second vendor.

**Three cards (pull from `content/services.ts`):**

### Office of the CFO
**Headline:** The full agenda of the modern finance function.
**Blurb:** We lead through transitions, run the close clean, plan the future with rigor, move the cash where it's needed, and navigate the deals that change the trajectory of the business. Whether you need interim leadership through a pivotal moment or an embedded partner for the long arc, we work at every level the work demands.
**Sub-areas:** Lead the Function · Run the Close · Plan the Future · Move the Cash · Navigate the Deal
**CTA:** Explore Office of the CFO → `/services/office-of-the-cfo`

### Office of the CIO
**Headline:** Technology that runs the business and AI that grows it.
**Blurb:** We build the stack you'll scale on, secure the business so customers, regulators, and enterprise buyers trust you, run the operation day to day, ship the product faster than you thought possible, and bring AI agents into the work where they earn their place.
**Sub-areas:** Build the Stack · Secure the Business · Run the Operation · Ship the Product · Adopt the AI
**CTA:** Explore Office of the CIO → `/services/office-of-the-cio`

### Strategy & Transformation
**Headline:** The work that changes the shape of the business.
**Blurb:** We set the direction, steer the transitions, manage the risks that come with growth, and transform the operating model when incremental change isn't enough. Strategy that turns into execution — and execution that holds.
**Sub-areas:** Set the Direction · Steer the Transition · Manage the Risk · Transform the Operating Model
**CTA:** Explore Strategy & Transformation → `/services/strategy-and-transformation`

---

## Section 4 — Who We Serve

**Component:** `<WhoWeServeSection />`

**Eyebrow:** WHO WE SERVE

**Heading:**
Four audiences. Different work. Same standard.

**Section intro:**
Every business has its own gravity. The leadership team of a mid-market manufacturer, the founder of an AI-built SaaS product, the executive director of a CDFI, and the CFO of an enterprise running a transformation — they need different things from a partner. We're built to serve all four.

**Four cards in 2×2 grid (pull from `content/audiences.ts`):**

### For Enterprises
**Headline:** Practitioner depth without the layered hierarchy.
**Blurb:** You're running a complex organization through a meaningful change — a transformation, a transaction, a technology overhaul, an AI adoption push. You need practitioner teams who can sit at the table with your executives and stay through delivery.
**CTA:** For Enterprises → `/who-we-serve/enterprises`

### For Growing Businesses
**Headline:** Past startup. Into scale.
**Blurb:** You're past startup, into scale, and the gaps in finance and technology leadership are starting to cost you. You don't need a Big Four engagement and you can't afford a full-time C-suite for every function. We embed alongside your team.
**CTA:** For Growing Businesses → `/who-we-serve/growing-businesses`

### For Funded Businesses
**Headline:** Implementation, not just coaching.
**Blurb:** You've been funded by a CDFI, a bank, a private equity sponsor, a foundation, a state agency, or an accelerator program — and your funder has invested in your success. We deliver technical assistance to borrowers, portfolio companies, and grantees on behalf of the institutions that back them.
**CTA:** For Funded Businesses → `/who-we-serve/funded-businesses`

### For AI-Empowered Builders
**Headline:** You built it with AI. Now scale it without breaking it.
**Blurb:** You built something real with Cursor, Bolt, Lovable, Claude Code, or Replit Agent. Now you need to scale users, harden security, pass enterprise reviews, raise capital, and keep shipping fast. We don't replace your AI tooling — we add the senior judgment that lets what you've built stand up to what's coming.
**CTA:** For AI-Empowered Builders → `/who-we-serve/ai-empowered-builders`

---

## Section 5 — How We Work

**Component:** `<HowWeWorkSection />`

**Eyebrow:** HOW WE WORK

**Heading:**
Built for the way work actually gets done now.

**Three columns:**

### Direct access to the team that delivers
The team you meet in the first conversation is the team that delivers the work — engagement letter names every practitioner involved. No bait and switch. No layered teams pushing decisions up a chain you can't see. Direct access by structural design — because that's how good work happens.

### Productized Engagements
We publish scope and price ranges for the engagements that can be productized — sprints, audits, foundation work, investor-ready packages. You know what you're getting before the call. The custom work stays custom; the rest moves at the speed of decision.

### A Network Behind Every Engagement
Behind every PluggedIn engagement is a global network of senior practitioners, industry specialists, and technology experts we mobilize when the work calls for them. Industry depth, regulatory fluency, technical specialization — accessed quickly, integrated cleanly, and never bolted on at the end. Embedded delivery without the overhead.

---

## Section 6 — AI in Our Toolkit

**Component:** `<AIToolkitSection />`

**Eyebrow:** OUR POSITION ON AI

**Heading:**
AI in our toolkit. Judgment in our chair.

**Opening body:**
We're a firm that uses AI in delivery — and we're explicit about it. Our practitioners use AI tools every day to read documents faster, model scenarios deeper, draft cleaner analysis, and free their time for the work that actually requires them. That practitioner experience is also what we bring to your AI conversations. When you're trying to figure out where AI fits in your business, what it costs to deploy responsibly, and what risks come with it — we've worked through those questions ourselves and we'll work through them with you.

**Three Principles block (use `<PrincipleBlock />` × 3):**

### Humans decide. AI accelerates.
Senior practitioners hold every meaningful judgment. AI is the productivity layer beneath that judgment, never above it.

### Your data stays yours.
We use enterprise tools with zero data retention. Your information is never used to train external models, never shared across our engagements, and never retained beyond your project.

### Transparency by default.
We're explicit about where AI is used in our work and where it isn't. You'll never wonder whether the analysis came from a person or a prompt — because we'll tell you, in writing.

**Two-mode subsection (visually distinct, side-by-side cards):**

**Sub-heading:** Two ways to work with us. The choice is yours.

### AI-Amplified Delivery — Default
Senior practitioners use AI tools internally to deliver faster and deeper. Strict data governance. Human accountability on every decision. This is how most engagements run.

### AI-Free Delivery — On request
Fully human delivery — for engagements where regulatory caution, internal policy, or personal preference calls for it. Same senior practitioners. Slower turnaround, premium pricing. Same data protection either way.

**Closing line:**
Either way, the choice is yours.

**CTA:** Read our full AI Principles → `/ai-principles`

---

## Section 7 — Insights Teaser

**Component:** `<InsightsTeaser />`

**Eyebrow:** INSIGHTS

**Heading:**
What we're thinking about.

**Three featured article cards** (pull the latest three from `content/insights/`). Until each article slug exists, link the cards to `/insights`:

```ts
const featuredArticles = [
  {
    title: 'Two ways to work with us — and why the choice matters',
    eyebrow: 'AI Strategy',
    href: '/insights/two-ways-to-work-with-us',
  },
  {
    title: 'Why most CDFI technical assistance falls short — and what implementation-grade TA actually looks like',
    eyebrow: 'Funded Businesses',
    href: '/insights/cdfi-technical-assistance-implementation',
  },
  {
    title: 'The four walls AI-built businesses hit at scale',
    eyebrow: 'AI-Empowered Builders',
    href: '/insights/four-walls-ai-built-businesses-hit',
  },
]
```

**Footer link:** See all Insights → `/insights`

---

## Section 8 — Closing CTA

**Component:** `<HomeClosing />` using `<CTABlock />`

**Headline:**
Let's talk about what comes next.

**Sub-headline:**
Whether you're scaling a business, leading a transformation, deploying capital, or building the next thing — start a conversation. We'll tell you within one call whether we're the right fit. And if we are, we'll plug in and make it work.

**Primary CTA:** Start a Conversation → `/contact`
**Secondary line:** Or read our [AI Principles](/ai-principles) to see exactly how we work.

**Background:** Deep navy with `<HeroPattern />` at 10% opacity.

---

## Section 9 — Footer (verify already-built footer matches)

**Tagline above columns:**
Advise. Build. Run.

**Sub-tagline (60% opacity navy text, smaller):**
Three practices across finance, technology, and strategy.

**Three columns:**
- **Services** — Office of the CFO / Office of the CIO / Strategy & Transformation
- **Who We Serve** — For Enterprises / For Growing Businesses / For Funded Businesses / For AI-Empowered Builders
- **Company** — About / Insights / AI Principles / Contact

**Microsoft Partner badge slot** (placeholder until approved).
**Legal row:** Copyright, Privacy, Terms.
**Subtle 1px teal accent line** above footer content.
