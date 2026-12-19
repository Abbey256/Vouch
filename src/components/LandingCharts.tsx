import { motion, useReducedMotion } from 'framer-motion'
import { CountUp } from './CountUp'

// Plain SVG + framer-motion charts for the landing page. No chart library.

interface DonutStatProps {
  percent: number
  label: string
}

export function DonutStat({ percent, label }: DonutStatProps) {
  const reduceMotion = useReducedMotion()
  const ratio = percent / 100

  return (
    <div className="relative mx-auto h-40 w-40" role="img" aria-label={`${percent}% ${label}`}>
      <svg viewBox="0 0 140 140" className="h-full w-full" aria-hidden="true">
        <circle cx="70" cy="70" r="56" fill="none" strokeWidth="14" className="stroke-black/[0.08]" />
        <g transform="rotate(-90 70 70)">
          <motion.circle
            cx="70"
            cy="70"
            r="56"
            fill="none"
            strokeWidth="14"
            strokeLinecap="round"
            className="stroke-accent"
            initial={{ pathLength: reduceMotion ? ratio : 0 }}
            whileInView={{ pathLength: ratio }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          />
        </g>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <CountUp to={percent} suffix="%" className="font-display text-40 font-bold tracking-[-0.02em] text-text" />
      </div>
    </div>
  )
}

interface BarStatProps {
  percent: number
  label: string
}

export function BarStat({ percent, label }: BarStatProps) {
  const reduceMotion = useReducedMotion()
  const filled = (300 * percent) / 100

  return (
    <svg
      viewBox="0 0 300 12"
      preserveAspectRatio="none"
      className="h-3 w-full"
      role="img"
      aria-label={`${percent}% ${label}`}
    >
      <rect width="300" height="12" rx="3" className="fill-black/[0.08]" />
      <motion.rect
        height="12"
        rx="3"
        className="fill-accent"
        initial={{ width: reduceMotion ? filled : 0 }}
        whileInView={{ width: filled }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
      />
    </svg>
  )
}

export interface ShortlistRow {
  name: string
  count: number
  total: number
}

export function ShortlistBars({ rows }: { rows: ShortlistRow[] }) {
  const reduceMotion = useReducedMotion()

  return (
    <ul className="space-y-4" aria-label="Sample ranked shortlist">
      {rows.map((row, index) => {
        const filled = (300 * row.count) / row.total
        return (
          <li key={row.name}>
            <div className="mb-1 flex items-center justify-between gap-2 text-14">
              <span className="font-medium text-text">
                {index + 1}. {row.name}
              </span>
              <span className="text-muted">
                {row.count} of {row.total} verified skills
              </span>
            </div>
            <svg
              viewBox="0 0 300 12"
              preserveAspectRatio="none"
              className="h-3 w-full"
              role="img"
              aria-label={`${row.name}: ${row.count} of ${row.total} verified skills`}
            >
              <rect width="300" height="12" rx="3" className="fill-black/[0.08]" />
              <motion.rect
                height="12"
                rx="3"
                className="fill-accent"
                initial={{ width: reduceMotion ? filled : 0 }}
                whileInView={{ width: filled }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 1, ease: 'easeOut', delay: index * 0.1 }}
              />
            </svg>
          </li>
        )
      })}
    </ul>
  )
}
