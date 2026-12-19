export type EmployerType = 'barber' | 'shop' | 'startup' | 'SME'

export type OnboardingData =
  | {
      role: 'person'
      fullName: string
      initials: string
      careerGoal: string
      slug: string
    }
  | {
      role: 'employer'
      companyName: string
      companyType: EmployerType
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

function isOnboardingData(value: unknown): value is OnboardingData {
  if (typeof value !== 'object' || value === null) return false

  const data = value as Record<string, unknown>

  if (data.role === 'person') {
    return (
      typeof data.fullName === 'string' &&
      typeof data.initials === 'string' &&
      typeof data.careerGoal === 'string' &&
      typeof data.slug === 'string' &&
      data.slug.length > 0
    )
  }

  if (data.role === 'employer') {
    return (
      typeof data.companyName === 'string' &&
      ['barber', 'shop', 'startup', 'SME'].includes(String(data.companyType))
    )
  }

  return false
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

  if (!isOnboardingData(parsed)) {
    console.error('The saved demo onboarding profile has an invalid shape.')
    return null
  }

  return parsed
}
