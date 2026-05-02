/**
 * SectionDivider — horizontal section divider with teal interweave motif.
 * Uses brand-delivered pluggedin-section-divider.svg.
 * ViewBox: 1200×24
 */

import Image from 'next/image'

interface SectionDividerProps {
  className?: string
}

export function SectionDivider({ className = '' }: SectionDividerProps) {
  return (
    <div
      className={`flex items-center justify-center w-full py-2 ${className}`}
      aria-hidden="true"
    >
      <Image
        src="/brand/pluggedin-section-divider.svg"
        alt=""
        width={1200}
        height={24}
        className="w-full max-w-5xl"
      />
    </div>
  )
}
