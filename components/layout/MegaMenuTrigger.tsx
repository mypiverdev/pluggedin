'use client'

/**
 * MegaMenuTrigger — Client Component.
 * Manages open/close state for a single mega-menu dropdown.
 * Kept minimal: only the trigger button + panel are client-side.
 * Supports: click to open/close, click-outside to dismiss, Escape to close.
 * Keyboard: Enter/Space to open, Escape to close, Tab to navigate items,
 * focus-visible ring on all items.
 */

import { useState, useRef, useEffect, useCallback } from 'react'
import Link from 'next/link'
import type { MegaMenuItem } from '@/content/nav'

interface MegaMenuTriggerProps {
  menu: MegaMenuItem
  /** Link for "View all X" footer row in the panel */
  hubHref: string
}

export function MegaMenuTrigger({ menu, hubHref }: MegaMenuTriggerProps) {
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  // Close on click outside
  useEffect(() => {
    if (!isOpen) return

    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isOpen])

  // Close on Escape
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false)
        triggerRef.current?.focus()
      }
    },
    [isOpen]
  )

  const toggle = () => setIsOpen((v) => !v)

  return (
    <div ref={containerRef} className="relative" onKeyDown={handleKeyDown}>
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="true"
        onClick={toggle}
        className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-off/80 hover:text-teal transition-colors duration-150 rounded"
      >
        {menu.label}
        {/* Chevron */}
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          aria-hidden="true"
          className={`transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}`}
        >
          <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {isOpen && (
        <div
          role="region"
          aria-label={`${menu.label} menu`}
          className="absolute top-full left-0 mt-1 bg-navy border border-slate-brand/40 rounded-lg shadow-2xl min-w-[480px] p-6 z-50"
        >
          <div
            className={`grid gap-6 ${menu.columns.length === 1 ? 'grid-cols-1' : menu.columns.length === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}
          >
            {menu.columns.map((col) => (
              <div key={col.heading}>
                <p className="text-xs font-semibold uppercase tracking-widest text-muted mb-3">
                  {col.heading}
                </p>
                <ul className="space-y-1" role="list">
                  {col.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className="block px-2 py-1.5 text-sm text-off/80 hover:text-teal hover:bg-slate-brand/30 rounded transition-colors duration-100"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Hub link at bottom */}
          <div className="mt-5 pt-4 border-t border-slate-brand/30">
            <Link
              href={hubHref}
              onClick={() => setIsOpen(false)}
              className="text-sm font-medium text-teal hover:text-teal/80 transition-colors"
            >
              View all {menu.label} →
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
