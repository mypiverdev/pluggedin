export interface SubArea {
  label: string
  anchor: string
}

export interface Office {
  slug: string
  label: string
  headline: string
  blurb: string
  subAreas: string[]
  subAreaDetails?: SubArea[]
  ctaHref: string
  ctaLabel: string
  imageSrc?: string
}

/**
 * Service offices — single source of truth.
 * Sub-areas are anchor links into the pillar page in v1.
 * Anchors match the {#anchor-name} markers in the service content specs.
 *
 * Copy sourced from:
 *   01-home.md §Section 3 + 04-services-hub.md §Section 3
 */
export const offices: Office[] = [
  {
    slug: 'office-of-the-cfo',
    label: 'Office of the CFO',
    headline: 'Finance leadership across the disciplines that define the function — from controllership to transactions.',
    blurb:
      'We lead through transitions, run the close clean, plan the future with rigor, move the cash where it\'s needed, and navigate the deals that change the trajectory of the business. Whether you need interim leadership through a pivotal moment or an embedded partner for the long arc, we work at every level the work demands.',
    subAreas: [
      'Lead the Function',
      'Run the Close',
      'Plan the Future',
      'Move the Cash',
      'Navigate the Deal',
    ],
    subAreaDetails: [
      { label: 'Lead the Function', anchor: 'lead-the-function' },
      { label: 'Run the Close', anchor: 'run-the-close' },
      { label: 'Plan the Future', anchor: 'plan-the-future' },
      { label: 'Move the Cash', anchor: 'move-the-cash' },
      { label: 'Navigate the Deal', anchor: 'navigate-the-deal' },
    ],
    ctaHref: '/services/office-of-the-cfo',
    ctaLabel: 'Explore Office of the CFO',
    imageSrc: '/home/finance-operators.svg',
  },
  {
    slug: 'office-of-the-cio',
    label: 'Office of the CIO',
    headline: 'Technology that runs the business and AI that grows it.',
    blurb:
      "We build the stack you'll scale on, secure the business so customers, regulators, and enterprise buyers trust you, run the operation day to day, ship the product faster, and bring AI agents into the work where they earn their place.",
    subAreas: [
      'Build the Stack',
      'Secure the Business',
      'Run the Operation',
      'Ship the Product',
      'Adopt the AI',
    ],
    subAreaDetails: [
      { label: 'Build the Stack', anchor: 'build-the-stack' },
      { label: 'Secure the Business', anchor: 'secure-the-business' },
      { label: 'Run the Operation', anchor: 'run-the-operation' },
      { label: 'Ship the Product', anchor: 'ship-the-product' },
      { label: 'Adopt the AI', anchor: 'adopt-the-ai' },
    ],
    ctaHref: '/services/office-of-the-cio',
    ctaLabel: 'Explore Office of the CIO',
    imageSrc: '/home/technology-teamwork.svg',
  },
  {
    slug: 'strategy-and-transformation',
    label: 'Strategy & Transformation',
    headline: 'The work that changes the shape of the business.',
    blurb:
      "We set the direction, steer the transitions, manage the risks that come with growth, and transform the operating model when incremental change isn't enough. Strategy and the execution roadmap to get there.",
    subAreas: [
      'Set the Direction',
      'Steer the Transition',
      'Manage the Risk',
      'Transform the Operating Model',
    ],
    subAreaDetails: [
      { label: 'Set the Direction', anchor: 'set-the-direction' },
      { label: 'Steer the Transition', anchor: 'steer-the-transition' },
      { label: 'Manage the Risk', anchor: 'manage-the-risk' },
      { label: 'Transform the Operating Model', anchor: 'transform-the-operating-model' },
    ],
    ctaHref: '/services/strategy-and-transformation',
    ctaLabel: 'Explore Strategy & Transformation',
    imageSrc: '/home/strategy-process.svg',
  },
]
