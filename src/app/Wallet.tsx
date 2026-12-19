import { useEffect, useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { Check, Link2, MapPin, ShieldCheck } from 'lucide-react'
import { CardStack } from '@/components/CardStack'
import { WalletEvidenceItem } from '@/components/WalletEvidenceItem'
import {
  getPersonClaims,
  getProfileBySlug,
  getSkillVerifications,
  getWalletItems,
} from '@/lib/api'
import { createShareableWalletItems, encodeSharedVouch } from '@/lib/share'
import type {
  Profile,
  ShareableWalletItem,
  SkillVerification,
} from '@/lib/types'

export default function Wallet() {
  const { slug } = useParams<{ slug: string }>()
  const [searchParams] = useSearchParams()
  const newCardId = searchParams.get('new')

  const [profile, setProfile] = useState<Profile | null>(null)
  const [verifications, setVerifications] = useState<SkillVerification[]>([])
  const [shareableItems, setShareableItems] = useState<ShareableWalletItem[]>([])
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [shareOpen, setShareOpen] = useState(false)
  const [shareMessage, setShareMessage] = useState('')
  const [copySuccess, setCopySuccess] = useState(false)

  useEffect(() => {
    let active = true

    async function loadData() {
      if (!slug) {
        setLoading(false)
        return
      }

      setLoading(true)
      setLoadError('')
      try {
        const profileData = await getProfileBySlug(slug)
        if (!active) return
        if (!profileData) {
          setProfile(null)
          setVerifications([])
          setShareableItems([])
          setSelectedIds(new Set())
          return
        }

        const [verificationsData, itemsData] = await Promise.all([
          getSkillVerifications(profileData.id),
          getWalletItems(profileData.id),
        ])
        if (!active) return

        const claims = getPersonClaims(profileData.id)
        const shareItems = createShareableWalletItems(
          claims,
          verificationsData,
          itemsData,
        )
        setProfile(profileData)
        setVerifications(verificationsData)
        setShareableItems(shareItems)
        setSelectedIds(new Set(shareItems.map((item) => item.id)))
      } catch (error) {
        console.error('Failed to load wallet data:', error)
        if (active) {
          setLoadError('Unable to load this wallet. Reset the demo and try again.')
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    void loadData()
    return () => {
      active = false
    }
  }, [slug])

  const claimsByCategory = useMemo(
    () => ({
      education: shareableItems.filter(
        (item) => item.category === 'education',
      ),
      work: shareableItems.filter((item) => item.category === 'work'),
      skills: shareableItems.filter(
        (item) => item.category === 'skill' && item.id.startsWith('claim:'),
      ),
      character: shareableItems.filter(
        (item) => item.category === 'character',
      ),
      projects: shareableItems.filter((item) => item.category === 'project'),
      endorsements: shareableItems.filter(
        (item) => item.category === 'endorsement',
      ),
    }),
    [shareableItems],
  )

  const verifiedCount = shareableItems.filter(
    (item) => item.status === 'VERIFIED',
  ).length
  const claimedCount = shareableItems.filter(
    (item) => item.status === 'CLAIMED',
  ).length
  const verifiedScores = verifications
    .filter((item) => item.status === 'VERIFIED')
    .map((item) => item.score)
  const vouchScore = verifiedScores.length
    ? Math.round(
        verifiedScores.reduce((total, score) => total + score, 0) /
          verifiedScores.length,
      )
    : 0

  async function copyShareLink() {
    if (!profile || selectedIds.size === 0) return

    const selectedItems = shareableItems.filter((item) =>
      selectedIds.has(item.id),
    )
    if (selectedItems.length === 0) return

    const shareUrl = new URL(
      `/v/${encodeURIComponent(profile.slug)}`,
      window.location.origin,
    )
    shareUrl.searchParams.set(
      'data',
      encodeSharedVouch(profile, selectedItems),
    )

    setShareMessage('')
    try {
      await navigator.clipboard.writeText(shareUrl.toString())
      setCopySuccess(true)
      setShareMessage('Share link copied.')
      window.setTimeout(() => setCopySuccess(false), 2000)
    } catch (error) {
      console.error('Failed to copy the share link:', error)
      setCopySuccess(false)
      setShareMessage('Could not copy the link. Check browser clipboard permissions.')
    }
  }

  function toggleShareItem(itemId: string, checked: boolean) {
    setSelectedIds((current) => {
      const next = new Set(current)
      if (checked) next.add(itemId)
      else next.delete(itemId)
      return next
    })
    setCopySuccess(false)
    setShareMessage('')
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-14 text-muted">Loading wallet…</p>
      </div>
    )
  }

  if (loadError) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4">
        <p className="text-center text-14 text-flag" role="alert">
          {loadError}
        </p>
      </div>
    )
  }

  if (!profile) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4">
        <div className="text-center">
          <h1 className="font-display text-28 font-semibold tracking-[-0.02em] text-text">
            Profile not found
          </h1>
          <p className="mt-2 text-14 text-muted">This wallet does not exist.</p>
          <Link
            className="mt-6 inline-flex min-h-11 items-center rounded-pill bg-accent px-5 text-14 font-semibold text-white hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            to="/"
          >
            Back to home
          </Link>
        </div>
      </div>
    )
  }

  const portfolioItems = [
    ...claimsByCategory.projects,
    ...claimsByCategory.endorsements,
  ]

  return (
    <div className="min-h-screen bg-background text-text">
      <nav className="glass-nav fixed inset-x-0 top-0 z-30 border-b border-border">
        <div className="mx-auto flex h-16 max-w-content items-center justify-between px-4 sm:px-6">
          <Link
            aria-label="Vouch home"
            className="inline-flex items-center gap-2 rounded-pill focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            to="/"
          >
            <img alt="" className="h-7 w-7 object-contain" src="/vouch-mark.png" />
            <span className="text-16 font-semibold">Vouch</span>
          </Link>
          <Link
            className="inline-flex min-h-11 items-center rounded-pill border border-border bg-white px-4 text-14 font-medium text-text hover:bg-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            to="/jobs"
          >
            Browse jobs
          </Link>
        </div>
      </nav>

      <main className="mx-auto w-full max-w-content space-y-8 px-4 pb-16 pt-24 sm:px-6">
        <section
          aria-labelledby="wallet-profile"
          className="rounded-[22px] bg-[#0B1117] p-5 text-white shadow-subtle sm:p-8"
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex min-w-0 items-start gap-4">
              <div
                aria-hidden="true"
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-accent text-16 font-semibold text-white sm:h-16 sm:w-16"
              >
                {profile.avatar_initials}
              </div>
              <div className="min-w-0">
                <h1
                  className="font-display break-words text-28 font-semibold leading-tight tracking-[-0.03em]"
                  id="wallet-profile"
                >
                  {profile.full_name}
                </h1>
                <p className="mt-1 break-words text-14 leading-6 text-white/75">
                  {profile.headline}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-12 text-white/75">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin aria-hidden="true" size={15} strokeWidth={1.5} />
                    {profile.location}
                  </span>
                  <span className="inline-flex min-h-8 items-center gap-1.5 rounded-pill border border-white/15 bg-white/10 px-3 text-white">
                    <ShieldCheck aria-hidden="true" size={15} strokeWidth={1.5} />
                    NIN verified (simulated)
                  </span>
                </div>
              </div>
            </div>

            <button
              aria-expanded={shareOpen}
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-pill bg-white px-5 text-14 font-semibold text-text hover:bg-white/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              onClick={() => {
                setShareOpen((open) => !open)
                setShareMessage('')
              }}
              type="button"
            >
              <Link2 aria-hidden="true" size={17} strokeWidth={1.5} />
              {shareOpen ? 'Close sharing' : 'Share my Vouch'}
            </button>
          </div>

          <dl className="mt-7 grid grid-cols-3 gap-3 border-t border-white/15 pt-5 sm:mt-8 sm:gap-6 sm:pt-6">
            <Stat label="Verified items" value={verifiedCount} />
            <Stat label="Claimed items" value={claimedCount} />
            <Stat label="Vouch score" value={vouchScore} suffix="%" />
          </dl>
        </section>

        {shareOpen && (
          <section
            aria-labelledby="share-heading"
            className="rounded-card border border-border bg-white p-5 shadow-subtle sm:p-6"
          >
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2
                  className="font-display text-20 font-semibold tracking-[-0.02em]"
                  id="share-heading"
                >
                  Choose what to share
                </h2>
                <p className="mt-1 text-14 leading-6 text-muted">
                  Only selected items appear on your read-only Vouch link.
                </p>
              </div>
              <button
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-pill bg-accent px-5 text-14 font-semibold text-white hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50"
                disabled={selectedIds.size === 0}
                onClick={() => void copyShareLink()}
                type="button"
              >
                {copySuccess ? (
                  <Check aria-hidden="true" size={17} strokeWidth={1.5} />
                ) : (
                  <Link2 aria-hidden="true" size={17} strokeWidth={1.5} />
                )}
                {copySuccess ? 'Link copied' : 'Copy share link'}
              </button>
            </div>

            {shareableItems.length === 0 ? (
              <p className="mt-5 rounded-button bg-background p-4 text-14 text-muted">
                Add wallet items before creating a share link.
              </p>
            ) : (
              <ul className="mt-5 divide-y divide-border border-y border-border">
                {shareableItems.map((item) => (
                  <li className="py-3" key={item.id}>
                    <label className="flex cursor-pointer items-start gap-3">
                      <input
                        checked={selectedIds.has(item.id)}
                        className="mt-1 h-4 w-4 accent-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                        onChange={(event) =>
                          toggleShareItem(item.id, event.target.checked)
                        }
                        type="checkbox"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block break-words text-14 font-medium text-text">
                          {item.title}
                        </span>
                        <span className="mt-1 block text-12 capitalize text-muted">
                          {item.category.replace('-', ' ')} ·{' '}
                          {item.status === 'NEEDS_REVIEW'
                            ? 'Needs review'
                            : item.status === 'VERIFIED'
                              ? 'Verified'
                              : 'Claimed'}
                        </span>
                      </span>
                    </label>
                  </li>
                ))}
              </ul>
            )}
            {shareMessage && (
              <p className="mt-3 text-14 text-muted" role="status">
                {shareMessage}
              </p>
            )}
          </section>
        )}

        <section aria-labelledby="education-heading">
          <SectionHeading id="education-heading">Education</SectionHeading>
          <EvidenceList items={claimsByCategory.education} emptyText="No education claims yet." />
        </section>

        <section aria-labelledby="work-heading">
          <SectionHeading id="work-heading">Work</SectionHeading>
          <EvidenceList items={claimsByCategory.work} emptyText="No work claims yet." />
        </section>

        <section aria-labelledby="skills-heading">
          <SectionHeading id="skills-heading">Skills</SectionHeading>
          <EvidenceList items={claimsByCategory.skills} emptyText="No skill claims yet." />
          <div className="mt-4">
            <CardStack
              newCardId={newCardId || undefined}
              verifications={verifications}
            />
          </div>
        </section>

        <section aria-labelledby="character-heading">
          <SectionHeading id="character-heading">Character</SectionHeading>
          <EvidenceList items={claimsByCategory.character} emptyText="No character claims yet." />
        </section>

        {portfolioItems.length > 0 && (
          <section aria-labelledby="portfolio-heading">
            <SectionHeading id="portfolio-heading">Projects and endorsements</SectionHeading>
            <EvidenceList items={portfolioItems} emptyText="" />
          </section>
        )}
      </main>
    </div>
  )
}

function Stat({
  label,
  value,
  suffix = '',
}: {
  label: string
  value: number
  suffix?: string
}) {
  return (
    <div className="min-w-0">
      <dt className="text-12 leading-5 text-white/65">{label}</dt>
      <dd className="mt-1 font-display text-20 font-semibold tabular-nums text-white">
        {value}
        {suffix}
      </dd>
    </div>
  )
}

function SectionHeading({
  children,
  id,
}: {
  children: string
  id: string
}) {
  return (
    <h2
      className="font-display text-20 font-semibold tracking-[-0.02em] text-text"
      id={id}
    >
      {children}
    </h2>
  )
}

function EvidenceList({
  items,
  emptyText,
}: {
  items: ShareableWalletItem[]
  emptyText: string
}) {
  if (items.length === 0) {
    return <p className="mt-3 text-14 text-muted">{emptyText}</p>
  }

  return (
    <div className="mt-3 space-y-3">
      {items.map((item) => (
        <WalletEvidenceItem item={item} key={item.id} />
      ))}
    </div>
  )
}
