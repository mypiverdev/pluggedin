# Knowledge Base Schema

The agent's knowledge of PluggedIn comes from the website's content files. This document explains what gets loaded, in what order, and how it's transformed.

## Source Files

The build code reads from these files in `content/` and assembles them into a single string injected into the system prompt at the `{KNOWLEDGE_BASE}` token:

```
content/
├── pages/
│   ├── 01-home.md                  # Master phrase, three Offices, four audiences, AI section
│   ├── 02-about.md                 # Philosophy, approach, network, model, standard
│   ├── 03-ai-principles.md         # Modes, tooling, governance, data handling
│   ├── 04-services-hub.md          # Three offices overview, engagement models
│   ├── 05-who-we-serve-hub.md      # Four audiences overview, common thread
│   ├── 06-insights-index.md        # (Skip — listing page, no factual content)
│   └── 07-contact.md               # Email addresses, response cadence, what they don't do
├── audiences/
│   ├── 01-enterprises.md           # Triggers, differentiation, engagement models, FAQ
│   ├── 02-growing-businesses.md    # Triggers, engagement shapes, FAQ
│   ├── 03-funded-businesses.md     # Institutional partners, scope, FAQ
│   └── 04-ai-empowered-builders.md # Four walls, productized engagements, FAQ
├── services/
│   ├── 01-office-of-the-cfo.md     # Five sub-areas, scope, pricing patterns
│   ├── 02-office-of-the-cio.md     # Five sub-areas, scope, pricing patterns
│   └── 03-strategy-and-transformation.md  # Four sub-areas, scope, pricing patterns
└── insights/
    └── *.mdx                       # (Optional — included for richer context)
```

## Transformation Rules

The build code applies these transformations to each source file:

1. **Strip markdown frontmatter** (`---` blocks at the top)
2. **Strip component spec sections** — anything between `**Component:**` markers and `## Section X` markers, since these are implementation details, not user-facing content
3. **Strip route metadata** (`**Route:**` lines)
4. **Strip code blocks** containing only TypeScript/component definitions (`<Card>`, `<Section>`, etc.)
5. **Keep all body prose** — the actual headlines, bullets, and explanatory paragraphs
6. **Keep all FAQ Q&A** — these are gold for the agent
7. **Keep all pricing references** — engagement names, prices, timelines

The result is a clean, narrative version of the website's user-facing content.

## Assembly Order

Content is concatenated in this order (the agent reads top-to-bottom and weights earlier content slightly more):

1. **Foundation** (from `02-about.md` and `01-home.md`) — what the firm is, the master phrase, philosophy, model
2. **AI Principles** (from `03-ai-principles.md`) — this is structural to the firm's positioning and worth surfacing early
3. **Services overview** (from `04-services-hub.md`) — cross-functional integration framing
4. **Each Service pillar in detail** (from `services/*.md`) — Office of the CFO, then CIO, then Strategy & Transformation
5. **Audiences overview** (from `05-who-we-serve-hub.md`) — four audiences framing
6. **Each Audience in detail** (from `audiences/*.md`) — Enterprises, Growing Businesses, Funded Businesses, AI-Empowered Builders
7. **Contact info** (from `07-contact.md`) — email addresses, response expectations, what the firm doesn't do
8. **Insights articles** (from `insights/*.mdx`) — optional, included if context budget allows

## Section Markers

The build code wraps each section in clear delimiters so the agent can find specific content quickly:

```
=== FIRM FOUNDATION ===
[content from about page and home page]

=== AI PRINCIPLES ===
[content from ai-principles page]

=== SERVICES: OVERVIEW ===
[content from services hub]

=== SERVICES: OFFICE OF THE CFO ===
[content from office-of-the-cfo page]

=== SERVICES: OFFICE OF THE CIO ===
[content from office-of-the-cio page]

=== SERVICES: STRATEGY & TRANSFORMATION ===
[content from strategy-and-transformation page]

=== AUDIENCES: OVERVIEW ===
[content from who-we-serve hub]

=== AUDIENCES: FOR ENTERPRISES ===
[content from enterprises page]

=== AUDIENCES: FOR GROWING BUSINESSES ===
[content from growing-businesses page]

=== AUDIENCES: FOR FUNDED BUSINESSES ===
[content from funded-businesses page]

=== AUDIENCES: FOR AI-EMPOWERED BUILDERS ===
[content from ai-empowered-builders page]

=== CONTACT AND CONTACT POLICY ===
[content from contact page]

=== PUBLISHED INSIGHTS ===
[optional: insights articles]
```

## Token Budget

After assembly, the knowledge base will be approximately:
- 25,000-30,000 words
- 35,000-40,000 tokens (using a typical tokenizer ratio)

Combined with the system prompt template (~3,000 tokens) and tool definitions (~1,000 tokens), the total system context is ~40,000-45,000 tokens.

**Model context window requirements:**
- `qwen2.5:14b-instruct` supports 32K context — tight; may need to drop insights articles
- `qwen2.5:32b-instruct` supports 32K context — same constraint
- `llama3.1:8b-instruct` supports 128K context — comfortable
- `llama3.1:70b-instruct` supports 128K context — comfortable

If using a 32K-context model, configure the build to skip the Insights articles in the knowledge base. They're nice-to-have, not need-to-have.

## When to Update the Knowledge Base

The knowledge base updates whenever:

- A page on the site is updated (the build script re-reads source files at deploy)
- A new service sub-area is added
- Pricing changes
- A new audience is added
- Contact info changes
- A new Insights article is published (if including them)

The build script should run `pnpm rebuild-kb` (or include it in the standard `pnpm build`) to regenerate the cached knowledge base. The agent picks up changes on its next process restart.

## What's NOT in the Knowledge Base (Deliberately)

- **Internal team names and bios** — the firm hasn't published these yet at launch
- **Client logos and case studies** — not published until portfolio matures
- **Internal pricing for custom enterprise engagements** — not published; agent points users to discovery call
- **Internal methodology details** — only what's marketed publicly
- **Financial details about the firm** — revenue, profit, headcount, etc.

If a user asks about anything in this list, the agent honestly says "I don't have that information" and offers to escalate.

## Future Enhancement (V2): RAG

If the knowledge base grows beyond comfortable context size (more than ~40K tokens consistently), migrate to a retrieval-augmented setup:

1. Chunk the knowledge into ~500-token segments tagged by source page
2. Embed each chunk with a local embedding model (e.g., `nomic-embed-text`)
3. Store in a local vector DB (sqlite-vec, chromadb-local)
4. At query time, retrieve top-5 most relevant chunks and inject only those into the prompt

This isn't necessary at launch and adds complexity. Defer until needed.
