/**
 * cn — Conditional class name joining utility.
 * Avoids a full clsx/tailwind-merge dependency for this project scale.
 * Replace with clsx + twMerge if class conflict resolution becomes needed.
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ')
}
