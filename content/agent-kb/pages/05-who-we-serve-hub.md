# Who We Serve Hub Page

**Route:** `/who-we-serve`
**Component:** `app/(marketing)/who-we-serve/page.tsx`

---

## Metadata

```ts
export const metadata = {
  title: 'Who We Serve — PluggedIn Advisory',
  description: 'Four audiences. Different work. Same standard. PluggedIn serves enterprises, growing businesses, funded businesses, and AI-empowered builders.',
  openGraph: {
    title: 'Who We Serve — PluggedIn Advisory',
    description: 'Four audiences. Different work. Same standard.',
    images: ['/og/who-we-serve.png'],
    type: 'website',
  },
}
```

---

## Section 1 — Hero

**Headline:**
Four audiences. Different work. Same standard.

**Sub-headline:**
PluggedIn is built to serve four distinct audiences, each with its own buying motion, scale, and urgency. The voice stays consistent. The standard of work stays consistent. The shape of the engagement adapts to fit.

**Background:** Deep navy with `<HeroPattern />` at 15% opacity.

---

## Section 2 — Why Four

**Eyebrow:** WHY FOUR AUDIENCES

**Heading:**
Why one firm serves four very different audiences.

**Body (three paragraphs):**

Most firms claim to serve "businesses of all sizes." That phrasing is usually a sign that the firm hasn't thought hard about who it actually serves. The leadership team of a $300M industrial company, the founder of an AI-built SaaS product, the executive director of a CDFI delivering capital to small businesses, and the CFO of a public-company subsidiary running a transformation are not interchangeable buyers. They sit in different chairs, face different questions, buy in different ways.

We chose to be explicit about who we work for. Four audiences, named directly. Each gets a delivery model tailored to its scale, urgency, and buying process — but all four share the same talent, the same methodology, and the same standard of senior practitioner work.

The four audiences also share one thing: they're moving forward, not standing still. Whether scaling, transitioning, deploying capital, or building, they need partners who do the work — not consultants who tell them what to do.

---

## Section 3 — The Four Audiences

**Eyebrow:** THE AUDIENCES

**Heading:**
Find your track.

**Four large cards in a 2×2 grid (or stacked on mobile), each linking to its dedicated audience page:**

### For Enterprises
**Headline:** Practitioner depth without the layered hierarchy.
**Blurb:** You're running a complex organization through a meaningful change. Our practitioners sit at the table with your executives and stay through delivery — without the bureaucracy of a global firm or the staffing-agency feel of a generalist consultancy.
**CTA:** For Enterprises → `/who-we-serve/enterprises`

### For Growing Businesses
**Headline:** Past startup. Into scale.
**Blurb:** $5M to $100M businesses where the gaps in finance and technology leadership are starting to cost real money. Fractional, embedded, or full engagement — sized to what you actually need, when you need it.
**CTA:** For Growing Businesses → `/who-we-serve/growing-businesses`

### For Funded Businesses
**Headline:** Implementation, not just coaching.
**Blurb:** Technical assistance to borrowers, portfolio companies, and grantees on behalf of the institutions that fund them — CDFIs, banks, foundations, private equity, state agencies, and accelerator programs. Real work, documented for your reporting.
**CTA:** For Funded Businesses → `/who-we-serve/funded-businesses`

### For AI-Empowered Builders
**Headline:** You built it with AI. Now scale it without breaking it.
**Blurb:** Founders who built fast with Cursor, Bolt, Lovable, Claude Code, or Replit Agent — and now need to scale users, harden security, pass enterprise reviews, raise capital, and keep shipping. We don't replace your AI tooling. We add the senior judgment that lets what you've built stand up to what's coming.
**CTA:** For AI-Empowered Builders → `/who-we-serve/ai-empowered-builders`

---

## Section 4 — The Common Thread

**Eyebrow:** WHAT THEY SHARE

**Heading:**
What every audience gets.

**Body intro:**
Different audiences. Different shapes of engagement. The same standard of work.

**Three labeled blocks (use `<PrincipleBlock />` for visual consistency):**

### Practitioners and operators across finance, technology, and strategy.
Across every audience, the team you meet is the team that delivers — leaders, practitioners, and operators named in the engagement letter. No bait and switch. No layered teams.

### A team for every layer — leaders, practitioners, support — backed by a deep specialist network.
Every audience can pull finance, technology, and strategy expertise into a single engagement. Most engagements cross at least two disciplines. The integration happens inside the firm — not at your project-management overhead.

### Modern delivery infrastructure — current tooling, automation, and a documented method.
Every engagement uses our modern delivery infrastructure — including AI-assisted tooling where contractually allowed — or fully human delivery on request. The choice is yours. The same data protection and the same accountability applies in either mode. See our [AI Principles](/ai-principles) for how that works.

---

## Section 5 — Closing CTA

**Component:** `<CTABlock />`

**Headline:**
Not sure which audience track fits?

**Sub-headline:**
The audiences are guides, not boxes. Some clients fit cleanly into one. Others sit at the intersection of two. Tell us where you are — we'll tell you which track makes sense and how the engagement would shape up.

**Primary CTA:** Start a Conversation → `/contact`
**Secondary line:** Or [explore our services](/services) to see what we deliver.

**Background:** Deep navy with `<HeroPattern />` at 10% opacity.
