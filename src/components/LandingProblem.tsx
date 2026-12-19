import { Users } from 'lucide-react'
import { BarStat, DonutStat } from './LandingCharts'
import { CountUp } from './CountUp'
import { Reveal, SectionHeading } from './LandingParts'

// Only sourced numbers appear here. Never add a statistic without a source.
export function LandingProblem() {
  return (
    <section className="bg-white px-4 py-16 sm:px-6 lg:py-20">
      <div className="mx-auto max-w-content">
        <SectionHeading
          eyebrow="The problem"
          title="A CV alone is not enough to trust, so employers trust who they know."
          intro="Two sourced numbers and one pattern explain why skilled people without connections get missed."
        />
        <div className="grid gap-6 md:grid-cols-3">
          <Reveal>
            <article className="flex h-full flex-col rounded-card border border-border bg-background p-6">
              <DonutStat percent={64} label="of Nigerian graduates are unemployed" />
              <p className="mt-6 text-center text-20 font-semibold tracking-[-0.02em]">
                of Nigerian graduates are unemployed
              </p>
              <p className="mt-2 text-center text-12 text-muted">
                Source: Jobberman &amp; Mastercard Foundation, Dec 2026.
              </p>
            </article>
          </Reveal>
          <Reveal delay={0.05}>
            <article className="flex h-full flex-col rounded-card border border-border bg-background p-6">
              <p className="font-display text-40 font-bold tracking-[-0.02em]">
                <CountUp to={38.5} decimals={1} suffix="%" />
              </p>
              <div className="mt-4">
                <BarStat percent={38.5} label="of 19,368 AI-led interviews were flagged for cheating" />
              </div>
              <p className="mt-6 text-20 font-semibold tracking-[-0.02em]">
                of 19,368 AI-led interviews were flagged for cheating
              </p>
              <p className="mt-2 text-12 text-muted">Source: Fabric, Jul 2025 to Jan 2026.</p>
            </article>
          </Reveal>
          <Reveal delay={0.1}>
            <article className="flex h-full flex-col rounded-card border border-border bg-background p-6">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent-soft text-accent">
                <Users aria-hidden="true" size={20} strokeWidth={1.5} />
              </span>
              <p className="mt-6 font-display text-28 font-semibold tracking-[-0.02em]">Hiring by referral only</p>
              <p className="mt-4 text-14 text-muted">
                When every CV looks polished, a CV alone cannot show what someone can do, so employers fall back on referrals. A graduate in Ilorin with real skills
                but no connections never reaches the shortlist.
              </p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
