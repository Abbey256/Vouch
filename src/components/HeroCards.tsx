import { motion, useReducedMotion } from 'framer-motion'
import { Check, MapPin, ShieldCheck } from 'lucide-react'

interface HeroCardData {
  skill: string
  score: number
  status: 'verified' | 'review'
  color: string
}

// Back to front. The last card sits on top and shows in full.
const heroCards: HeroCardData[] = [
  { skill: 'Business Operations (Excel)', score: 88, status: 'verified', color: 'bg-skill-ocean' },
  { skill: 'JavaScript Bug Fix', score: 92, status: 'verified', color: 'bg-skill-ink' },
]

const CARD_PEEK = 56
const CARD_HEIGHT = 190

const stats = [
  { value: '2', label: 'Verified items' },
  { value: '2', label: 'Claimed items' },
  { value: '72', label: 'Vouch score' },
]

export function HeroProfileCard() {
  const reduceMotion = useReducedMotion()
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="rounded-skill bg-[#0B1117] p-6 text-white shadow-card"
    >
      <div className="flex items-center gap-4">
        <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-accent text-20 font-semibold">
          TA
        </span>
        <div className="min-w-0">
          <p className="font-display text-20 font-semibold tracking-[-0.02em]">Tunde Ade</p>
          <p className="text-14 text-white/75">Business Operations &amp; Frontend Developer</p>
          <p className="mt-1 flex items-center gap-1 text-12 text-white/75">
            <MapPin aria-hidden="true" size={12} strokeWidth={1.5} />
            Ilorin, Kwara
          </p>
        </div>
      </div>
      <p className="mt-4 inline-flex items-center gap-1 rounded-pill border border-white/25 bg-white/10 px-2 py-1 text-12 font-medium">
        <ShieldCheck aria-hidden="true" size={12} strokeWidth={1.5} />
        NIN verified (simulated)
      </p>
      <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-white/10 pt-4">
        {stats.map((stat) => (
          <div key={stat.label}>
            <dd className="font-display text-28 font-bold">{stat.value}</dd>
            <dt className="text-12 text-white/75">{stat.label}</dt>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-12 text-white/75">Sample data. The score is illustrative.</p>
    </motion.div>
  )
}

export function HeroCardStack() {
  const reduceMotion = useReducedMotion()
  return (
    <div
      aria-label="Two sample skill cards"
      className="relative"
      style={{ height: CARD_HEIGHT + CARD_PEEK * (heroCards.length - 1) }}
    >
      {heroCards.map((card, index) => (
        <motion.article
          key={`${card.skill}-${card.score}`}
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: index * CARD_PEEK }}
          transition={{ type: 'spring', stiffness: 300, damping: 30, delay: index * 0.08 }}
          className={`absolute inset-x-0 top-0 overflow-hidden rounded-skill border border-white/10 p-4 text-white shadow-card ${card.color}`}
          style={{ zIndex: index + 1, height: CARD_HEIGHT }}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-8 -top-10 h-32 w-32 rounded-full bg-white/10 blur-2xl"
          />
          <div className="relative flex items-start justify-between gap-3">
            <h2 className="text-16 font-semibold leading-tight">{card.skill}</h2>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-pill border border-white/25 bg-white/10 px-2 py-1 text-12 font-medium">
              {card.status === 'verified' && <Check aria-hidden="true" size={12} strokeWidth={1.5} />}
              {card.status === 'verified' ? 'Verified' : 'Needs review'}
            </span>
          </div>
          <p className="relative mt-4 font-display text-40 font-semibold leading-none">{card.score}%</p>
          <div className="relative mt-4 flex items-end justify-between gap-2">
            <p className="text-12 text-white/80">Sample card · 0 tab exits · single screen · 2/2 answers</p>
            <span className="text-12 font-semibold tracking-[0.12em] text-white/75">VOUCH</span>
          </div>
        </motion.article>
      ))}
    </div>
  )
}
