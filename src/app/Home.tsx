import { motion, useInView, useReducedMotion } from 'framer-motion'
import {
  Briefcase,
  GraduationCap,
  HardHat,
  Laptop,
  Scissors,
  Store,
  User,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { LandingAgents } from '@/components/LandingAgents'
import { LandingEmployers } from '@/components/LandingEmployers'
import { LandingHero } from '@/components/LandingHero'
import { LandingHow } from '@/components/LandingHow'
import { LandingPeople } from '@/components/LandingPeople'
import { LandingProblem } from '@/components/LandingProblem'
import { LandingRoadmap } from '@/components/LandingRoadmap'
import { LandingCta, LandingTrust } from '@/components/LandingTrust'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteNav } from '@/components/SiteNav'
import { jobs } from '@/lib/seed'

const workIcons: Array<{
  Icon: LucideIcon
  left: string
  top: string
  size: number
  duration: number
}> = [
  { Icon: Scissors, left: '3%', top: '12%', size: 28, duration: 24 },
  { Icon: Laptop, left: '28%', top: '8%', size: 24, duration: 32 },
  { Icon: GraduationCap, left: '52%', top: '18%', size: 25, duration: 36 },
  { Icon: Wrench, left: '71%', top: '7%', size: 28, duration: 30 },
  { Icon: Briefcase, left: '94%', top: '28%', size: 26, duration: 40 },
  { Icon: User, left: '5%', top: '51%', size: 25, duration: 27 },
  { Icon: Store, left: '90%', top: '57%', size: 28, duration: 34 },
  { Icon: HardHat, left: '17%', top: '82%', size: 30, duration: 39 },
  { Icon: Scissors, left: '61%', top: '88%', size: 22, duration: 23 },
  { Icon: Laptop, left: '96%', top: '83%', size: 24, duration: 31 },
]

function HeroWorkIconBackdrop() {
  const backdropRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(backdropRef)
  const reduceMotion = useReducedMotion()
  const [isPageVisible, setIsPageVisible] = useState(true)

  useEffect(() => {
    const updateVisibility = () => setIsPageVisible(document.visibilityState === 'visible')

    updateVisibility()
    document.addEventListener('visibilitychange', updateVisibility)
    return () => document.removeEventListener('visibilitychange', updateVisibility)
  }, [])

  const shouldAnimate = reduceMotion === false && isInView && isPageVisible

  return (
    <div ref={backdropRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {workIcons.map(({ Icon, left, top, size, duration }, index) => (
        <motion.span
          key={`${left}-${top}`}
          initial={false}
          animate={shouldAnimate ? { x: [0, 8, -4, 0], y: [0, -6, 6, 0] } : { x: 0, y: 0 }}
          transition={
            shouldAnimate
              ? { duration, delay: index * 0.12, ease: 'easeInOut', repeat: Infinity, repeatType: 'reverse' }
              : { duration: 0 }
          }
          className="absolute text-muted"
          style={{ left, top, opacity: 0.07 }}
        >
          <Icon size={size} strokeWidth={1.5} />
        </motion.span>
      ))}
    </div>
  )
}

function PartnerTrustStrip() {
  return (
    <section aria-label="Built at" className="px-4 pb-8 sm:px-6">
      <div className="mx-auto flex max-w-content flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
        <span className="text-14 text-muted">Built at</span>
        <div className="flex items-center justify-center gap-6">
          <a
            aria-label="Kwara AI Summit website"
            className="group inline-flex items-center rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            href="https://www.kwara.ai"
            rel="noopener"
            target="_blank"
          >
            <img
              alt="Kwara AI Summit"
              className="h-8 w-auto max-w-[148px] object-contain opacity-60 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
              src="/partners/kwara-ai-summit-logo-gray.png"
            />
          </a>
          <a
            aria-label="Ilorin Innovation Hub website"
            className="group inline-flex items-center rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            href="https://iih.ng/"
            rel="noopener"
            target="_blank"
          >
            <img
              alt="Ilorin Innovation Hub"
              className="h-8 w-auto max-w-[148px] object-contain opacity-60 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
              src="/partners/iih-logo-gray.png"
            />
          </a>
        </div>
      </div>
    </section>
  )
}

// Landing page. Section order follows docs/LANDING_BRIEF.md.
export default function Home() {
  const employerJobId = jobs[0].id

  return (
    <div className="bg-background text-text">
      <SiteNav />
      <main>
        <div className="relative isolate overflow-hidden">
          <HeroWorkIconBackdrop />
          <div className="relative z-10">
            <LandingHero />
          </div>
        </div>
        <PartnerTrustStrip />
        <LandingProblem />
        <LandingHow />
        <LandingPeople />
        <LandingEmployers employerJobId={employerJobId} />
        <LandingAgents />
        <LandingRoadmap />
        <LandingTrust />
        <LandingCta />
      </main>
      <SiteFooter />
    </div>
  )
}
