import type { ExtractedClaim, Job } from './types'

export type EmployerType =
  | 'barber-shop'
  | 'school'
  | 'shop-sme'
  | 'startup'
  | 'other'
export type EmployerVerificationMethod = 'cac' | 'phone-location'

function normalizeEmployerType(value: unknown): EmployerType | null {
  if (
    value === 'barber-shop' ||
    value === 'school' ||
    value === 'shop-sme' ||
    value === 'startup' ||
    value === 'other'
  ) {
    return value
  }
  if (value === 'barber') return 'barber-shop'
  if (value === 'shop' || value === 'SME') return 'shop-sme'
  return null
}

function isEmployerVerificationMethod(
  value: unknown,
): value is EmployerVerificationMethod {
  return value === 'cac' || value === 'phone-location'
}

function isEmployerJob(value: unknown): value is Job {
  if (typeof value !== 'object' || value === null) return false
  const job = value as Record<string, unknown>
  const supportedSkills = [
    'Business Operations (Excel)',
    'JavaScript Bug Fix',
  ]

  return (
    typeof job.id === 'string' &&
    job.id.length > 0 &&
    typeof job.company_name === 'string' &&
    typeof job.title === 'string' &&
    typeof job.location === 'string' &&
    typeof job.summary === 'string' &&
    Array.isArray(job.required_skills_json) &&
    job.required_skills_json.length > 0 &&
    job.required_skills_json.length <= supportedSkills.length &&
    job.required_skills_json.every(
      (skill) => typeof skill === 'string' && supportedSkills.includes(skill),
    ) &&
    (job.source === undefined ||
      job.source === 'seed' ||
      job.source === 'web-simulated' ||
      job.source === 'employer-created')
  )
}

export type OnboardingData =
  | {
      role: 'person'
      fullName: string
      initials: string
      careerGoal: string
      slug: string
      location: string
      claims: ExtractedClaim[]
    }
  | {
      role: 'employer'
      companyName: string
      companyType: EmployerType
      verificationMethod: EmployerVerificationMethod
      job?: Job
    }

const storageKey = 'vouch.onboarding'

export function createPersonSlug(
  fullName: string,
  reservedSlugs: readonly string[] = [],
): string {
  const baseSlug =
    fullName
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'vouch-candidate'

  let slug = baseSlug
  let suffix = 2
  while (reservedSlugs.includes(slug)) {
    slug = `${baseSlug}-${suffix}`
    suffix += 1
  }

  return slug
}

function isExtractedClaim(value: unknown): value is ExtractedClaim {
  if (typeof value !== 'object' || value === null) return false
  const claim = value as Record<string, unknown>

  return (
    typeof claim.id === 'string' &&
    claim.id.length > 0 &&
    (claim.category === 'education' ||
      claim.category === 'work' ||
      claim.category === 'skill' ||
      claim.category === 'character') &&
    typeof claim.title === 'string' &&
    claim.title.length > 0 &&
    claim.title.length <= 120 &&
    typeof claim.description === 'string' &&
    claim.description.length > 0 &&
    claim.description.length <= 500 &&
    (claim.skillName === null ||
      claim.skillName === 'Business Operations (Excel)' ||
      claim.skillName === 'JavaScript Bug Fix') &&
    (claim.category === 'skill' || claim.skillName === null) &&
    (claim.status === 'CLAIMED' ||
      claim.status === 'VERIFIED' ||
      claim.status === 'NEEDS_REVIEW')
  )
}

function normalizeOnboardingData(value: unknown): OnboardingData | null {
  if (typeof value !== 'object' || value === null) return null

  const data = value as Record<string, unknown>

  if (data.role === 'person') {
    if (
      typeof data.fullName !== 'string' ||
      typeof data.initials !== 'string' ||
      typeof data.careerGoal !== 'string'
    ) {
      return null
    }
    const slug =
      typeof data.slug === 'string' && data.slug.length > 0
        ? data.slug
        : createPersonSlug(data.fullName)

    const claims =
      data.claims === undefined
        ? []
        : Array.isArray(data.claims) &&
            data.claims.length <= 20 &&
            data.claims.every(isExtractedClaim)
          ? data.claims
          : null
    if (!claims) return null

    return {
      role: 'person',
      fullName: data.fullName,
      initials: data.initials,
      careerGoal: data.careerGoal,
      slug,
      location:
        typeof data.location === 'string' && data.location.trim()
          ? data.location
          : 'Ilorin, Kwara',
      claims,
    }
  }

  if (data.role === 'employer') {
    const companyType = normalizeEmployerType(data.companyType)
    if (
      typeof data.companyName === 'string' &&
      companyType
    ) {
      return {
        role: 'employer',
        companyName: data.companyName,
        companyType,
        verificationMethod: isEmployerVerificationMethod(
          data.verificationMethod,
        )
          ? data.verificationMethod
          : 'cac',
        ...(isEmployerJob(data.job) ? { job: data.job } : {}),
      }
    }
  }

  return null
}

export function saveOnboardingData(data: OnboardingData) {
  window.localStorage.setItem(storageKey, JSON.stringify(data))
}

export function resetVouchDemoStorage() {
  const keysToRemove: string[] = []

  for (let index = 0; index < window.localStorage.length; index += 1) {
    const key = window.localStorage.key(index)
    if (key?.startsWith('vouch.')) keysToRemove.push(key)
  }

  for (const key of keysToRemove) {
    window.localStorage.removeItem(key)
  }
}

export function readOnboardingData(): OnboardingData | null {
  let stored: string | null

  try {
    stored = window.localStorage.getItem(storageKey)
  } catch (error) {
    if (!(error instanceof DOMException)) throw error
    console.error('Unable to read the saved demo onboarding profile.', error)
    return null
  }

  if (!stored) return null

  let parsed: unknown
  try {
    parsed = JSON.parse(stored)
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error
    console.error('The saved demo onboarding profile is not valid JSON.', error)
    return null
  }

  const normalized = normalizeOnboardingData(parsed)
  if (!normalized) {
    console.error('The saved demo onboarding profile has an invalid shape.')
    return null
  }

  return normalized
}
