/**
 * Ollama health probe.
 *
 * Sends a trivial prompt to the configured Ollama instance and prints the
 * response. Run this before starting the server to verify Ollama is reachable
 * and the model is loaded.
 *
 * Usage: `pnpm test:ollama`
 */

import { callOllama } from '../app/agent/lib/ollama'

async function main(): Promise<void> {
  const model = process.env['OLLAMA_MODEL'] ?? 'llama3.1:8b'
  const baseUrl = process.env['OLLAMA_BASE_URL'] ?? 'http://localhost:11434'

  console.log(`[test-ollama] Probing Ollama at ${baseUrl}`)
  console.log(`[test-ollama] Model: ${model}`)
  console.log('[test-ollama] Sending test prompt...\n')

  const start = Date.now()

  const response = await callOllama([
    {
      role: 'user',
      content: 'Reply with exactly: "Ollama is operational." and nothing else.',
    },
  ])

  const elapsed = Date.now() - start

  console.log(`[test-ollama] Response: ${response.content}`)
  console.log(`[test-ollama] Tokens generated: ${response.eval_count}`)
  console.log(`[test-ollama] Generation time: ${response.eval_duration_ms}ms`)
  console.log(`[test-ollama] Total round-trip: ${elapsed}ms`)
  console.log('\n[test-ollama] Ollama is healthy.')
}

main().catch((err: unknown) => {
  console.error('[test-ollama] FAILED:', err)
  process.exit(1)
})
