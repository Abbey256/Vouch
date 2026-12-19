import { ArrowRight, BriefcaseBusiness, UserRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import { OnboardingShell } from './OnboardingShell'

const roleCards = [
  {
    title: 'Build my Vouch',
    description: 'Bring your skills and experience together in one profile.',
    to: '/start/person',
    icon: UserRound,
  },
  {
    title: "I'm hiring",
    description: 'Find people with verified skills for your business.',
    to: '/employer/start',
    icon: BriefcaseBusiness,
  },
]

export default function Start() {
  return (
    <OnboardingShell>
      <section aria-labelledby="start-heading" className="pt-8 sm:pt-12">
        <p className="text-12 font-semibold uppercase tracking-[0.12em] text-accent">
          Welcome to Vouch
        </p>
        <h1
          className="mt-3 font-display text-40 font-semibold leading-tight tracking-[-0.03em] sm:text-[48px]"
          id="start-heading"
        >
          What brings you here?
        </h1>
        <p className="mt-3 max-w-lg text-16 leading-7 text-muted">
          Choose how you want to get started. This demo uses sample details.
        </p>

        <div className="mt-8 grid gap-4">
          {roleCards.map(({ title, description, to, icon: Icon }) => (
            <Link
              key={to}
              className="group flex min-h-36 items-center gap-5 rounded-card border border-border bg-white p-5 shadow-subtle transition-colors hover:border-accent/40 hover:bg-accent-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:p-6"
              to={to}
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                <Icon aria-hidden="true" size={26} strokeWidth={1.5} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-20 font-semibold tracking-[-0.02em]">
                  {title}
                </span>
                <span className="mt-1 block text-14 leading-6 text-muted">
                  {description}
                </span>
              </span>
              <ArrowRight
                aria-hidden="true"
                className="shrink-0 text-accent transition-transform group-hover:translate-x-1"
                size={20}
                strokeWidth={1.5}
              />
            </Link>
          ))}
        </div>
      </section>
    </OnboardingShell>
  )
}
