import { Building2, Compass, FileText, GraduationCap, Send, UserPlus } from 'lucide-react'
import { Reveal, SectionHeading, Tile } from './LandingParts'
import type { TileData } from './LandingParts'

// Tags are accurate to the demo: only "Apply with proof" works end to end today.
const peopleTiles: TileData[] = [
  {
    icon: UserPlus,
    title: 'Agent-built profile',
    body: 'An agent sets up your profile from what you tell it. In the demo you open a ready-made sample wallet; real sign-in comes later.',
    tag: 'simulated',
  },
  {
    icon: FileText,
    title: 'CV turned into proven claims',
    body: 'Paste a CV and an agent lists each claim. Every claim stays Claimed until you prove it.',
    tag: 'roadmap',
  },
  {
    icon: GraduationCap,
    title: 'School-to-PhD records',
    body: 'Certificates and degrees checked through official portals, so your education is Verified instead of Claimed.',
    tag: 'roadmap',
  },
  {
    icon: Building2,
    title: 'Employer-confirmed work history',
    body: 'Past employers confirm your role. A "Currently at" line makes overlapping jobs visible to everyone.',
    tag: 'roadmap',
  },
  {
    icon: Compass,
    title: 'Career path',
    body: 'Say "I want to be an AI engineer" and see the steps, with the skills you have already proven marked off.',
    tag: 'roadmap',
  },
  {
    icon: Send,
    title: 'Apply with proof',
    body: 'One tap sends your verified skills to an employer, with the evidence behind each one. An agent that drafts the application is on the roadmap.',
    tag: 'live',
  },
]

export function LandingPeople() {
  return (
    <section id="people" className="scroll-mt-24 bg-white px-4 py-16 sm:px-6 lg:py-20">
      <div className="mx-auto max-w-content">
        <SectionHeading
          eyebrow="For people"
          title="One record that follows you from school to every job."
          intro="Each tile says what it is and whether it works in the demo today, is simulated, or is on the roadmap."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {peopleTiles.map((tile, index) => (
            <Reveal key={tile.title} delay={(index % 3) * 0.05}>
              <Tile {...tile} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
