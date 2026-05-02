import createMDX from '@next/mdx'

const withMDX = createMDX({
  // remark/rehype plugins can be added here as content arrives
  options: {
    remarkPlugins: [],
    rehypePlugins: [],
  },
})

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Allow .mdx files to be treated as pages/components
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'md', 'mdx'],
  // Strict mode for catching potential issues early
  reactStrictMode: true,
  // Disable x-powered-by header for security hygiene
  poweredByHeader: false,
}

export default withMDX(nextConfig)
