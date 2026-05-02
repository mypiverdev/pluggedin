import { defineConfig } from 'vitest/config'
import path from 'path'

export default defineConfig({
  test: {
    environment: 'node',
    globals: false,
    include: [
      'app/**/__tests__/**/*.test.ts',
      'app/**/*.test.ts',
      'components/**/__tests__/**/*.test.ts',
      'components/**/*.test.ts',
    ],
    exclude: ['node_modules', '.next'],
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
})
