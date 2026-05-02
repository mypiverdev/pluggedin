interface TriggerCardProps {
  /** Short recognition statement, e.g. "You're preparing for a CFO transition." */
  trigger: string
  /** Optional supporting line */
  context?: string
}

/**
 * TriggerCard — recognition/trigger statements on audience pages.
 * "If this is you, we should talk." pattern.
 */
export function TriggerCard({ trigger, context }: TriggerCardProps) {
  return (
    <div className="border-l-2 border-teal pl-4 py-1">
      <p className="text-body font-medium text-ink">{trigger}</p>
      {context && <p className="text-sm text-muted mt-1">{context}</p>}
    </div>
  )
}
