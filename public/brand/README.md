# Brand Assets

Operator-delivered brand assets, staged 2026-05-01.

## Logos

| File | Variant | Theme | Purpose |
|---|---|---|---|
| `pluggedin-logo-horizontal-navy.svg` (+ .png) | horizontal | navy | Header on light backgrounds |
| `pluggedin-logo-horizontal-inverted.svg` (+ .png) | horizontal | inverted | Header on dark backgrounds |
| `pluggedin-mark-navy-square.svg` (+ .png) | mark | navy on transparent | Square mark, light surfaces |
| `pluggedin-mark-light-square.svg` (+ .png) | mark | navy on off-white | Square mark, framed |
| `pluggedin-mark-only.svg` (+ .png) | mark | bare | Mark alone, no fill background |

## Patterns

| File | Use |
|---|---|
| `pluggedin-hero-pattern.svg` (+ .png) | Hero section background overlay (~15% opacity over navy) |
| `pluggedin-section-divider.svg` (+ .png) | Horizontal section divider with teal interweave |

## Favicons

| File | Use |
|---|---|
| `pluggedin-favicon.svg` | SVG favicon |
| `pluggedin-favicon-32.png` | 32×32 PNG favicon |
| `pluggedin-favicon-180.png` | 180×180 Apple touch icon |

## Social

| File | Use |
|---|---|
| `pluggedin-og-card.svg` (+ .png) | Default Open Graph share card (replaces app/opengraph-image.tsx) |
| `pluggedin-linkedin-banner.svg` (+ .png) | LinkedIn page banner |
| `pluggedin-avatar-400.svg` (+ .png) | Square avatar 400×400 |
| `pluggedin-email-signature.svg` (+ .png) | Email signature graphic |

## Integration status

These files are STAGED. Components currently render inline SVG placeholders. Wiring them in is part of Prompt 02 (content integration):

- `components/brand/Logo.tsx` — swap inline SVG for `<Image src="/brand/pluggedin-logo-horizontal-{variant}.svg">` driven by the `theme` prop
- `components/brand/Mark.tsx` — same pattern, mark variants
- `components/brand/HeroPattern.tsx` — swap inline SVG for `<Image src="/brand/pluggedin-hero-pattern.svg">` (or render the SVG inline by reading the file at build time if recoloring is needed)
- `components/ui/SectionDivider.tsx` — swap for `<Image src="/brand/pluggedin-section-divider.svg">`
- `app/layout.tsx` — wire `/brand/pluggedin-favicon.svg` + `/brand/pluggedin-favicon-32.png` + `/brand/pluggedin-favicon-180.png` into metadata
- `app/opengraph-image.tsx` — replace with the staged `pluggedin-og-card.png` (or keep the dynamic generator and serve the static file from `/brand/`)

## Source of truth

These assets came from the operator-delivered handoff package:
`C:/Users/sero/Downloads/pluggedin-handoff/pluggedin-handoff/brand/assets/`

Brand specification doc:
`projects/plugedin-advisory/workstreams/marketing_site/knowledge/brand/PluggedIn-Advisory-Brand-Guide.docx`
