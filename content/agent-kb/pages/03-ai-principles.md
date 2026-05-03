# AI Principles Page

**Route:** `/ai-principles`
**Component:** `app/(marketing)/ai-principles/page.tsx`

This page is the trust foundation for the entire firm. The home page and About page point here three or more times. Treat with care — every operational claim on this page is contractually meaningful.

---

## Metadata

```ts
export const metadata = {
  title: 'AI Principles — PluggedIn Advisory',
  description: 'How we use AI in delivery, what AI never does in our work, and how your data stays yours. Two delivery modes — the choice is yours.',
  openGraph: {
    title: 'AI Principles — PluggedIn Advisory',
    description: 'AI in our toolkit. Judgment in our chair. Two delivery modes — the choice is yours.',
    images: ['/og/ai-principles.png'],
    type: 'website',
  },
}
```

---

## Section 1 — Hero

**Headline:**
AI in our toolkit. Judgment in our chair.

**Sub-headline:**
We're a firm that uses AI in delivery. That choice is deliberate, governed, and transparent. This page tells you exactly how.

**Background:** Deep navy with `<HeroPattern />` at 18% opacity (slightly denser than home page — this is the technical center of gravity for the firm).

---

## Section 2 — Our Position

**Eyebrow:** WHERE WE STAND

**Heading:**
Our position on AI in professional services.

**Body (four paragraphs):**

AI is the most consequential shift in professional services since the spreadsheet. It's also the most misunderstood. Most firms are doing one of two things — bragging about being "AI-first" without saying what that means, or staying quiet about AI altogether and hoping no one asks.

Neither serves clients well.

We chose a third path. We use AI deliberately in our own delivery, we govern it strictly, and we're explicit about where it shows up and where it doesn't. That practitioner experience is also what we bring to the AI conversations our clients are now having about their own businesses. We've felt the friction of deploying AI in regulated work, the trade-offs between different tools, and the discipline required to keep humans in charge of consequential decisions. When we advise on your AI strategy, that experience is what we bring to the table — not theory, but practice.

This page documents how we work. It will be updated when our tooling or practices change, and the change history will be visible here.

---

## Section 3 — Three Principles

**Eyebrow:** THREE PRINCIPLES

**Heading:**
Three principles guide our work.

**Three equal blocks (use `<PrincipleBlock />` × 3):**

### Humans decide. AI accelerates.
Senior practitioners hold every meaningful judgment in our work. AI is the productivity layer beneath that judgment, never above it. We use AI to read more documents, model more scenarios, draft cleaner analysis, and free our practitioners for the work that actually requires them. The decisions, the recommendations, and the accountability stay with the person.

### Your data stays yours.
We use enterprise AI tools configured for zero data retention. Your information is never used to train external models, never shared across our other engagements, and never retained beyond your project. We sign NDAs by default and BAAs, DPAs, or industry-specific data-handling addenda when your work calls for them.

### Transparency by default.
We're explicit about where AI is used in our work and where it isn't. Every engagement letter names the delivery mode and the tooling involved. You'll never wonder whether the analysis came from a person or a prompt — because we'll tell you, in writing, at the start.

---

## Section 4 — Two Delivery Modes

**Eyebrow:** DELIVERY MODES

**Heading:**
Two ways to work with us. The choice is yours.

**Intro:**
Every engagement is delivered in one of two modes. The client picks the mode at the start. The choice is documented in the engagement letter. Modes can be switched mid-engagement when the work calls for it.

**Side-by-side comparison cards:**

### Mode 1 — AI-Amplified Delivery (default)

**Who it's for:** Most engagements. Clients who want maximum velocity without losing senior judgment or data control.

**How it works:**
- Senior practitioners use enterprise AI tools internally throughout the engagement
- AI handles document review, scenario modeling, first-draft analysis, code analysis, research synthesis, and similar high-leverage tasks
- Senior practitioners review every output before it leaves our shop
- All AI tooling is configured for zero data retention; no client data is used for model training
- Final decisions, recommendations, and deliverables are signed off by the practitioner, not the model

