import { ArrowRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SectionHeading } from './LandingParts'

const trustLines = [
  'Failed attempts are never public. Only passed cards appear in a wallet.',
  'You control who sees what, item by item.',
  'Sensitive items are shared with a one-time code.',
  'The demo uses sample data only. No real names, phone numbers or NIN.',
]

const primaryLink =
  'inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-pill bg-accent px-8 py-3 text-16 font-semibold text-white hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:w-auto'
const secondaryLink =
  'inline-flex min-h-12 w-full items-center justify-center rounded-pill border border-border bg-white px-8 py-3 text-16 font-semibold text-text hover:bg-accent-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:w-auto'

export function LandingTrust() {
  return (
    <section className="bg-white px-4 py-16 sm:px-6 lg:py-20">
      <div className="mx-auto max-w-content">
        <SectionHeading
          eyebrow="Trust and privacy"
          title="You decide who sees what."
          intro="The demo uses fictional sample data only. The plans below describe the production service."
        />
        <ul className="grid gap-6 sm:grid-cols-2">
          {trustLines.map((line) => (
            <li key={line} className="flex items-start gap-4 rounded-card border border-border bg-background p-4">
              <Check aria-hidden="true" className="mt-1 shrink-0 text-accent" size={16} strokeWidth={1.5} />
              <span className="text-14">{line}</span>
            </li>
          ))}
        </ul>
        <Link
          className="mt-6 inline-flex items-center gap-1 rounded-pill text-14 font-semibold text-accent hover:text-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          to="/privacy"
        >
          Read the privacy page
          <ArrowRight aria-hidden="true" size={16} strokeWidth={1.5} />
        </Link>
      </div>
    </section>
  )
}

export function LandingCta({ employerJobId }: { employerJobId: string }) {
  return (
    <section className="px-4 py-16 text-center sm:px-6 lg:py-20">
      <h2 className="font-display text-28 font-bold tracking-[-0.02em] sm:text-40">Start building your Vouch</h2>
      <p className="mx-auto mt-4 max-w-xl text-16 text-muted">See it work. No login. Sample data only.</p>
      <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <Link className={primaryLink} to="/start/person">
          Build my Vouch
          <ArrowRight aria-hidden="true" size={20} strokeWidth={1.5} />
        </Link>
        <Link className={secondaryLink} to={`/employer/${employerJobId}`}>
          I'm hiring
        </Link>
      </div>
    </section>
  )
}
