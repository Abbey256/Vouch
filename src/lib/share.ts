import type {
  ExtractedClaim,
  ShareableWalletItem,
  SkillVerification,
  WalletItem,
} from './types'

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