**What it includes:**
- Faster turnaround through AI-assisted document review, scenario modeling, and structured analysis
- Deeper analysis (more scenarios modeled, more documents reviewed, more iterations)
- The same data protection as Mode 2
- Same practitioners as Mode 2

**Pricing:** Standard productized engagement pricing.

### Mode 2 — AI-Free Delivery (on request)

**Who it's for:** Clients with regulatory caution, internal AI policies, sensitive data classifications, or personal preference for human-only delivery. Common in highly regulated industries, public-sector work, and engagements with strict data residency requirements.

**How it works:**
- Same senior practitioners as Mode 1
- AI tooling is disabled in the practitioner's working environment for the duration of the engagement
- All work — research, analysis, drafting, modeling, review — is performed without AI assistance
- Audit trail confirming AI-free delivery is provided on request

**What it includes:**
- Documented AI-free delivery posture (useful for client compliance files)
- Same data protection as Mode 1
- Same senior practitioners as Mode 1

**Pricing:** Premium pricing reflects the additional practitioner hours required when AI-assisted productivity tooling is disabled. Specific pricing is set per engagement during scoping — not a punitive surcharge, but a real cost of delivery without the productivity layer.

**Mode-switching note (after the cards):**
Either direction, at any point, with notice. Clients sometimes start in Mode 2 and move to Mode 1 once they see how the firm handles AI governance. Others start in Mode 1 and switch to Mode 2 for a specific phase — typically regulatory submissions, audit support, or sensitive transactions.

---

## Section 5 — What AI Does in Our Work

**Eyebrow:** WHERE AI SHOWS UP

**Heading:**
What AI does in our work.

**Intro:**
AI accelerates the parts of professional services work where speed, scale, and pattern-recognition matter more than judgment. Specifically:

**Six labeled blocks:**

### Document review and synthesis
Reading through contracts, financial statements, audit work papers, regulatory filings, board materials, technical documentation, and case files faster than a human can — and surfacing the relevant signal for practitioner review.

### Scenario modeling
Running more financial scenarios, sensitivity analyses, valuation models, and forecast variants than would be feasible by hand — so the practitioner has a wider range of options to evaluate.

### First-draft analysis
Producing initial drafts of memos, summaries, comparison tables, and structured analyses that the practitioner then refines, corrects, and signs off on.

### Code analysis
For our technology engagements — reading codebases, identifying technical debt, scanning for security patterns, evaluating architectural choices, and benchmarking against best practices.

### Research synthesis
Aggregating and synthesizing market research, regulatory updates, competitive intelligence, and industry data so the practitioner spends time on interpretation, not collection.

### Workflow automation
For our managed delivery work — automating repetitive operational tasks within carefully scoped boundaries, with human oversight on all consequential decisions.

---

## Section 6 — What AI Doesn't Do in Our Work

**Eyebrow:** WHERE AI NEVER SHOWS UP

**Heading:**
What AI doesn't do in our work.

**Intro:**
The line between AI-assisted and human-only is drawn deliberately and held firmly.

**Six labeled blocks:**

### Final decisions
No deliverable leaves our firm without senior practitioner review and sign-off. AI output is input to the practitioner's judgment, never a replacement for it.

### Audit conclusions and regulatory submissions
When we support audit work or prepare materials for regulatory filings, the analysis and conclusions are human-generated and human-defended.

### High-stakes recommendations
Strategic advice, transaction recommendations, M&A judgments, and investment-grade analyses are produced by senior practitioners. AI may inform the underlying research; it never carries the recommendation.

### Sensitive data classification
Decisions about how to handle, classify, or protect sensitive client information are human-made. AI tooling is configured to honor those decisions, never to set them.

### Client communication
Direct client communication — strategic conversations, sensitive feedback, judgment calls in real time — is human. AI may help us prepare; it doesn't replace us.

### Anything we wouldn't sign our name to
This is the underlying principle. If a practitioner wouldn't put their name on it personally, AI doesn't produce it. Period.

---

## Section 7 — Our Tooling

**Eyebrow:** WHAT WE USE

**Heading:**
What we use, and how it's configured.

