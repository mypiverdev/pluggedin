import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import './globals.css'
import { ChatWidget } from '@/components/agent/ChatWidget'
import { CookieNotice } from '@/components/shared/CookieNotice'

// Poppins loaded via next/font for optimized delivery + CLS-free rendering.
// CSS variable --font-poppins is referenced in globals.css and tailwind.config.ts.
// Source: PluggedIn Advisory brand sheet (Bold/Medium/Regular).
const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'PluggedIn Advisory — Advise. Build. Run.',
    template: '%s — PluggedIn Advisory',
  },
  description:
    'Three practices across finance, technology, and strategy in three engagement shapes — project, fractional, full operational ownership. The right team at every level. Modern delivery infrastructure built in.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://plugedin.ai'),
  openGraph: {
    siteName: 'PluggedIn Advisory',
    type: 'website',
    images: [{ url: '/brand/pluggedin-og-card.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/brand/pluggedin-og-card.png'],
  },
  icons: {
    icon: [
      { url: '/brand/pluggedin-favicon.svg', type: 'image/svg+xml' },
      { url: '/brand/pluggedin-favicon-32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: '/brand/pluggedin-favicon-180.png', sizes: '180x180', type: 'image/png' }],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="antialiased">
        {children}
        <ChatWidget />
        <CookieNotice />
      </body>
    </html>
  )
}
