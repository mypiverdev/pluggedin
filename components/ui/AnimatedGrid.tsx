'use client'
import React from 'react'
import { useInView } from '@/lib/useInView'
import { cn } from '@/lib/utils'

interface AnimatedGridProps {
  children: React.ReactNode
  className?: string
}

/**
 * AnimatedGrid — client wrapper that triggers fade-in-up on each direct child
 * when the grid enters the viewport (IntersectionObserver, fires once).
 *
 * Each child gets the `animate-on-scroll` class and, once in view,
 * the `in-view` class is applied with a 100ms stagger between items.
 * The CSS in globals.css handles the actual animation keyframes and
 * reduced-motion suppression.
 *
 * The parent layout classes (grid-cols-*, gap-*) go on `className`.
 * This component appends them to its own `grid` class.
 */
export function AnimatedGrid({ children, className }: AnimatedGridProps) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.1 })
  const items = React.Children.toArray(children)

  return (
    <div ref={ref} className={cn('grid', className)}>
      {items.map((child, i) => (
        <div
          key={i}
          className={cn('animate-on-scroll', inView && 'in-view')}
          style={inView ? { animationDelay: `${i * 100}ms` } : undefined}
        >
          {child}
        </div>
      ))}
    </div>
  )
}
