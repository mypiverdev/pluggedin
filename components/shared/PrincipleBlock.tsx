interface PrincipleBlockProps {
  number: number
  title: string
  body: string
}

/**
 * PrincipleBlock — one of the three AI principles.
 * Renders number, title, and body text in a clean vertical stack.
 */
export function PrincipleBlock({ number, title, body }: PrincipleBlockProps) {
  return (
    <div className="flex gap-5">
      {/* Principle number */}
      <div className="flex-shrink-0">
        <span
          className="flex h-10 w-10 items-center justify-center rounded-full border border-teal/30 text-sm font-semibold text-teal"
          aria-hidden="true"
        >
          {number}
        </span>
      </div>

      <div>
        <h3 className="text-heading-md font-semibold text-off mb-2">{title}</h3>
        <p className="text-body text-off/70">{body}</p>
      </div>
    </div>
  )
}
