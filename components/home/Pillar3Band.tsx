/**
 * Pillar3Band — single-line transitional band carrying the Pillar 3 statement.
 * Sits between WhatWeDoSection and WhoWeServeSection as a delivery-infrastructure
 * proof point for the 30-second reader.
 * No CTA, no decoration — pure copy.
 */
export function Pillar3Band() {
  return (
    <div className="bg-off py-12">
      <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-lede text-ink font-medium">
          Built on modern delivery infrastructure — tooling, automation, and a documented method.
        </p>
      </div>
    </div>
  )
}
