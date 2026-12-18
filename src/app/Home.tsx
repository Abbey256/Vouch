import { motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'

const skillCards = [
  {
    skill: 'JavaScript Bug Fix',
    score: '92',
    color: 'bg-skill-ink',
    x: -8,
    y: 0,
    rotate: -5,
  },
  {
    skill: 'Business Ops / Excel',
    score: '88',
    color: 'bg-skill-ocean',
    x: 0,
    y: 38,
    rotate: 0,
  },
  {
    skill: 'Excel',
    score: '96',
    color: 'bg-skill-green',
    x: 8,
    y: 76,
    rotate: 5,
  },
]

export default function Home() {
  return (
    <div className="bg-background text-text">
      <style>{`
        .home-glass-nav {
          background: #FFFFFF;
        }

        @supports ((-webkit-backdrop-filter: blur(20px)) or (backdrop-filter: blur(20px))) {
          .home-glass-nav {
            background: rgba(255, 255, 255, 0.65);
            -webkit-backdrop-filter: blur(20px) saturate(180%);
            backdrop-filter: blur(20px) saturate(180%);
          }
        }
      `}</style>
      <header className="absolute inset-x-0 top-0 z-30 px-4 pt-4">
        <nav
          aria-label="Main navigation"
          className="home-glass-nav mx-auto flex max-w-content items-center justify-between rounded-pill border border-white/50 px-3 py-2 shadow-subtle"
        >
          <Link
            aria-label="Vouch home"
            className="inline-flex items-center gap-2 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            to="/"
          >
            <img
              alt=""
              className="h-7 w-7 object-contain"
              height="28"
              src="/vouch-mark.png"
              width="28"
            />
            <span className="text-16 font-semibold">Vouch</span>
          </Link>
          <Link
            className="inline-flex min-h-11 items-center rounded-pill border border-border bg-white px-4 py-2 text-14 font-semibold text-text hover:bg-accent-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            to="/u/tunde-ade"
          >
            Try the demo
          </Link>
        </nav>
      </header>

      <main>
        {/* Section 1: Hero */}
        <section className="flex min-h-screen items-center justify-center px-4 pb-16 pt-32 text-center sm:px-6">
          <div className="mx-auto flex max-w-5xl flex-col items-center">
            <h1 className="text-[56px] font-semibold leading-[1.05] tracking-[-0.03em] sm:text-[96px]">
              Get hired on proof.
            </h1>
            <p className="mt-2 text-[56px] font-semibold leading-[1.05] tracking-[-0.03em] text-muted sm:text-[96px]">
              Not CVs.
            </p>
          </div>
        </section>

        {/* Section 2: Wallet Stack + Tunde Story */}
        <section
          aria-label="A candidate's proof story"
          className="mx-auto grid max-w-content items-center gap-16 px-4 py-24 sm:px-6 lg:grid-cols-2 lg:gap-24 lg:py-32"
        >
          <div
            aria-label="Three sample Verified Skill Cards"
            className="relative mx-auto h-[320px] w-full max-w-[320px] [perspective:1200px] sm:max-w-[440px]"
          >
            {skillCards.map((card, index) => (
              <motion.article
                key={`${card.skill}-${card.score}`}
                initial={{ opacity: 0, x: 0, y: 24, rotate: 0, rotateX: 0 }}
                animate={{
                  opacity: 1,
                  x: card.x,
                  y: card.y,
                  rotate: card.rotate,
                  rotateX: 4,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 300,
                  damping: 30,
                  delay: index * 0.08,
                }}
                className={`absolute inset-x-0 top-0 mx-auto h-[232px] overflow-hidden rounded-skill border border-white/10 p-5 text-white shadow-card ${card.color}`}
                style={{ zIndex: index + 1, transformStyle: 'preserve-3d' }}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-8 -top-10 h-32 w-32 rounded-full bg-white/10 blur-2xl"
                />
                <div className="relative flex items-start justify-between gap-3">
                  <h2 className="max-w-[65%] text-20 font-semibold leading-tight">
                    {card.skill}
                  </h2>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-pill border border-white/25 bg-white/10 px-2.5 py-1 text-12 font-medium">
                    <Check aria-hidden="true" size={14} strokeWidth={1.5} />
                    Verified
                  </span>
                </div>
                <div className="relative mt-5">
                  <p className="text-12 text-white/75">Skill score</p>
                  <p className="text-40 font-semibold leading-none">
                    {card.score}
                  </p>
                </div>
                <div className="relative mt-5 flex items-end justify-between gap-3">
                  <div className="space-y-1 text-12 text-white/80">
                    <p>Verified 18 Dec 2026</p>
                    <p>0 tab exits · single screen · 2/2 answers</p>
                  </div>
                  <span className="text-12 font-semibold tracking-[0.12em] text-white/75">
                    VOUCH
                  </span>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="mx-auto w-full max-w-lg space-y-8 text-center lg:text-left">
            <p className="text-40 font-medium leading-tight tracking-[-0.02em] sm:text-[56px]">
              Tunde, Ilorin. 40 applications, 0 replies.
            </p>
            <p className="text-40 font-medium leading-tight tracking-[-0.02em] sm:text-[56px]">
              He verifies Excel in 6 minutes.
            </p>
            <p className="text-40 font-medium leading-tight tracking-[-0.02em] sm:text-[56px]">
              Three employers see his proof that week.
            </p>
          </div>
        </section>

        {/* Section 3: 64% Statistic */}
        <section
          aria-label="The employment challenge"
          className="bg-white px-4 py-24 text-center sm:px-6 lg:py-32"
        >
          <p className="text-[96px] font-semibold leading-none tracking-[-0.03em] text-accent">
            64%
          </p>
          <p className="mt-6 text-20 text-text">
            of Nigerian graduates are unemployed
          </p>
          <p className="mt-4 text-14 text-muted">
            Source: Jobberman &amp; Mastercard Foundation, Dec 2026.
          </p>
        </section>

        {/* Section 4: Final CTA */}
        <section className="px-4 py-24 text-center sm:px-6 lg:py-32">
          <h2 className="text-40 font-semibold tracking-[-0.02em] sm:text-[56px]">
            See it work. No login.
          </h2>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-pill bg-accent px-8 py-3 text-16 font-semibold text-white hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:w-auto"
              to="/u/tunde-ade"
            >
              I'm looking for work
              <ArrowRight aria-hidden="true" size={20} strokeWidth={1.5} />
            </Link>
            <Link
              className="inline-flex min-h-12 w-full items-center justify-center rounded-pill border border-border bg-white px-8 py-3 text-16 font-semibold text-text hover:bg-accent-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:w-auto"
              to="/employer/1"
            >
              I'm hiring
            </Link>
          </div>
        </section>
      </main>
    </div>
  )
}
