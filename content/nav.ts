export interface NavSubItem {
  label: string
  href: string
  description?: string
}

export interface NavItem {
  label: string
  href?: string
  /** If present, renders as a mega-menu column */
  children?: NavSubItem[]
}

export interface MegaMenuColumn {
  heading: string
  items: NavSubItem[]
}

export interface MegaMenuItem {
  label: string
  columns: MegaMenuColumn[]
}

/**
 * Top navigation structure — Header reads from this module so the
 * menu is data-driven. Updating here propagates to all nav instances.
 */

export const servicesMegaMenu: MegaMenuItem = {
  label: 'Services',
  columns: [
    {
      heading: 'Office of the CFO',
      items: [
        { label: 'Lead the Function', href: '/services/office-of-the-cfo#lead-the-function' },
        { label: 'Run the Close', href: '/services/office-of-the-cfo#run-the-close' },
        { label: 'Plan the Future', href: '/services/office-of-the-cfo#plan-the-future' },
        { label: 'Move the Cash', href: '/services/office-of-the-cfo#move-the-cash' },
        { label: 'Navigate the Deal', href: '/services/office-of-the-cfo#navigate-the-deal' },
      ],
    },
    {
      heading: 'Office of the CIO',
      items: [
        { label: 'Build the Stack', href: '/services/office-of-the-cio#build-the-stack' },
        { label: 'Secure the Business', href: '/services/office-of-the-cio#secure-the-business' },
        { label: 'Run the Operation', href: '/services/office-of-the-cio#run-the-operation' },
        { label: 'Ship the Product', href: '/services/office-of-the-cio#ship-the-product' },
        { label: 'Adopt the AI', href: '/services/office-of-the-cio#adopt-the-ai' },
      ],
    },
    {
      heading: 'Strategy & Transformation',
      items: [
        {
          label: 'Set the Direction',
          href: '/services/strategy-and-transformation#set-the-direction',
        },
        {
          label: 'Steer the Transition',
          href: '/services/strategy-and-transformation#steer-the-transition',
        },
        {
          label: 'Manage the Risk',
          href: '/services/strategy-and-transformation#manage-the-risk',
        },
        {
          label: 'Transform the Operating Model',
          href: '/services/strategy-and-transformation#transform-the-operating-model',
        },
      ],
    },
  ],
}

export const audienceMegaMenu: MegaMenuItem = {
  label: 'Who We Serve',
  columns: [
    {
      heading: 'Segments',
      items: [
        { label: 'For Enterprises', href: '/who-we-serve/enterprises' },
        { label: 'For Growing Businesses', href: '/who-we-serve/growing-businesses' },
        { label: 'For Funded Businesses', href: '/who-we-serve/funded-businesses' },
        { label: 'For AI-Empowered Builders', href: '/who-we-serve/ai-empowered-builders' },
      ],
    },
  ],
}

/** Flat nav items for mobile and simple renderers */
export const primaryNav: NavItem[] = [
  { label: 'About', href: '/about' },
  { label: 'Insights', href: '/insights' },
]
