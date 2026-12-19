import { ArrowRight, Briefcase, Search, ShieldCheck, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ShortlistBars } from './LandingCharts'
import { Reveal, SectionHeading, Tile } from './LandingParts'
import type { TileData } from './LandingParts'

const employerTiles: TileData[] = [
  {
    icon: ShieldCheck,
    title: 'Verified company badge',
    body: 'Candidates see that the employer is a registered business before they share anything.',
    tag: 'roadmap',
  },
  {
    icon: Briefcase,
    title: 'Post a job',
    body: 'List the verified skills a role needs. Applicants who already hold them rise to the top.',
    tag: 'roadmap',
  },
  {
    icon: Search,
    title: 'Search verified people only',
    body: 'Filter by proven skills, so a polished CV is not the only signal.',
    tag: 'roadmap',
  },
  {
    icon: Users,
    title: 'Team record you can trust',
    body: 'Keep a record of who works with you and confirm their roles, so your team history is checked too.',
    tag: 'roadmap',
  },
]

// Sample shortlist for a role that needs two verifiable skills.
const shortlistRows = [
  { name: 'Amina Bello', count: 2, total: 2 },
  { name: 'Chidi Okafor', count: 1, total: 2 },
  { name: 'Tunde Ade', count: 1, total: 2 },
]

export function LandingEmployers({ employerJobId }: { employerJobId: string }) {
  return (
    <section id="employers" className="mx-auto max-w-content scroll-mt-24 px-4 py-16 sm:px-6 lg:py-20">
      <SectionHeading
        eyebrow="For employers"
        title="From a barber in Ilorin to a startup in Lagos."
        intro="Read the CV, then check the proof behind it. Ask for three trusted candidates instead of sifting through 300."
      />
      <div className="grid items-start gap-6 lg:grid-cols-5">
        <div className="grid gap-6 sm:grid-cols-2 lg:col-span-3">
          {employerTiles.map((tile, index) => (
            <Reveal key={tile.title} delay={(index % 2) * 0.05}>
              <Tile {...tile} />
            </Reveal>
          ))}
        </div>
        <Reveal className="lg:col-span-2">
          <article className="rounded-card border border-border bg-white p-6 shadow-subtle">
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-20 font-semibold tracking-[-0.02em]">Ranked shortlist</h3>
              <span className="inline-flex shrink-0 items-center rounded-pill border border-border bg-background px-2 py-1 text-12 font-medium text-muted">
                Sample data
              </span>
            </div>
            <p className="mt-2 text-14 text-muted">
              Applicants ranked by how many required skills they have verified, for a role that needs two skills.
            </p>
            <div className="mt-6">
              <ShortlistBars rows={shortlistRows} />
            </div>
            <Link
              className="mt-6 inline-flex items-center gap-1 rounded-pill text-14 font-semibold text-accent hover:text-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              to={`/employer/${employerJobId}`}
            >
              Open the employer view
              <ArrowRight aria-hidden="true" size={16} strokeWidth={1.5} />
            </Link>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
