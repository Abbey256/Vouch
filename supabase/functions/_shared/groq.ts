interface GroqJsonRequest {
  systemPrompt: string
  userPrompt: string
  responseSchema: Record<string, unknown>
  temperature: number
  maxOutputTokens: number
}

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

export function isGroqConfigured(): boolean {
  return Boolean(Deno.env.get('GROQ_API_KEY')?.trim())
}

export async function generateGroqJson({
  systemPrompt,
  userPrompt,
  responseSchema,
  temperature,
  maxOutputTokens,
}: GroqJsonRequest): Promise<unknown> {
  const apiKey = Deno.env.get('GROQ_API_KEY')?.trim()
  if (!apiKey) {
    throw new Error('GROQ_API_KEY is not configured')
  }

  const model = Deno.env.get('GROQ_MODEL')?.trim() || 'openai/gpt-oss-20b'
  let response: Response
  try {
    response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        temperature,
        max_tokens: maxOutputTokens,
        response_format: {
          type: 'json_schema',
          json_schema: {
            name: 'vouch_response',
            strict: false,
            schema: responseSchema,
          },
        },
      }),
    })
  } catch {
    throw new Error('Groq API request failed')
  }

  if (!response.ok) {
    console.error('Groq API request failed with status:', response.status)
    throw new Error('Groq API request failed')
  }

  let payload: unknown
  try {
    payload = await response.json()
  } catch {
    throw new Error('Groq returned invalid JSON')
  }

  if (!isRecord(payload) || !Array.isArray(payload.choices)) {
    throw new Error('Groq returned an invalid response')
  }

  const choice = payload.choices[0]
  if (!isRecord(choice) || !isRecord(choice.message) || typeof choice.message.content !== 'string') {
    throw new Error('Groq returned no generated content')
  }

  const content = choice.message.content.trim()
  if (!content) {
    throw new Error('Groq returned no generated content')
  }

  try {
    return JSON.parse(content) as unknown
  } catch {
    throw new Error('Groq returned invalid JSON content')
  }
}
