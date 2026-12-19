import type {
  ClaimStatus,
  ExtractedClaim,
  Profile,
  ShareableItemCategory,
  ShareableWalletItem,
  SkillVerification,
  WalletItem,
} from './types'

export type SharedProfile = Pick<
  Profile,
  'slug' | 'full_name' | 'headline' | 'location' | 'avatar_initials'
>

interface ShareableVouchPayload {
  profile: SharedProfile
  items: ShareableWalletItem[]
}

export function createShareableWalletItems(
  claims: ExtractedClaim[],
  verifications: SkillVerification[],
  walletItems: WalletItem[],
): ShareableWalletItem[] {
  const claimItems: ShareableWalletItem[] = claims.map((claim) => ({
    id: `claim:${claim.id}`,
    category: claim.category,
    title: claim.title,
    summary: claim.description,
    status: claim.status,
  }))

  const skillItems: ShareableWalletItem[] = verifications
    .filter((verification) => verification.status !== 'FLAGGED')
    .map((verification) => ({
      id: `skill:${verification.id}`,
      category: 'skill',
      title: verification.skill_name,
      summary: verification.user_submission || verification.lab_prompt,
      status:
        verification.status === 'VERIFIED' ? 'VERIFIED' : 'NEEDS_REVIEW',
      score: verification.status === 'VERIFIED' ? verification.score : undefined,
      verifiedAt: verification.verified_at,
    }))

  const portfolioItems: ShareableWalletItem[] = walletItems.map((item) => ({
    id: `wallet:${item.id}`,
    category: item.kind,
    title: item.title,
    summary: item.summary,
    status: 'CLAIMED',
    organization: item.organization,
  }))

  return [...claimItems, ...skillItems, ...portfolioItems]
}

export function encodeSharedVouch(
  profile: Profile,
  items: ShareableWalletItem[],
): string {
  const payload: ShareableVouchPayload = {
    profile: {
      slug: profile.slug,
      full_name: profile.full_name,
      headline: profile.headline,
      location: profile.location,
      avatar_initials: profile.avatar_initials,
    },
    items,
  }
  const bytes = new TextEncoder().encode(JSON.stringify(payload))
  let binary = ''

  for (let offset = 0; offset < bytes.length; offset += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000))
  }

  return btoa(binary)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/g, '')
}

export function decodeSharedVouch(
  encoded: string,
  slug: string,
): ShareableVouchPayload | null {
  try {
    const base64 = encoded.replace(/-/g, '+').replace(/_/g, '/')
    if (base64.length % 4 === 1) return null

    const binary = atob(base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '='))
    const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0))
    const parsed: unknown = JSON.parse(new TextDecoder().decode(bytes))

    if (
      typeof parsed !== 'object' ||
      parsed === null ||
      !('profile' in parsed) ||
      !('items' in parsed) ||
      !isSharedProfile(parsed.profile, slug) ||
      !Array.isArray(parsed.items) ||
      !parsed.items.every(isShareableWalletItem)
    ) {
      return null
    }

    return { profile: parsed.profile, items: parsed.items }
  } catch {
    return null
  }
}

function isSharedProfile(value: unknown, slug: string): value is SharedProfile {
  return (
    typeof value === 'object' &&
    value !== null &&
    'slug' in value &&
    value.slug === slug &&
    'full_name' in value &&
    typeof value.full_name === 'string' &&
    'headline' in value &&
    typeof value.headline === 'string' &&
    'location' in value &&
    typeof value.location === 'string' &&
    'avatar_initials' in value &&
    typeof value.avatar_initials === 'string'
  )
}

function isShareableWalletItem(value: unknown): value is ShareableWalletItem {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    typeof value.id === 'string' &&
    'category' in value &&
    isShareableItemCategory(value.category) &&
    'title' in value &&
    typeof value.title === 'string' &&
    'summary' in value &&
    typeof value.summary === 'string' &&
    'status' in value &&
    isClaimStatus(value.status) &&
    (!('organization' in value) || typeof value.organization === 'string') &&
    (!('score' in value) ||
      (typeof value.score === 'number' && Number.isFinite(value.score))) &&
    (!('verifiedAt' in value) ||
      (typeof value.verifiedAt === 'string' &&
        Number.isFinite(Date.parse(value.verifiedAt))))
  )
}

function isShareableItemCategory(
  value: unknown,
): value is ShareableItemCategory {
  return (
    value === 'education' ||
    value === 'work' ||
    value === 'skill' ||
    value === 'character' ||
    value === 'project' ||
    value === 'impact' ||
    value === 'endorsement'
  )
}

function isClaimStatus(value: unknown): value is ClaimStatus {
  return (
    value === 'CLAIMED' || value === 'VERIFIED' || value === 'NEEDS_REVIEW'
  )
}
