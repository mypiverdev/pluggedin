/**
 * Ollama API client for the PluggedIn Advisory agent.
 *
 * Calls the local Ollama instance via native fetch (no SDK dependency).
 * Handles timeouts, retries on transient failures, and structured logging.
 * Never logs message content — only metadata (timing, model, token counts).
 */

/** Custom error type for Ollama failures. */
export class OllamaError extends Error {
  constructor(
    message: string,
    public readonly statusCode?: number,
  ) {
    super(message)
    this.name = 'OllamaError'
  }
}

/** A single message in the Ollama chat format. */
export interface OllamaMessage {
  role: 'system' | 'user' | 'assistant' | 'tool'
  content: string
}

/** Options forwarded to Ollama's model inference parameters. */
export interface OllamaCallOptions {
  temperature?: number
  num_ctx?: number
  top_p?: number
  /** Arbitrary extra model options passed through verbatim */
  [key: string]: unknown
}

/** Successful response from callOllama. */
export interface OllamaResponse {
  /** The assistant's text content */
  content: string
  /** Number of tokens in the generated output */
  eval_count: number
  /** Time in milliseconds spent on token generation */
  eval_duration_ms: number
}

/** Internal response shape from the Ollama /api/chat endpoint. */
interface OllamaApiResponse {
  message: {
    role: string
    content: string
  }
  eval_count?: number
  eval_duration?: number
  prompt_eval_count?: number
}

const OLLAMA_BASE_URL = process.env['OLLAMA_BASE_URL'] ?? 'http://localhost:11434'
const OLLAMA_MODEL = process.env['OLLAMA_MODEL'] ?? 'llama3.1:8b'
const REQUEST_TIMEOUT_MS = 60_000
const MAX_RETRIES = 2
const RETRY_BASE_MS = 1_000

/**
 * Calls the Ollama /api/chat endpoint with the given message list.
 *
 * Retries up to MAX_RETRIES times on 5xx responses and network errors.
 * Does NOT retry on 4xx (bad request — fix the payload, not the retry count).
 *
 * @param messages - The full conversation history plus system prompt.
 * @param options  - Optional inference parameter overrides.
 * @returns The assistant's response text and token usage metrics.
 * @throws {OllamaError} On unrecoverable failure after retries.
 */
export async function callOllama(
  messages: OllamaMessage[],
  options?: OllamaCallOptions,
): Promise<OllamaResponse> {
  const startMs = Date.now()
  let lastError: OllamaError | null = null

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    if (attempt > 0) {
      const backoffMs = RETRY_BASE_MS * Math.pow(2, attempt - 1)
      await sleep(backoffMs)
    }

    try {
      const result = await attemptCall(messages, options)
      const timingMs = Date.now() - startMs

      console.log('[ollama] call succeeded', {
        timing_ms: timingMs,
        model: OLLAMA_MODEL,
        eval_count: result.eval_count,
        prompt_tokens: result.prompt_eval_count ?? undefined,
        success: true,
        attempt,
      })

      return {
        content: result.content,
        eval_count: result.eval_count,
        eval_duration_ms: result.eval_duration_ms,
      }
    } catch (err) {
      lastError = err instanceof OllamaError ? err : new OllamaError(String(err))

      // Do not retry on 4xx — these are caller errors.
      if (lastError.statusCode !== undefined && lastError.statusCode < 500) {
        break
      }

      const timingMs = Date.now() - startMs
      console.error('[ollama] call failed', {
        timing_ms: timingMs,
        model: OLLAMA_MODEL,
        success: false,
        attempt,
        error: lastError.message,
        statusCode: lastError.statusCode,
      })
    }
  }

  throw lastError ?? new OllamaError('Unknown Ollama failure')
}

// ---------------------------------------------------------------------------
// Internal helpers
// ---------------------------------------------------------------------------

interface AttemptResult {
  content: string
  eval_count: number
  eval_duration_ms: number
  prompt_eval_count?: number
}

async function attemptCall(
  messages: OllamaMessage[],
  options?: OllamaCallOptions,
): Promise<AttemptResult> {
  const { temperature = 0.4, num_ctx = 8192, top_p = 0.9, ...rest } = options ?? {}

  const body = JSON.stringify({
    model: OLLAMA_MODEL,
    messages,
    stream: false,
    options: { temperature, num_ctx, top_p, ...rest },
  })

  let response: Response
  try {
    response = await fetchWithTimeout(`${OLLAMA_BASE_URL}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
    })
  } catch (err) {
    // Network-level error (ECONNREFUSED, timeout, etc.)
    throw new OllamaError(`Network error calling Ollama: ${String(err)}`)
  }

  if (!response.ok) {
    const bodyText = await response.text().catch(() => '')
    throw new OllamaError(
      `Ollama returned HTTP ${response.status}: ${bodyText.slice(0, 200)}`,
      response.status,
    )
  }

  let data: OllamaApiResponse
  try {
    data = (await response.json()) as OllamaApiResponse
  } catch {
    throw new OllamaError('Ollama response was not valid JSON')
  }

  if (!data.message?.content) {
    throw new OllamaError('Ollama response missing message.content')
  }

  // eval_duration is in nanoseconds; convert to milliseconds.
  const evalDurationMs = data.eval_duration ? Math.round(data.eval_duration / 1_000_000) : 0

  return {
    content: data.message.content,
    eval_count: data.eval_count ?? 0,
    eval_duration_ms: evalDurationMs,
    prompt_eval_count: data.prompt_eval_count,
  }
}

async function fetchWithTimeout(url: string, init: RequestInit): Promise<Response> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)
  try {
    return await fetch(url, { ...init, signal: controller.signal })
  } catch (err) {
    if (controller.signal.aborted) {
      throw new OllamaError(`Ollama request timed out after ${REQUEST_TIMEOUT_MS}ms`)
    }
    throw err
  } finally {
    clearTimeout(timer)
  }
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}
