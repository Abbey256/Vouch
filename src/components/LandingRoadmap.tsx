import { motion, useReducedMotion } from 'framer-motion'
import { SectionHeading, Tag } from './LandingParts'
import type { TagKind } from './LandingParts'

interface RoadmapItem {
  when: string
  tag: TagKind | null
  body: string
}

const roadmap: RoadmapItem[] = [
  {
    when: 'Goal',
    tag: null,
    body: 'Make "send me your CV and your Vouch" the normal ask across Nigeria, then Africa.',
  },
  {
    when: 'Now: hackathon MVP',
    tag: 'live',
    body: 'Wallet, AI skill lab, skill gap, apply with proof and an employer shortlist, all on sample data.',
  },
  {
    when: 'Q1 2027',
    tag: 'roadmap',
    body: 'Real Google and Apple sign-in, Supabase auth, and a pilot with Kwara SMEs and Ilorin Innovation Hub trainees.',
  },
  {
    when: 'Q2 2027',
    tag: 'roadmap',
    body: 'NIN verification through a licensed provider, certificate checks through official portals, and CAC company checks.',
  },
  {
    when: 'Later',
    tag: 'roadmap',
    body: 'An employer-confirmed work history network, Vouch Junior (under 18, with parental consent) and an API for job platforms.',
  },
]

export function LandingRoadmap() {
  const reduceMotion = useReducedMotion()
  return (
    <section id="roadmap" className="mx-auto max-w-content scroll-mt-24 px-4 py-16 sm:px-6 lg:py-20">
      <SectionHeading
        eyebrow="Vision and roadmap"
        title="Where Vouch is going."
        intro="What works today is marked Live in demo. Everything dated is a plan, not a promise."
      />
      <ol className="relative max-w-2xl">
        <motion.span
          aria-hidden="true"
          className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-border"
          initial={reduceMotion ? false : { scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
        {roadmap.map((item, index) => (
          <motion.li
            key={item.when}
            className="relative pb-8 pl-8 last:pb-0"
            initial={reduceMotion ? false : { opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.2, delay: index * 0.05 }}
          >
            <span
              aria-hidden="true"
              className={`absolute left-0 top-1 h-4 w-4 rounded-full border-2 ${
                item.tag === 'live' ? 'border-accent bg-accent' : 'border-border bg-white'
              }`}
            />
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-16 font-semibold">{item.when}</h3>
              {item.tag && <Tag kind={item.tag} />}
            </div>
            <p className="mt-2 text-14 text-muted">{item.body}</p>
          </motion.li>
        ))}
      </ol>
    </section>
  )
}
