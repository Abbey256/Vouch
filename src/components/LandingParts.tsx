import { motion, useReducedMotion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import { Check } from 'lucide-react'
import type { ReactNode } from 'react'

// Shared building blocks for the landing page sections.

export type TagKind = 'live' | 'simulated' | 'roadmap'

const tagStyles: Record<TagKind, { label: string; className: string }> = {
  live: { label: 'Live in demo', className: 'border-accent/30 bg-accent-soft text-accent' },
  simulated: { label: 'Simulated in demo', className: 'border-border bg-white text-text' },
  roadmap: { label: 'Roadmap', className: 'border-border bg-background text-muted' },
}

export function Tag({ kind }: { kind: TagKind }) {
  const tag = tagStyles[kind]
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-pill border px-2 py-1 text-12 font-medium ${tag.className}`}
    >
      {tag.label}
    </span>
  )
}

export type PillKind = 'verified' | 'claimed' | 'review'

const pillStyles: Record<PillKind, { label: string; className: string }> = {
  verified: { label: 'Verified', className: 'border-accent/30 bg-accent-soft text-accent' },
  claimed: { label: 'Claimed', className: 'border-border bg-background text-muted' },
  review: { label: 'Needs review', className: 'border-warning/30 bg-warning/10 text-warning' },
}

export function StatusPill({ kind }: { kind: PillKind }) {
  const pill = pillStyles[kind]
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1 rounded-pill border px-2 py-1 text-12 font-medium ${pill.className}`}
    >
      {kind === 'verified' && <Check aria-hidden="true" size={12} strokeWidth={1.5} />}
      {pill.label}
    </span>
  )
}

interface RevealProps {
  children: ReactNode
  delay?: number
  className?: string
}

// Fades a block in once as it scrolls into view (200ms, per DESIGN.md).
export function Reveal({ children, delay = 0, className }: RevealProps) {
  const reduceMotion = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.2, delay }}
    >
      {children}
    </motion.div>
  )
}

interface SectionHeadingProps {
  eyebrow: string
  title: string
  intro: string
}

export function SectionHeading({ eyebrow, title, intro }: SectionHeadingProps) {
  return (
    <div className="mb-8 max-w-2xl">
      <p className="text-14 font-medium text-accent">{eyebrow}</p>
      <h2 className="mt-2 font-display text-28 font-semibold tracking-[-0.02em] sm:text-40">{title}</h2>
      <p className="mt-4 text-16 text-muted">{intro}</p>
    </div>
  )
}

export interface TileData {
  icon: LucideIcon
  title: string
  body: string
  tag: TagKind
}

export function Tile({ icon: Icon, title, body, tag }: TileData) {
  return (
    <article className="flex h-full flex-col rounded-card border border-border bg-white p-6 shadow-subtle">
      <div className="flex items-start justify-between gap-4">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent-soft text-accent">
          <Icon aria-hidden="true" size={20} strokeWidth={1.5} />
        </span>
        <Tag kind={tag} />
      </div>
      <h3 className="mt-4 text-20 font-semibold tracking-[-0.02em]">{title}</h3>
      <p className="mt-2 text-14 text-muted">{body}</p>
    </article>
  )
}
