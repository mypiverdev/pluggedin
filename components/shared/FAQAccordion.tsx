'use client'

/**
 * FAQAccordion — accessible expand/collapse FAQ component.
 * Uses native <details>/<summary> for zero-JS baseline; a controlled
 * state layer could be added later if animated transitions are needed.
 *
 * Marked 'use client' for the future transition layer — remove if reverting
 * to pure <details>.
 */

export interface FAQItem {
  question: string
  answer: string
}

interface FAQAccordionProps {
  items: FAQItem[]
  className?: string
}

export function FAQAccordion({ items, className = '' }: FAQAccordionProps) {
  return (
    <dl className={`divide-y divide-slate-brand/20 ${className}`}>
      {items.map((item, i) => (
        <details key={i} className="group py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
            <dt className="text-body font-medium text-ink group-open:text-slate-brand">
              {item.question}
            </dt>
            {/* Expand/collapse icon */}
            <span
              className="flex-shrink-0 text-teal transition-transform duration-200 group-open:rotate-45"
              aria-hidden="true"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                  d="M10 4v12M4 10h12"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </summary>
          <dd className="mt-3 text-body text-muted">{item.answer}</dd>
        </details>
      ))}
    </dl>
  )
}
