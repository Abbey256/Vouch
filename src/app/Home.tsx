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

// Landing page. Section order follows docs/LANDING_BRIEF.md.
export default function Home() {
  const employerJobId = jobs[0].id

  return (
    <div className="bg-background text-text">
      <SiteNav />
      <main>
        <LandingHero employerJobId={employerJobId} />
        <LandingProblem />
        <LandingHow />
        <LandingPeople />
        <LandingEmployers employerJobId={employerJobId} />
        <LandingAgents />
        <LandingRoadmap />
        <LandingTrust />
        <LandingCta employerJobId={employerJobId} />
      </main>
      <SiteFooter />
    </div>
  )
}
