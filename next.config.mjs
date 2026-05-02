import createMDX from '@next/mdx'

const withMDX = createMDX({
  // remark/rehype plugins can be added here as content arrives
  options: {
    remarkPlugins: [],
    rehypePlugins: [],
  },
})

/**
 * HTTP security headers applied to every response.
 *
 * - HSTS: force HTTPS, 2 years, include subdomains, opt into preload list.
 * - X-Frame-Options + frame-ancestors: prevent clickjacking via iframe embedding.
 * - X-Content-Type-Options: prevent MIME sniffing.
 * - Referrer-Policy: leak only origin to cross-site, full URL same-origin.
 * - Permissions-Policy: deny camera/mic/geolocation/USB/payment by default.
 * - Content-Security-Policy: restrict sources. Note: uses 'unsafe-inline' for
 *   styles because Tailwind generates inline style attributes; this is standard.
 *   Scripts allow 'unsafe-inline' + 'unsafe-eval' for dev (Next.js dev tooling)
 *   but production CSP can be tightened with nonces in a v2 hardening pass.
 */
const securityHeaders = [
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
  {
    key: 'X-Frame-Options',
    value: 'DENY',
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff',
  },
  {
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin',
  },
  {
    key: 'Permissions-Policy',
    value: [
      'accelerometer=()',
      'camera=()',
      'geolocation=()',
      'gyroscope=()',
      'magnetometer=()',
      'microphone=()',
      'payment=()',
      'usb=()',
      'interest-cohort=()',
    ].join(', '),
  },
  {
    key: 'Content-Security-Policy',
    value: [
      "default-src 'self'",
      // Scripts: self + inline + eval for Next.js runtime; tighten with nonces in v2
      "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
      // Styles: self + inline for Tailwind + Google Fonts CSS
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      // Fonts: self + Google Fonts CDN for Poppins
      "font-src 'self' https://fonts.gstatic.com",
      // Images: self + data URIs (Next.js image optimization) + Unsplash/Pexels CDNs
      "img-src 'self' data: blob: https://images.unsplash.com https://images.pexels.com",
      // Media: self for hero videos served from /public/video/
      "media-src 'self'",
      // Connect: self for fetch/XHR; agent talks to /api/agent/* on same origin
      "connect-src 'self'",
      // Frame: deny embedding
      "frame-ancestors 'none'",
      // Base URI: lock to self
      "base-uri 'self'",
      // Forms: post to self only
      "form-action 'self'",
      // Object: deny plugins (Flash, etc.)
      "object-src 'none'",
      // Upgrade insecure requests to HTTPS
      'upgrade-insecure-requests',
    ].join('; '),
  },
]

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Allow .mdx files to be treated as pages/components
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'md', 'mdx'],
  // Strict mode for catching potential issues early
  reactStrictMode: true,
  // Disable x-powered-by header for security hygiene
  poweredByHeader: false,
  // Apply security headers to every response
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
    ]
  },
}

export default withMDX(nextConfig)
