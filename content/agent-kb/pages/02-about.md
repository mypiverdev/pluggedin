# About Page

**Route:** `/about`
**Component:** `app/(marketing)/about/page.tsx`

---

## Metadata

```ts
export const metadata = {
  title: 'About — PluggedIn Advisory',
  description: 'PluggedIn Advisory is an embedded advisory firm. Senior human expertise, amplified by intelligent technology, delivered without the overhead of legacy firms.',
  openGraph: {
    title: 'About — PluggedIn Advisory',
    description: 'Embedded advisory across finance, technology, and strategy.',
    images: ['/og/about.png'],
    type: 'website',
  },
}
```

---

## Section 1 — Hero

**Headline:**
Built for the way the world works now.

**Sub-headline:**
PluggedIn Advisory is an embedded advisory firm built around a simple idea: senior human expertise, amplified by intelligent technology, delivered without the overhead of legacy firms.

**Background:** Deep navy with `<HeroPattern />` at 15% opacity.

---

## Section 2 — Our Philosophy

**Eyebrow:** OUR PHILOSOPHY

**Heading:**
Human-led. AI-amplified. Always in that order.

**Body (three paragraphs):**

We believe the best professional services work happens at the intersection of two things that most firms still keep separate — deep human judgment and modern intelligent tooling. The firms above us in size are too institutional to move quickly with AI. The firms beside us in scale are mostly choosing one side or the other. We chose to do both, deliberately and from day one.

What that looks like in practice: senior practitioners hold every decision. AI handles the parts of the work where speed, pattern-matching, and scale matter more than judgment — document review, scenario modeling, first-draft analysis, code analysis, research synthesis. The line between the two is drawn intentionally, communicated clearly, and never crossed without you knowing.

We don't think this is a temporary configuration. We think it's how good professional services work will be done from now on. We built the firm around it. That's what we mean when we say we plug into the system and make it work.

---

## Section 3 — Our Approach

**Eyebrow:** OUR APPROACH

**Heading:**
Customized engagements, never cookie-cutter.

**Body intro:**
Every business has its own gravity. A mid-market manufacturer with a finance-systems gap doesn't need the same engagement as a CDFI delivering technical assistance to its borrowers, or a founder with an AI-built product trying to scale into enterprise contracts. The fundamentals of good work are constant — clarity of scope, senior people, real accountability — but the shape of the engagement should fit the situation.

**Sub-line:** We work three ways:

**Three engagement types as labeled blocks:**

### Project engagements
Defined scope, defined timeline, defined outcome. Productized where the work is repeatable, custom where it isn't.

### Fractional partnerships
Embedded alongside your team for the long arc, scaling our involvement up and down as the business needs.

### Managed delivery
Operational ownership of a function, with a service-level commitment and a clear handback plan when you're ready.

**Connective beat (sits between the three types and the closing paragraph):**
Across all three, the work has the same character. Integration without chaos. Structure without rigidity. Movement with control.

**Closing paragraph:**
Every engagement starts with a conversation about which of these fits, and a written scope before any work begins. No surprise pricing. No expanding teams. No bait and switch.

---

## Section 4 — R&D and Innovation

**Eyebrow:** R&D AND INNOVATION

**Heading:**
The firm we are tomorrow depends on the work we do today.

**Body intro:**
A meaningful share of our time goes into research and development — testing new AI tools and workflows, building internal methodologies, evaluating emerging platforms, and understanding what's coming before our clients have to.

**Sub-line:** This isn't research for its own sake. It's how we stay ahead of three things that matter to the people we work with:

**Three labeled blocks:**

### What's actually working in AI delivery.
The space is moving fast. The tooling that produces real practitioner uplift in a given quarter isn't always the tooling that was best the quarter before. We test continuously, measure honestly, and adopt only what earns its place.

### What's about to become a problem.
Regulatory shifts, security threats, technical debt patterns in AI-generated code, compliance posture for enterprise AI deployments — these all surface faster in deep practitioner work than in industry analysis. When we see it first, we tell you first.

