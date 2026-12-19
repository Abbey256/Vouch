import { ArrowRight, Bot } from 'lucide-react'
import { Reveal, SectionHeading, StatusPill, Tag } from './LandingParts'
import type { TagKind } from './LandingParts'

interface AgentData {
  name: string
  tag: TagKind
  flow: string[]
  body: string
}

const agents: AgentData[] = [
  {
    name: 'Examiner',
    tag: 'live',
    flow: ['Generate a task', 'Question your own answer', 'Verdict'],
    body: 'Runs the skill lab. It works from a rubric written in advance and asks about your answer, not a generic quiz. If the AI service is offline, a fixed fallback keeps the demo running.',
  },
  {
    name: 'Claims agent',
    tag: 'roadmap',
    flow: ['Read your CV', 'List each claim'],
    body: 'Turns a CV into separate claims. Each one starts as Claimed.',
  },
  {
    name: 'Career agent',
    tag: 'roadmap',
    flow: ['Take your goal', 'Show the steps'],
    body: 'Maps a goal to steps and marks the skills you have already proven.',
  },
  {
    name: 'Apply agent',
    tag: 'roadmap',
    flow: ['Pick a job', 'Draft from verified items', 'You review and send'],
    body: 'Drafts an application using only verified items. You always review before it is sent.',
  },
]

export function LandingAgents() {
  return (
    <section className="bg-white px-4 py-16 sm:px-6 lg:py-20">
      <div className="mx-auto max-w-content">
        <SectionHeading
          eyebrow="How the AI agents work"
          title="AI suggests, evidence decides."
          intro="Low confidence goes to Needs review, never to a pass. Every card keeps the task, the answer, the explanations and the integrity log, so an employer can check it."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {agents.map((agent, index) => (
            <Reveal key={agent.name} delay={(index % 2) * 0.05}>
              <article className="flex h-full flex-col rounded-card border border-border bg-background p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-accent">
                      <Bot aria-hidden="true" size={20} strokeWidth={1.5} />
                    </span>
                    <h3 className="text-20 font-semibold tracking-[-0.02em]">{agent.name}</h3>
                  </div>
                  <Tag kind={agent.tag} />
                </div>
                <ol className="mt-4 flex flex-wrap items-center gap-2 text-12 font-medium">
                  {agent.flow.map((step, stepIndex) => (
                    <li key={step} className="inline-flex items-center gap-2">
                      <span className="rounded-pill border border-border bg-white px-2 py-1">{step}</span>
                      {stepIndex < agent.flow.length - 1 && (
                        <ArrowRight aria-hidden="true" className="text-muted" size={12} strokeWidth={1.5} />
                      )}
                    </li>
                  ))}
                </ol>
                <p className="mt-4 text-14 text-muted">{agent.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="mt-8 rounded-card border border-border bg-background p-6">
          <p className="text-14 font-medium">Every item on a Vouch shows one of three statuses, always honestly.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <StatusPill kind="verified" />
            <StatusPill kind="claimed" />
            <StatusPill kind="review" />
          </div>
          <p className="mt-4 text-14 text-muted">
            The browser can detect and flag tab switches, fullscreen exits, extended screens and paste attempts. It
            cannot detect mirrored screens or reliably spot a phone, so the real check is the AI questions about your
            own work.
          </p>
        </div>
      </div>
    </section>
  )
}
