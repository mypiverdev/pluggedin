import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './content/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // Brand palette — mirrors the CSS variables in globals.css.
      // Source of truth: PluggedIn Advisory brand sheet.
      // Keep in sync if values change.
      colors: {
        navy: '#0C1A2B',
        teal: '#00B2A9',
        blue: {
          brand: '#1D4EDB',
        },
        slate: {
          brand: '#1E3A5F',
        },
        off: '#F2F4F7',
        ink: '#0D1117',
        muted: '#475467',
      },
      fontFamily: {
        // Poppins is injected by next/font; this fallback stack is for Tailwind
        // utility classes that reference font-sans before the CSS var is set.
        sans: ['var(--font-poppins)', 'Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // Hero headline sizing: 64-80px desktop / 40-48px mobile
        hero: ['clamp(2.5rem, 5vw, 5rem)', { lineHeight: '1.05', fontWeight: '700' }],
        display: ['clamp(2rem, 3.5vw, 3.5rem)', { lineHeight: '1.1', fontWeight: '600' }],
        'heading-xl': ['clamp(1.75rem, 2.5vw, 2.5rem)', { lineHeight: '1.2', fontWeight: '600' }],
        'heading-lg': ['clamp(1.5rem, 2vw, 2rem)', { lineHeight: '1.25', fontWeight: '600' }],
        'heading-md': ['clamp(1.25rem, 1.5vw, 1.5rem)', { lineHeight: '1.3', fontWeight: '600' }],
        lede: ['clamp(1.125rem, 1.5vw, 1.375rem)', { lineHeight: '1.6', fontWeight: '400' }],
        body: ['1.125rem', { lineHeight: '1.6', fontWeight: '400' }],
      },
      spacing: {
        // Consistent section padding
        section: '5rem',
        'section-sm': '3rem',
      },
      maxWidth: {
        container: '75rem', // 1200px
        prose: '68ch',
      },
      // Teal focus ring at 50% opacity for accessibility
      ringColor: {
        DEFAULT: '#00B2A980',
      },
    },
  },
  plugins: [],
}

export default config