### What our four audiences need next.
Enterprises, growing businesses, funded businesses, and AI-empowered builders all face different versions of the same underlying questions. R&D is how we keep all four practices sharp simultaneously.

**Closing line with link:**
When something we learn is worth sharing, we publish it. Our [Insights](/insights) are where that thinking lives.

---

## Section 5 — Our Network

**Eyebrow:** OUR NETWORK

**Heading:**
A global network, mobilized when it matters.

**Body (three paragraphs):**

Behind every PluggedIn engagement is a network of senior practitioners, industry specialists, and technology experts we mobilize when the work calls for them. The network spans finance, technology, security, regulatory, and industry-specific depth across multiple geographies.

What this means for clients: when an engagement needs depth that goes beyond the practitioners in the room, we don't slow down to hire it or hand it off. We bring it in. The network is structural, not aspirational — built over years of working alongside trusted specialists who deliver to our standard. Embedded delivery, without the bureaucracy.

What this also means: PluggedIn stays lean by design. We don't carry overhead we don't need. The network gives us reach without bureaucracy.

---

## Section 6 — Our Model

**Eyebrow:** OUR MODEL

**Heading:**
One firm. Three offices. Four audiences.

**Body (three paragraphs):**

PluggedIn is structured around three connected service offices — Office of the CFO, Office of the CIO, and Strategy & Transformation — and four distinct audiences who buy our work in different ways.

The structure isn't accidental. Most professional services questions sit at the intersection of finance and technology, with strategy as the connective tissue. Treating these as one firm rather than three separate practices means a single engagement can move fluidly across all three offices when the work demands it. A finance transformation rarely stays purely a finance project. A technology rollout almost always has financial implications. We built the firm to handle that reality without forcing the client to coordinate three different vendors.

The four audiences — enterprises, growing businesses, funded businesses, and AI-empowered builders — share talent, methodology, and IP, but each gets a delivery model tailored to its buyer, scale, and pace. Same standard of work, different shape of engagement.

**Two CTAs side by side:**
- Explore our Services → `/services`
- Explore Who We Serve → `/who-we-serve`

---

## Section 7 — Our Standard

**Eyebrow:** OUR STANDARD

**Heading:**
What we won't compromise on.

**Intro line:**
Three things hold across every engagement, every audience, every office:

**Three blocks (use `<PrincipleBlock />` for visual consistency with home page):**

### Senior practitioners do the work.
The people you meet in the first conversation are the people who deliver. No bait and switch. No layered teams. Direct access to senior judgment is structural.

### AI in our toolkit, judgment in our chair.
AI accelerates the work. Humans decide. Your data stays in enterprise environments configured for zero retention. We're explicit about where AI is used and where it isn't.

### Outcome over hours.
We scope and price every engagement after the discovery call — outcome and scope, not timesheets. You know what you're getting in writing before the work begins.

**Footer link:**
Read our [AI Principles](/ai-principles) →

---

## Section 8 — Memberships and Recognition

**Eyebrow:** MEMBERSHIPS AND RECOGNITION

**Body (kept light at launch, structured for badge addition):**

Microsoft Partner *(badge once approved)*. SOC 2 readiness program *(in progress)*. Active membership in industry associations supporting our work in financial services, energy, technical assistance, and AI delivery *(populated as confirmed)*.

**Implementation note:** Build this section to render badges as a horizontal logo strip when added. For launch, render as a single muted-text paragraph with italicized status notes preserved.

---

## Section 9 — Closing CTA

**Component:** `<CTABlock />`

**Headline:**
Want to see if we're the right partner?

**Sub-headline:**
The fastest way to find out is a conversation. We'll tell you within one call whether we're a fit — and if we're not, we'll often know who is. If we are, we'll plug in and make it work.

**Primary CTA:** Start a Conversation → `/contact`
**Secondary line:** Or read our [AI Principles](/ai-principles) to see exactly how we work.

**Background:** Deep navy with `<HeroPattern />` at 10% opacity.
