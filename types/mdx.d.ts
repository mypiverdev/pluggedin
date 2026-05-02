// Type declarations for MDX module imports.
// Next.js + @next/mdx handles the actual transform; this tells TypeScript
// what shape a .mdx module exports so imports don't error.
declare module '*.mdx' {
  import type { MDXComponents } from 'mdx/types'
  import type { FC } from 'react'

  export const frontmatter: Record<string, unknown>
  const MDXContent: FC<{ components?: MDXComponents }>
  export default MDXContent
}
