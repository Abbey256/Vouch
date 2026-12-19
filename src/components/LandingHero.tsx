import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { HeroCardStack, HeroProfileCard } from './HeroCards'
import { StatusPill } from './LandingParts'
import type { PillKind } from './LandingParts'

const proofList: Array<{ title: string; detail: string; kind: PillKind }> = [
  { title: 'JavaScript Bug Fix', detail: 'AI skill lab, 2/2 answers', kind: 'verified' },
  { title: 'Reliable Team Player', detail: 'Endorsement from a university supervisor', kind: 'verified' },
  { title: 'Local Business Inventory Tracker', detail: 'Project, no proof attached yet', kind: 'claimed' },
  { title: 'Campus Event Management Dashboard', detail: 'Project, no proof attached yet', kind: 'claimed' },
]

const primaryLink =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-pill bg-accent px-8 py-3 text-16 font-semibold text-white hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'
const secondaryLink =
  'inline-flex min-h-12 items-center justify-center rounded-pill border border-border bg-white px-8 py-3 text-16 font-semibold text-text hover:bg-accent-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'

export function LandingHero({ employerJobId }: { employerJobId: string }) {
  return (
    <section className="mx-auto grid max-w-content grid-cols-1 items-center gap-12 px-4 pb-16 pt-32 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:pb-20">
      <div>
        <h1 className="font-display text-40 font-bold leading-[1.05] tracking-[-0.02em] sm:text-[56px]">
          Send me your Vouch.
        </h1>
        <p className="mt-6 max-w-xl text-16 text-muted sm:text-20">
          Your verified life of work, from school to every job, in one link. AI agents build it, check it and put it to
          work for you.
        </p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Link className={primaryLink} to="/u/tunde-ade">
            Build my Vouch
            <ArrowRight aria-hidden="true" size={20} strokeWidth={1.5} />
          </Link>
          <Link className={secondaryLink} to={`/employer/${employerJobId}`}>
            I'm hiring
          </Link>
        </div>
        <p className="mt-4 text-14 text-muted">No login. The demo opens a sample profile with fictional data.</p>
      </div>

      <div className="mx-auto w-full min-w-0 max-w-[440px] space-y-6">
        <HeroProfileCard />
        <HeroCardStack />
        <ul className="divide-y divide-border rounded-card border border-border bg-white shadow-subtle">
          {proofList.map((item) => (
            <li key={item.title} className="flex items-center justify-between gap-4 p-4">
              <div className="min-w-0">
                <p className="truncate text-14 font-medium">{item.title}</p>
                <p className="truncate text-12 text-muted">{item.detail}</p>
              </div>
              <StatusPill kind={item.kind} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
