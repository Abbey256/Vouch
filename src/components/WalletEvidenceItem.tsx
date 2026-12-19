import { AlertCircle, Check } from 'lucide-react'
import type { ShareableWalletItem } from '@/lib/types'

interface WalletEvidenceItemProps {
  item: ShareableWalletItem
}

export function WalletEvidenceItem({ item }: WalletEvidenceItemProps) {
  const statusLabel =
    item.status === 'VERIFIED'
      ? 'Verified'
      : item.status === 'NEEDS_REVIEW'
        ? 'Needs review'
        : 'Claimed'
  const statusClass =
    item.status === 'VERIFIED'
      ? 'bg-accent-soft text-accent'
      : item.status === 'NEEDS_REVIEW'
        ? 'bg-background text-warning'
        : 'bg-background text-muted'

  return (
    <article className="rounded-card border border-border bg-white p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="break-words text-16 font-semibold text-text">
            {item.title}
          </h3>
          <p className="mt-1 text-12 capitalize text-muted">
            {item.category.replace('-', ' ')}
          </p>
        </div>
        <span
          className={`inline-flex min-h-7 shrink-0 items-center gap-1.5 rounded-pill px-3 text-12 font-medium ${statusClass}`}
        >
          {item.status === 'VERIFIED' && (
            <Check aria-hidden="true" size={14} strokeWidth={2} />
          )}
          {item.status === 'NEEDS_REVIEW' && (
            <AlertCircle aria-hidden="true" size={14} strokeWidth={1.5} />
          )}
          {statusLabel}
        </span>
      </div>
      {item.organization && (
        <p className="mt-2 text-14 font-medium text-text">{item.organization}</p>
      )}
      <p className="mt-2 break-words text-14 leading-6 text-muted">
        {item.summary}
      </p>
      {(item.score !== undefined || item.verifiedAt) && (
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-12 text-muted">
          {item.score !== undefined && <span>Score {item.score}%</span>}
          {item.verifiedAt && (
            <span>
              Verified{' '}
              {new Date(item.verifiedAt).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </span>
          )}
        </div>
      )}
    </article>
  )
}
