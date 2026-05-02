# Contact Page

**Route:** `/contact`
**Component:** `app/(marketing)/contact/page.tsx`

---

## Metadata

```ts
export const metadata = {
  title: 'Contact — PluggedIn Advisory',
  description: 'Start a conversation with PluggedIn Advisory. We\'ll tell you within one call whether we\'re the right fit.',
  openGraph: {
    title: 'Contact — PluggedIn Advisory',
    description: 'Start a conversation. One call, clear answer.',
    images: ['/og/contact.png'],
    type: 'website',
  },
}
```

---

## Section 1 — Hero

**Headline:**
Let's start with a conversation.

**Sub-headline:**
Tell us where you are and what's stuck. We'll respond within one business day. We'll tell you within one call whether we're the right fit — and if we're not, we'll often know who is.

**Background:** Deep navy with `<HeroPattern />` at 15% opacity.

---

## Section 2 — Contact Form

**Component:** `<ContactForm />`

**Layout:** Two-column on desktop (form left, sidebar right), stacked on mobile.

### Form fields (left column)

```ts
const fields = [
  { name: 'name', label: 'Your name', type: 'text', required: true },
  { name: 'email', label: 'Email', type: 'email', required: true },
  { name: 'company', label: 'Company', type: 'text', required: false },
  { name: 'role', label: 'Your role', type: 'text', required: false },
  {
    name: 'audience',
    label: 'Which best describes your situation?',
    type: 'select',
    required: true,
    options: [
      { value: 'enterprise', label: 'I lead at an enterprise organization' },
      { value: 'growing', label: 'I run a growing business ($5M–$100M)' },
      { value: 'funded', label: 'I deploy capital — I fund or invest in businesses' },
      { value: 'builder', label: 'I built something with AI and need to scale' },
      { value: 'other', label: 'Something else' },
    ],
  },
  {
    name: 'message',
    label: 'What\'s on your mind?',
    type: 'textarea',
    required: true,
    placeholder: 'A few sentences about what you\'re working on, where you\'re stuck, or what you\'re trying to figure out. We don\'t need a formal RFP — just enough context to know how to help.',
    rows: 6,
  },
  {
    name: 'urgency',
    label: 'How time-sensitive is this?',
    type: 'select',
    required: false,
    options: [
      { value: 'immediate', label: 'Immediate — we\'re mid-situation' },
      { value: 'this-quarter', label: 'This quarter' },
      { value: 'planning', label: 'Planning ahead — no specific timeline' },
      { value: 'curious', label: 'Just exploring' },
    ],
  },
]
```

**Submit button:** Send Message (teal fill, navy text)

**Privacy notice beneath the form:**
By submitting this form, you agree to our [Privacy Policy](/privacy). We don't sell your information, share it with third parties, or add you to a marketing list. We'll respond directly to your inquiry.

**Form behavior:**
- On submit, sends via Resend or equivalent transactional email service to the firm's intake address
- Success state: replace the form with a thank-you message
- Error state: show inline error with retry option
- All fields validated client-side before submission
- Honeypot field for spam prevention (hidden from users)
- No third-party analytics or tracking on this form

### Sidebar (right column)

**Heading:** What happens next

**Three-step block:**

1. **We respond within one business day.**
   Usually faster. A senior practitioner reads every inquiry — not a sales rep, not a chatbot.

2. **We schedule a 30-minute discovery call.**
   No pitch deck, no qualification gauntlet. Just a real conversation about what you're working on.

3. **We tell you whether we're a fit.**
   On the call, in writing afterward. If we're not the right partner, we'll often know who is and we'll point you their way.

**Direct contact (below the steps):**

If you'd rather skip the form, email us directly at:
**hello@plugedin.ai**

For media or partnership inquiries:
**partners@plugedin.ai**

---

## Section 3 — What We're Not Looking For

**Eyebrow:** TRANSPARENCY

**Heading:**
A few things we don't do.

**Body intro:**
We're explicit about fit. To save us both time, here's what's not a fit:

**Five labeled blocks (or a clean bulleted list):**

### Equity-only engagements
We work on cash. Equity arrangements distort incentives and complicate the relationship.

### Fee-for-introduction work
We don't take fees for connecting clients to other firms or vendors. Our recommendations are independent.

### Pure staff augmentation without senior judgment
We're not a body shop. If the work is "just give us a developer for six months with no senior oversight," we're not the right partner.

### Engagements that require us to misrepresent capability
We use AI in delivery and we say so. We work with a network and we say so. We can't take engagements that require us to claim otherwise.

### Work outside our practice areas
We do finance, technology, and strategy. We don't do brand design, advertising, legal counsel, tax preparation, or executive search. We'll happily refer you to firms that do.

---

## Section 4 — Office Locations (placeholder)

**Eyebrow:** WHERE WE WORK

**Heading:**
A distributed firm with global reach.

**Body:**
PluggedIn Advisory is a distributed firm. Our practitioners work from multiple geographies, mobilized to client engagements wherever the work calls for them. Our administrative office is in Wyoming.

**For client engagements:** We work on-site, hybrid, or fully remote depending on what the work demands. Most engagements are hybrid — periodic on-site working sessions paired with continuous remote delivery.

**Implementation note:** Once the firm establishes specific client-facing offices or hubs, this section can expand to list them. At launch, keep it as a single descriptive paragraph without specific addresses.

---

## Section 5 — Closing CTA (no separate component — let the form be the call)

The form itself is the closing CTA. No additional CTA block needed on this page.

---

## Implementation Notes

- **Form backend:** Use Resend (or similar transactional email service) for v1. The form posts to a Next.js API route that sends an email to the firm's intake address.
- **Spam protection:** Honeypot field + simple rate limiting. Defer reCAPTCHA to Phase 2 unless spam volume forces earlier adoption.
- **Calendly integration:** Deferred to Phase 2. At launch, the form is the only intake path.
- **CRM integration:** Deferred. Form submissions go to email at launch; CRM integration when one is selected.
- **Analytics:** No third-party analytics on this page at launch.
