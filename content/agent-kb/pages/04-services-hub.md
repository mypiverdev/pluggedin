# Services Hub Page

**Route:** `/services`
**Component:** `app/(marketing)/services/page.tsx`

---

## Metadata

```ts
export const metadata = {
  title: 'Services — PluggedIn Advisory',
  description: 'Three offices, one firm. Office of the CFO, Office of the CIO, and Strategy & Transformation. Embedded advisory across finance, technology, and strategy.',
  openGraph: {
    title: 'Services — PluggedIn Advisory',
    description: 'Three offices. One firm. The full picture.',
    images: ['/og/services.png'],
    type: 'website',
  },
}
```

---

## Section 1 — Hero

**Headline:**
Senior leadership across the work that crosses functions.

**Sub-headline:**
Most consequential work doesn't stay neatly inside finance, technology, or strategy. PluggedIn delivers across the boundary, with the same senior team holding the integration. When an engagement crosses functions, the handoff happens inside the firm — not between vendors.

**Background:** Deep navy with `<HeroPattern />` at 15% opacity.

---

## Section 2 — How the Offices Work

**Eyebrow:** HOW THIS WORKS

**Heading:**
Why the work crosses functions, and why the firm is built that way.

**Body (three paragraphs):**

Most professional services questions sit at the intersection of finance and technology. A finance transformation rarely stays purely a finance project. A technology rollout almost always has financial implications. A strategic shift demands changes to both.

We built PluggedIn around that reality. Three offices share talent, methodology, and senior practitioners — but each office holds the depth required for serious work in its domain. When an engagement starts in one office and discovers it needs another, the handoff happens inside the firm. No second vendor to onboard, no scope-of-work negotiations across firms, no orphaned context.

This is what "embedded advisory" looks like in practice. Finance, technology, and strategy as one operating system, mobilized for your business as the engagement requires.

---

## Section 3 — The Three Offices

**Eyebrow:** WHAT WE DO

**Heading:**
The work, by office.

**Three large cards stacked vertically (or in a row on desktop), each with a richer treatment than the home-page version:**

### Office of the CFO

**Headline:** The full agenda of the modern finance function.

**Body:**
We lead through transitions, run the close clean, plan the future with rigor, move the cash where it's needed, and navigate the deals that change the trajectory of the business. Whether you need interim leadership through a pivotal moment or an embedded partner for the long arc, we work at every level the work demands.

**Sub-areas (with brief descriptions):**
- **Lead the Function** — strategic financial leadership through transitions, transactions, and growth phases
- **Run the Close** — controllership, accounting, financial reporting, audit support
- **Plan the Future** — FP&A, forecasting, budgeting, capital planning
- **Move the Cash** — treasury, working capital, liquidity operations
- **Navigate the Deal** — M&A support, due diligence, transaction readiness, post-merger integration

**CTA:** Explore Office of the CFO → `/services/office-of-the-cfo`

---

### Office of the CIO

**Headline:** Technology that runs the business and AI that grows it.

**Body:**
We build the stack you'll scale on, secure the business so customers, regulators, and enterprise buyers trust you, run the operation day to day, ship the product faster than you thought possible, and bring AI agents into the work where they earn their place.

**Sub-areas:**
- **Build the Stack** — modern architecture, ERP, cloud foundation, financial systems
- **Secure the Business** — cybersecurity, compliance readiness, risk management
- **Run the Operation** — managed services, IT operations, workforce technology
- **Ship the Product** — software engineering, SDLC, AI engineering, product delivery
- **Adopt the AI** — AI strategy, agent design, governance, deployment, adoption

**CTA:** Explore Office of the CIO → `/services/office-of-the-cio`

---

### Strategy & Transformation

**Headline:** The work that changes the shape of the business.

**Body:**
We set the direction, steer the transitions, manage the risks that come with growth, and transform the operating model when incremental change isn't enough. Strategy that turns into execution — and execution that holds.

**Sub-areas:**
- **Set the Direction** — business strategy, market analysis, capital strategy
- **Steer the Transition** — M&A advisory, integration, divestiture, transaction support
- **Manage the Risk** — compliance, controls, internal audit, enterprise risk
- **Transform the Operating Model** — digital transformation, process redesign, organizational change

**CTA:** Explore Strategy & Transformation → `/services/strategy-and-transformation`

---

## Section 4 — How Engagements Are Shaped

**Eyebrow:** ENGAGEMENT MODELS

**Heading:**
Three ways we work.

**Body intro:**
Every engagement at PluggedIn fits into one of three shapes. The right shape depends on what the work needs — not on what's easiest to sell.

**Three labeled blocks:**

### Project engagements
Defined scope, defined timeline, defined outcome. Productized where the work is repeatable, custom where it isn't. Best when the work is bounded and the deliverable is clear.

### Fractional partnerships
Embedded alongside your team for the long arc. Scaling our involvement up and down as the business needs. Best when senior expertise needs to be present on an ongoing cadence but not at full-time scale.

### Managed delivery
Operational ownership of a function or initiative, with a service-level commitment and a clear handback plan. Best when the business needs full operational coverage of a function, often temporarily.

**Closing line:**
Most of our engagements settle into one shape, then evolve. A project sometimes becomes a fractional partnership. A fractional partnership sometimes graduates into managed delivery. We adjust as the work tells us to.

---

## Section 5 — Closing CTA

**Component:** `<CTABlock />`

**Headline:**
Not sure which office fits your situation?

**Sub-headline:**
Tell us where you are and what's stuck. We'll tell you within one conversation which office to start in — and whether the work crosses into others.

**Primary CTA:** Start a Conversation → `/contact`
**Secondary line:** Or read about [who we serve](/who-we-serve) to find your audience track.

**Background:** Deep navy with `<HeroPattern />` at 10% opacity.