**Body intro:**
We use enterprise-grade AI tooling exclusively. Consumer tools — public-facing chatbots, free-tier AI services, unmanaged plug-ins — have no place in our delivery work.

**Our standard tooling stack:**

- **Microsoft Copilot for Microsoft 365** — configured for commercial data protection with no training on client data
- **Claude Enterprise** *(Anthropic)* — configured for zero data retention, no training on conversations
- **Azure OpenAI Service** — for engagement-specific AI workflows that require deeper integration, deployed in private endpoints with full data isolation
- **Specialized AI tools for code analysis, document review, and finance work** — each evaluated against our data-handling standards before adoption

**What we don't use in client delivery:**

- Free or consumer-tier AI tools
- AI tools that train on user inputs
- AI tools that share data across organizations or customers
- AI tools without enterprise-grade data residency and retention controls

**Closing line:**
Tooling decisions are reviewed continuously. As the AI landscape evolves, our tooling will too. When it changes, this page updates.

---

## Section 8 — Data Governance

**Eyebrow:** DATA GOVERNANCE

**Heading:**
How your information is handled.

**Intro:**
Three commitments cover the data side of our AI use.

**Five labeled blocks:**

### Zero data retention by default
Our enterprise AI tools are configured so that client information processed during an engagement is not retained by the AI provider after the session. Where the tool offers retention by default, we disable it. Where the tool doesn't offer disable, we don't use it for client work.

### No training on client data
None of our enterprise AI tools use client conversations, documents, or analyses to train external models. This is contractual with our AI vendors, not just configuration-level.

### Data residency on request
For clients with data residency requirements (EU, UK, specific US state regulations, regulated industries), we can deploy AI tooling in matching geographic environments. Discussed at engagement scoping.

### NDAs, BAAs, DPAs as standard
We sign whatever data-handling agreements your work requires. NDAs are standard at first contact. BAAs and DPAs are signed before any sensitive data exchange.

### Audit trail on request
For any engagement, we can produce a record of which AI tools were used, how they were configured, and what data passed through them. Useful for client compliance files and regulatory documentation.

---

## Section 9 — Your Rights and Options

**Eyebrow:** YOUR RIGHTS

**Heading:**
What you can ask of us.

**Body intro:**
Across every engagement, you have the following rights:

**Six bullet points:**

- **Mode selection** — choose AI-Amplified or AI-Free at any point
- **Tooling exclusion** — request that specific AI tools not be used on your engagement
- **Data residency** — specify geographic constraints on where your data is processed
- **Audit trail** — request documentation of AI use on your engagement at any time
- **Opt-out of AI advisory** — engage us purely for traditional services without any AI strategy component
- **Mid-engagement changes** — adjust the AI posture as the engagement evolves

**Closing paragraph:**
If your team has internal AI policies, regulatory constraints, or specific compliance requirements, we'll work with your legal, security, or compliance teams to ensure our delivery posture aligns. This is part of the engagement, not a separate conversation.

---

## Section 10 — When This Page Changes

**Eyebrow:** KEEPING THIS CURRENT

**Heading:**
When this page changes.

**Body (three paragraphs):**

The AI landscape moves quickly. New tools emerge, regulations evolve, and best practices shift. This page will be updated when our tooling, governance, or delivery posture changes — and the change history will be visible here.

When meaningful changes happen, active clients will be notified directly. New engagements will operate under whatever version of this page is current at the time of contracting.

**Status block at the bottom:**
- **Last updated:** [Launch date — to be set at deploy]
- **Change history:** [Empty at launch; will populate as updates occur]

---

## Section 11 — Closing CTA

**Component:** `<CTABlock />`

**Headline:**
Want to talk through how this fits your engagement?

**Sub-headline:**
Every client conversation includes a discussion of which delivery mode fits the work, what tooling is involved, and what data governance applies. The AI posture isn't a separate sales conversation — it's part of how we scope every engagement.

**Primary CTA:** Start a Conversation → `/contact`
**Secondary line:** Or [explore our services](/services) to see what we deliver.

**Background:** Deep navy with `<HeroPattern />` at 10% opacity.
