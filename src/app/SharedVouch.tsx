import { useEffect, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import { WalletEvidenceItem } from '@/components/WalletEvidenceItem'
import {
  getPersonClaims,
  getProfileBySlug,
  getSkillVerifications,
  getWalletItems,
} from '@/lib/api'
import {
  createShareableWalletItems,
  decodeSharedVouch,
  type SharedProfile,
} from '@/lib/share'
import type { ShareableWalletItem } from '@/lib/types'

export default function SharedVouch() {
  const { slug } = useParams<{ slug: string }>()
  const [searchParams] = useSearchParams()
  const hasDataParam = searchParams.has('data')
  const dataParam = searchParams.get('data') ?? ''
  const itemParam = searchParams.get('items') ?? ''
  const [profile, setProfile] = useState<SharedProfile | null>(null)
  const [visibleItems, setVisibleItems] = useState<ShareableWalletItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    async function loadSharedItems() {
      if (!slug) {
        setLoading(false)
        return
      }

      setLoading(true)
      setError('')

      if (hasDataParam) {
        const payload = decodeSharedVouch(dataParam, slug)
        if (!payload) {
          setProfile(null)
          setVisibleItems([])
          setError('This share link is invalid or incomplete.')
        } else {
          setProfile(payload.profile)
          setVisibleItems(payload.items)
        }
        setLoading(false)
        return
      }

      try {
        const profileData = await getProfileBySlug(slug)
        if (!active) return
        if (!profileData) {
          setProfile(null)
          setVisibleItems([])
          return
        }

        const [verifications, walletItems] = await Promise.all([
          getSkillVerifications(profileData.id),
          getWalletItems(profileData.id),
        ])
        if (!active) return

        const selectedIds = new Set(
          itemParam.split(',').map((id) => id.trim()).filter(Boolean),
        )
        const items = createShareableWalletItems(
          getPersonClaims(profileData.id),
          verifications,
          walletItems,
        ).filter((item) => selectedIds.has(item.id))

        setProfile(profileData)
        setVisibleItems(items)
      } catch (loadError) {
        console.error('Failed to load shared Vouch items:', loadError)
        if (active) {
          setError('Unable to load this shared Vouch. Try the link again.')
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    void loadSharedItems()
    return () => {
      active = false
    }
  }, [dataParam, hasDataParam, itemParam, slug])

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-14 text-muted">Loading shared Vouch…</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4">
        <p className="text-center text-14 text-flag" role="alert">
          {error}
        </p>
      </div>
    )
  }

  if (!profile) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4">
        <div className="text-center">
          <h1 className="font-display text-28 font-semibold text-text">
            Vouch not found
          </h1>
          <p className="mt-2 text-14 text-muted">
            This profile is not available in this demo.
          </p>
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

  return (
    <div className="min-h-screen bg-background text-text">
      <nav className="glass-nav sticky top-0 z-30 border-b border-border">
        <div className="mx-auto flex h-16 max-w-content items-center justify-between px-4 sm:px-6">
          <Link
            aria-label="Vouch home"
            className="inline-flex items-center gap-2 rounded-pill focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            to="/"
          >
            <img alt="" className="h-7 w-7 object-contain" src="/vouch-mark.png" />
            <span className="text-16 font-semibold">Vouch</span>
          </Link>
          <span className="text-14 font-medium text-muted">Read-only view</span>
        </div>
      </nav>

      <main className="mx-auto w-full max-w-content space-y-8 px-4 pb-16 pt-8 sm:px-6 sm:pt-12">
        <section
          aria-labelledby="shared-profile"
          className="rounded-[22px] bg-[#0B1117] p-5 text-white shadow-subtle sm:p-8"
        >
          <div className="flex items-start gap-4">
            <div
              aria-hidden="true"
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-accent text-16 font-semibold text-white sm:h-16 sm:w-16"
            >
              {profile.avatar_initials}
            </div>
            <div className="min-w-0">
              <h1
                className="font-display break-words text-28 font-semibold leading-tight tracking-[-0.03em]"
                id="shared-profile"
              >
                {profile.full_name}
              </h1>
              <p className="mt-1 break-words text-14 leading-6 text-white/75">
                {profile.headline}
              </p>
              <p className="mt-2 inline-flex items-center gap-1.5 text-12 text-white/75">
                <MapPin aria-hidden="true" size={15} strokeWidth={1.5} />
                {profile.location}
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="shared-items">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2
              className="font-display text-20 font-semibold tracking-[-0.02em]"
              id="shared-items"
            >
              Shared proof
            </h2>
            <p className="text-12 text-muted">
              {visibleItems.length} {visibleItems.length === 1 ? 'item' : 'items'}
            </p>
          </div>
          {visibleItems.length > 0 ? (
            <div className="mt-4 space-y-3">
              {visibleItems.map((item) => (
                <WalletEvidenceItem item={item} key={item.id} />
              ))}
            </div>
          ) : (
            <p className="mt-4 rounded-card border border-border bg-white p-5 text-14 leading-6 text-muted">
              No wallet items were selected for this link.
            </p>
          )}
        </section>
      </main>
    </div>
  )
}
