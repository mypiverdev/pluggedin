import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

/**
 * Marketing layout — wraps all marketing site routes with Header + Footer.
 * The route group (marketing) keeps this layout separate from
 * any future app routes (dashboard, auth, etc.) without affecting URLs.
 */
export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </>
  )
}
