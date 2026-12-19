import { motion, useReducedMotion } from 'framer-motion'
import { Briefcase, Link2, ShieldCheck, UserPlus } from 'lucide-react'
import { SectionHeading } from './LandingParts'

const steps = [
  {
    icon: UserPlus,
    title: 'Build',
    body: 'An agent sets up your profile: who you are, where you studied, what you have done.',
  },
  {
    icon: ShieldCheck,
    title: 'Prove',
    body: 'Claims become Verified through the AI skill lab, records and employer confirmation.',
  },
  {
    icon: Link2,
    title: 'Share',
    body: '"Send me your Vouch." One link sits alongside your CV and shows the evidence behind it.',
  },
  {
    icon: Briefcase,
    title: 'Get hired',
    body: 'Jobs are matched to what you have proven, and an agent helps you apply.',
  },
]

export function LandingHow() {
  const reduceMotion = useReducedMotion()
  return (
    <section id="how" className="mx-auto max-w-content scroll-mt-24 px-4 py-16 sm:px-6 lg:py-20">
      <SectionHeading
        eyebrow="How Vouch works"
        title="Build, prove, share, get hired."
        intro="Four steps from a blank profile to an application that carries its own evidence."
      />
      <ol className="relative grid gap-6 lg:grid-cols-4">
        <motion.span
          aria-hidden="true"
          className="absolute left-5 top-5 hidden h-px w-[calc(100%-2.5rem)] origin-left bg-border lg:block"
          initial={reduceMotion ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
        {steps.map((step, index) => {
          const Icon = step.icon
          return (
            <motion.li
              key={step.title}
              className="relative"
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.2, delay: index * 0.12 }}
            >
              <span className="relative inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent text-white">
                <Icon aria-hidden="true" size={20} strokeWidth={1.5} />
              </span>
              <p className="mt-4 text-12 font-medium text-muted">Step {index + 1}</p>
              <h3 className="text-20 font-semibold tracking-[-0.02em]">{step.title}</h3>
              <p className="mt-2 text-14 text-muted">{step.body}</p>
            </motion.li>
          )
        })}
      </ol>
    </section>
  )
}
