import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { generateGroqJson, isGroqConfigured } from '../_shared/groq.ts'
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

function getClaimsValidationErrors(value: unknown): string[] {
  if (typeof value !== 'object' || value === null) return ['response_not_object']

  const claims = (value as Record<string, unknown>).claims
  if (!Array.isArray(claims)) return ['claims_not_array']

  const errors: string[] = []
  if (claims.length > 20) errors.push('too_many_claims')

  claims.forEach((value, index) => {
    if (typeof value !== 'object' || value === null) {
      errors.push(`claim_${index + 1}_not_object`)
      return
    }

    const claim = value as Record<string, unknown>
    const validCategory =
      claim.category === 'education' ||
      claim.category === 'work' ||
      claim.category === 'skill' ||
      claim.category === 'character'
    if (!validCategory) errors.push(`claim_${index + 1}_invalid_category`)
    if (typeof claim.title !== 'string' || claim.title.trim().length === 0 || claim.title.length > 120) {
      errors.push(`claim_${index + 1}_invalid_title`)
    }
    if (
      typeof claim.description !== 'string' ||
      claim.description.trim().length === 0 ||
      claim.description.length > 500
    ) {
      errors.push(`claim_${index + 1}_invalid_description`)
    }

    const validSkillName =
      claim.skillName === null ||
      claim.skillName === supportedSkills[0] ||
      claim.skillName === supportedSkills[1]
    if (!validSkillName) errors.push(`claim_${index + 1}_invalid_skill_name`)
    if (claim.category !== 'skill' && claim.skillName !== null) {
      errors.push(`claim_${index + 1}_skill_name_on_non_skill`)
    }
  })

  return errors
}

function isClaimsResponse(value: unknown): value is { claims: RawClaim[] } {
  if (getClaimsValidationErrors(value).length > 0) return false
  const claims = (value as Record<string, unknown>).claims
  if (!Array.isArray(claims)) return false
  return claims.every(isRawClaim)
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
  if (!isGroqConfigured()) {
    return jsonResponse({ error: 'Groq API key is not configured' }, 503)
  }

  const systemPrompt = `You extract evidence claims from a fictional sample CV for Vouch. Return only information explicitly stated in the CV; do not infer, embellish, or invent facts. Ignore names, contact details, identity numbers, and other personal identifiers. Categorize each claim as education, work, skill, or character. Split distinct skills into separate claims. A character claim must be an explicitly stated trait or behavior. Set skillName to exactly "Business Operations (Excel)" or "JavaScript Bug Fix" only when the CV explicitly supports that demo verification skill; otherwise use null. For every non-skill claim, skillName must be null. Keep each title under 120 characters and each description under 500 characters.`
  const userPrompt = `Extract up to 20 concise claims from this fictional CV. Keep titles under 120 characters and descriptions under 500 characters:\n\n${cvText.trim()}`
  const responseSchema = {
    type: 'object',
    required: ['claims'],
    properties: {
      claims: {
        type: 'array',
        maxItems: 20,
        items: {
          type: 'object',
          required: ['category', 'title', 'description', 'skillName'],
          properties: {
            category: {
              type: 'string',
              enum: ['education', 'work', 'skill', 'character'],
            },
            title: { type: 'string', maxLength: 120 },
            description: { type: 'string', maxLength: 500 },
            skillName: {
              type: ['string', 'null'],
              enum: [...supportedSkills, null],
            },
          },
        },
      },
    },
  }

  let parsed: unknown
  try {
    parsed = await generateGroqJson({
      systemPrompt,
      userPrompt,
      responseSchema,
      temperature: 0.2,
      maxOutputTokens: 1800,
    })
  } catch (error) {
    console.error('Groq claims request failed:', error instanceof Error ? error.message : 'Unknown error')
    return jsonResponse({ error: 'Claims extraction request failed' }, 502)
  }

  if (!isClaimsResponse(parsed)) {
    const validationErrors = getClaimsValidationErrors(parsed)
    console.error('Groq claims validation failed:', validationErrors)
    return jsonResponse(
      { error: 'Groq returned claims with an invalid shape', validationErrors },
      502,
    )
  }

  const claims = parsed.claims.map((claim, index) => ({
      id: `claim-${index + 1}`,
      ...claim,
      status: 'CLAIMED' as const,
    }))

  return jsonResponse({ claims }, 200)
})
