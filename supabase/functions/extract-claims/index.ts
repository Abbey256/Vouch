import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'

const OPENROUTER_API_KEY = Deno.env.get('OPENROUTER_API_KEY')
const OPENROUTER_MODEL =
  Deno.env.get('OPENROUTER_MODEL') || 'anthropic/claude-haiku-5.5'
const supportedSkills = [
  'Business Operations (Excel)',
  'JavaScript Bug Fix',
] as const
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers':
    'authorization, x-client-info, apikey, content-type',
}

interface RawClaim {
  category: 'education' | 'work' | 'skill' | 'character'
  title: string
  description: string
  skillName: (typeof supportedSkills)[number] | null
}

function jsonResponse(body: unknown, status: number) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...corsHeaders,
      'Content-Type': 'application/json',
    },
  })
}

function isRawClaim(value: unknown): value is RawClaim {
  if (typeof value !== 'object' || value === null) return false
  const claim = value as Record<string, unknown>

  return (
    (claim.category === 'education' ||
      claim.category === 'work' ||
      claim.category === 'skill' ||
      claim.category === 'character') &&
    typeof claim.title === 'string' &&
    claim.title.trim().length > 0 &&
    claim.title.length <= 120 &&
    typeof claim.description === 'string' &&
    claim.description.trim().length > 0 &&
    claim.description.length <= 500 &&
    (claim.skillName === null ||
      claim.skillName === supportedSkills[0] ||
      claim.skillName === supportedSkills[1]) &&
    (claim.category === 'skill' || claim.skillName === null)
  )
}

function isClaimsResponse(value: unknown): value is { claims: RawClaim[] } {
  if (typeof value !== 'object' || value === null) return false
  const claims = (value as Record<string, unknown>).claims
  return (
    Array.isArray(claims) &&
    claims.length <= 20 &&
    claims.every(isRawClaim)
  )
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }
  if (req.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed' }, 405)
  }

  let requestBody: unknown
  try {
    requestBody = await req.json()
  } catch {
    return jsonResponse({ error: 'Request body must be valid JSON' }, 400)
  }

  if (typeof requestBody !== 'object' || requestBody === null) {
    return jsonResponse({ error: 'Request body must be an object' }, 400)
  }

  const cvText = (requestBody as Record<string, unknown>).cvText
  if (
    typeof cvText !== 'string' ||
    cvText.trim().length === 0 ||
    cvText.length > 20000
  ) {
    return jsonResponse(
      { error: 'cvText must contain 1 to 20,000 characters' },
      400,
    )
  }
  if (!OPENROUTER_API_KEY) {
    return jsonResponse({ error: 'OpenRouter API key is not configured' }, 500)
  }

  const systemPrompt = `You extract evidence claims from a fictional sample CV for Vouch. Return only information explicitly stated in the CV; do not infer, embellish, or invent facts. Ignore names, contact details, identity numbers, and other personal identifiers. Categorize each claim as education, work, skill, or character. Split distinct skills into separate claims. A character claim must be an explicitly stated trait or behavior. Set skillName to exactly "Business Operations (Excel)" or "JavaScript Bug Fix" only when the CV explicitly supports that demo verification skill; otherwise use null. Set skillName to null for every non-skill claim.`
  const userPrompt = `Extract up to 20 concise claims from this fictional CV:\n\n${cvText.trim()}`
  const responseSchema = {
    type: 'object',
    additionalProperties: false,
    required: ['claims'],
    properties: {
      claims: {
        type: 'array',
        maxItems: 20,
        items: {
          type: 'object',
          additionalProperties: false,
          required: ['category', 'title', 'description', 'skillName'],
          properties: {
            category: {
              type: 'string',
              enum: ['education', 'work', 'skill', 'character'],
            },
            title: { type: 'string' },
            description: { type: 'string' },
            skillName: {
              type: ['string', 'null'],
              enum: [...supportedSkills, null],
            },
          },
        },
      },
    },
  }

  let response: Response
  try {
    response = await fetch(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${OPENROUTER_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: OPENROUTER_MODEL,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt },
          ],
          response_format: {
            type: 'json_schema',
            json_schema: {
              name: 'vouch_cv_claims',
              strict: true,
              schema: responseSchema,
            },
          },
          temperature: 0.2,
          max_tokens: 1800,
        }),
      },
    )
  } catch (error) {
    console.error('OpenRouter claims request failed:', error)
    return jsonResponse({ error: 'Claims extraction request failed' }, 502)
  }

  if (!response.ok) {
    console.error('OpenRouter claims request returned status:', response.status)
    return jsonResponse({ error: 'Claims extraction request failed' }, 502)
  }

  let responseData: unknown
  try {
    responseData = await response.json()
  } catch {
    return jsonResponse({ error: 'OpenRouter returned invalid JSON' }, 502)
  }

  const content =
    typeof responseData === 'object' && responseData !== null
      ? (responseData as {
          choices?: Array<{ message?: { content?: unknown } }>
        }).choices?.[0]?.message?.content
      : undefined
  if (typeof content !== 'string') {
    return jsonResponse({ error: 'OpenRouter returned no claims content' }, 502)
  }

  let parsed: unknown
  try {
    parsed = JSON.parse(content)
  } catch {
    return jsonResponse({ error: 'OpenRouter returned invalid claims JSON' }, 502)
  }

  if (!isClaimsResponse(parsed)) {
    return jsonResponse({ error: 'OpenRouter returned claims with an invalid shape' }, 502)
  }

  const claims = parsed.claims.map((claim, index) => ({
      id: `claim-${index + 1}`,
      ...claim,
      status: 'CLAIMED' as const,
    }))

  return jsonResponse({ claims }, 200)
})
