'use client'

/**
 * ChatWidget — the fixed launcher button and panel orchestrator.
 *
 * - Fixed bottom-right, 24px from edges, z-50.
 * - 56px circular button: navy bg, inverted Mark icon.
 * - Pulse animation 5s after first page load, once per session.
 * - Hidden on /admin/* and /preview routes.
 * - Opens/closes ChatPanel with slide-up transition.
 * - Keyboard accessible: Enter/Space opens/closes, aria-expanded.
 * - Focus trap within panel while open; returns focus to launcher on close.
 * - Respects prefers-reduced-motion.
 */

import { useState, useEffect, useRef, useCallback } from 'react'
import { usePathname } from 'next/navigation'
import { Mark } from '@/components/brand/Mark'
import { ChatPanel } from './ChatPanel'

const SESSION_KEY_PULSE = 'pluggedin_agent_pulse_shown'

export function ChatWidget() {
  const pathname = usePathname()
  const launcherRef = useRef<HTMLButtonElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  const [isOpen, setIsOpen] = useState(false)
  const [showPulse, setShowPulse] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  // -------------------------------------------------------------------------
  // Detect prefers-reduced-motion once on mount
  // -------------------------------------------------------------------------
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(mq.matches)
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // -------------------------------------------------------------------------
  // Pulse animation: once per session, after 5s, if not already shown
  // -------------------------------------------------------------------------
  useEffect(() => {
    if (prefersReducedMotion) return
    if (isOpen) return

    const alreadyShown = sessionStorage.getItem(SESSION_KEY_PULSE)
    if (alreadyShown) return

    const timer = setTimeout(() => {
      if (!isOpen) {
        setShowPulse(true)
        sessionStorage.setItem(SESSION_KEY_PULSE, '1')
        // Remove pulse class after animation completes (1.5s)
        setTimeout(() => setShowPulse(false), 1500)
      }
    }, 5000)

    return () => clearTimeout(timer)
  }, [prefersReducedMotion, isOpen])

  // -------------------------------------------------------------------------
  // Open / close handlers
  // -------------------------------------------------------------------------
  const openPanel = useCallback(() => {
    setIsOpen(true)
    setShowPulse(false)
  }, [])

  const closePanel = useCallback(() => {
    setIsOpen(false)
    // Return focus to launcher
    requestAnimationFrame(() => {
      launcherRef.current?.focus()
    })
  }, [])

  const handleLauncherClick = useCallback(() => {
    if (isOpen) {
      closePanel()
    } else {
      openPanel()
    }
  }, [isOpen, openPanel, closePanel])

  const handleLauncherKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        handleLauncherClick()
      }
    },
    [handleLauncherClick],
  )

  // -------------------------------------------------------------------------
  // Focus trap when panel is open
  // -------------------------------------------------------------------------
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return

      // Find all focusable elements in the panel
      const panel = document.querySelector('[role="dialog"]')
      if (!panel) return

      const focusable = panel.querySelectorAll<HTMLElement>(
        'button, input, textarea, select, a[href], [tabindex]:not([tabindex="-1"])',
      )
      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault()
          last?.focus()
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault()
          first?.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  // -------------------------------------------------------------------------
  // Hide on admin and preview routes
  // -------------------------------------------------------------------------
  if (pathname.startsWith('/admin') || pathname === '/preview') {
    return null
  }

  return (
    <>
      {/* ------------------------------------------------------------------ */}
      {/* Slide-up panel — animation applied directly to ChatPanel so the    */}
      {/* fixed positioning anchors to the viewport, not to a transformed    */}
      {/* parent (which would re-anchor and scroll with the page).           */}
      {/* ------------------------------------------------------------------ */}
      {isOpen && (
        <ChatPanel
          onClose={closePanel}
          inputRef={inputRef}
          animationClass={prefersReducedMotion ? '' : 'animate-chat-slide-up'}
        />
      )}

      {/* ------------------------------------------------------------------ */}
      {/* Launcher button */}
      {/* ------------------------------------------------------------------ */}
      <button
        ref={launcherRef}
        type="button"
        onClick={handleLauncherClick}
        onKeyDown={handleLauncherKeyDown}
        aria-label={isOpen ? 'Close chat' : 'Open chat'}
        aria-expanded={isOpen}
        aria-controls={isOpen ? 'chat-panel' : undefined}
        className={[
          'fixed bottom-6 right-6 z-50',
          'flex h-14 w-14 items-center justify-center rounded-full',
          'bg-navy shadow-lg',
          'transition-all duration-200',
          'hover:shadow-[0_0_24px_rgba(0,178,169,0.4)]',
          'focus-visible:ring-2 focus-visible:ring-teal/50 focus-visible:ring-offset-2',
          'active:scale-95',
          showPulse ? 'chat-launcher-pulse' : '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {isOpen ? (
          /* X icon when open */
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
            className="text-off"
          >
            <path
              d="M4 4l12 12M16 4L4 16"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        ) : (
          /* Mark icon when closed */
          <Mark size={28} theme="light" aria-hidden="true" />
        )}
      </button>
    </>
  )
}
