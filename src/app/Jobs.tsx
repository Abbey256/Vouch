import { useEffect, useMemo, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Bot,
  Briefcase,
  Check,
  MapPin,
  ShieldCheck,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { VouchSpinner } from '@/components/VouchSpinner'
import {
  checkJobMatch,
  getApplications,
  getCurrentPersonProfile,
  getJobs,
  getSkillVerifications,
  saveApplication,
} from '@/lib/api'
import type { Application, Job, SkillVerification } from '@/lib/types'

interface JobMatchData {
  job: Job
  matchedCount: number
  totalRequired: number
  matchedSkills: string[]
  missingSkills: string[]
  canApply: boolean
}

type ApplicationMode = 'manual' | 'autopilot'

export default function Jobs() {
  const navigate = useNavigate()
  const [jobs, setJobs] = useState<Job[]>([])
  const [jobMatches, setJobMatches] = useState<Map<string, JobMatchData>>(
    new Map(),
  )
  const [verifiedItems, setVerifiedItems] = useState<SkillVerification[]>([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [applyingJobId, setApplyingJobId] = useState<string | null>(null)
  const [appliedJobs, setAppliedJobs] = useState<Set<string>>(new Set())
  const [previewJobId, setPreviewJobId] = useState<string | null>(null)
  const [applicationMode, setApplicationMode] =
    useState<ApplicationMode>('manual')
  const [applicationMessage, setApplicationMessage] = useState('')
  const [applicationError, setApplicationError] = useState('')
  const [isAutopilotRunning, setIsAutopilotRunning] = useState(false)
  const [autopilotLog, setAutopilotLog] = useState('')
  const currentProfile = getCurrentPersonProfile()

  useEffect(() => {
    let active = true
    const profile = currentProfile
    if (!profile) {
      setLoading(false)
      return
    }
    const profileId = profile.id

    async function loadJobsAndMatches() {
      setLoading(true)
      setLoadError('')
      try {
        const [jobsList, verifications] = await Promise.all([
          getJobs(),
          getSkillVerifications(profileId),
        ])
        const [matches, applicationLists] = await Promise.all([
          Promise.all(
            jobsList.map((job) => checkJobMatch(profileId, job.id)),
          ),
          Promise.all(jobsList.map((job) => getApplications(job.id))),
        ])
        if (!active) return

        const matchMap = new Map<string, JobMatchData>()
        matches.forEach((match) => {
          if (match) matchMap.set(match.job.id, match)
        })
        const applied = new Set(
          applicationLists
            .flat()
            .filter((application) => application.profile_id === profileId)
            .map((application) => application.job_id),
        )

        setJobs(jobsList)
        setJobMatches(matchMap)
        setVerifiedItems(
          verifications.filter((verification) => verification.status === 'VERIFIED'),
        )
        setAppliedJobs(applied)
      } catch (error) {
        console.error('Failed to load jobs:', error)
        if (active) {
          setLoadError(
            'Unable to load jobs or saved skill data. Reset the demo and try again.',
          )
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    void loadJobsAndMatches()
    return () => {
      active = false
    }
  }, [currentProfile?.id])

  const autoPilotJobs = useMemo(
    () =>
      jobs.filter(
        (job) =>
          (jobMatches.get(job.id)?.matchedCount ?? 0) > 0 &&
          !appliedJobs.has(job.id),
      ),
    [appliedJobs, jobMatches, jobs],
  )

  if (!currentProfile) {
    return <Navigate replace to="/start/person" />
  }
  const activeProfile = currentProfile

  async function sendApplication(job: Job) {
    setApplyingJobId(job.id)
    setApplicationError('')
    setApplicationMessage('')
    try {
      await saveApplication(job.id, activeProfile.id)
      setAppliedJobs((previous) => new Set(previous).add(job.id))
      setPreviewJobId(null)
      setApplicationMessage(
        `Application sent to ${job.company_name} with verified proof.`,
      )
    } catch (error) {
      console.error('Application failed:', error)
      setApplicationError(
        error instanceof Error
          ? error.message
          : 'Application could not be sent. Try again.',
      )
    } finally {
      setApplyingJobId(null)
    }
  }

  async function runAutopilot() {
    const targetJobs = autoPilotJobs.slice(0, 2)
    if (verifiedItems.length === 0 || targetJobs.length !== 2) return

    setIsAutopilotRunning(true)
    setApplicationError('')
    setAutopilotLog('')
    try {
      const applications: Application[] = await Promise.all(
        targetJobs.map((job) =>
          saveApplication(job.id, activeProfile.id),
        ),
      )
      setAppliedJobs((previous) => {
        const next = new Set(previous)
        applications.forEach((application) => next.add(application.job_id))
        return next
      })
      setAutopilotLog('Agent applied to 2 jobs, emailed you (simulated).')
    } catch (error) {
      console.error('Simulated auto-pilot could not apply:', error)
      setApplicationError(
        error instanceof Error
          ? error.message
          : 'Auto-pilot could not apply. Try again.',
      )
    } finally {
      setIsAutopilotRunning(false)
    }
  }

  function handleVerifySkill(skill: string) {
    navigate(`/verify?skill=${encodeURIComponent(skill)}`)
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-14 text-muted">Loading matching jobs…</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background text-text">
      <header className="border-b border-border bg-white">
        <div className="mx-auto flex max-w-content flex-wrap items-center justify-between gap-3 px-4 py-5 sm:px-6">
          <div>
            <h1 className="font-display text-28 font-semibold tracking-[-0.02em]">
              Jobs in Kwara
            </h1>
            <p className="mt-1 text-14 text-muted">
              Viewing as {activeProfile.full_name}
            </p>
          </div>
          <Link
            className="inline-flex min-h-11 items-center gap-2 rounded-pill border border-border bg-white px-4 text-14 font-medium text-text hover:bg-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            to={`/u/${activeProfile.slug}`}
          >
            View my Vouch
            <ArrowRight aria-hidden="true" size={16} strokeWidth={1.5} />
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-content px-4 py-6 sm:px-6 sm:py-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-16 font-semibold text-text">
              Match your verified skills
            </h2>
            <p className="mt-1 text-14 text-muted">
              See what already matches and what you can verify next.
            </p>
          </div>
          <div
            aria-label="Application mode"
            className="inline-flex rounded-pill border border-border bg-white p-1"
            role="group"
          >
            <button
              aria-pressed={applicationMode === 'manual'}
              className={`min-h-10 rounded-pill px-4 text-14 font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                applicationMode === 'manual'
                  ? 'bg-accent text-white'
                  : 'text-muted hover:bg-background'
              }`}
              onClick={() => {
                setApplicationMode('manual')
                setAutopilotLog('')
                setApplicationError('')
              }}
              type="button"
            >
              Manual
            </button>
            <button
              aria-pressed={applicationMode === 'autopilot'}
              className={`min-h-10 rounded-pill px-4 text-14 font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                applicationMode === 'autopilot'
                  ? 'bg-accent text-white'
                  : 'text-muted hover:bg-background'
              }`}
              onClick={() => {
                setApplicationMode('autopilot')
                setPreviewJobId(null)
                setApplicationError('')
              }}
              type="button"
            >
              Auto-pilot (simulated)
            </button>
          </div>
        </div>

        {loadError && (
          <p className="mb-5 text-14 text-flag" role="alert">
            {loadError}
          </p>
        )}
        {applicationError && (
          <p className="mb-5 text-14 text-flag" role="alert">
            {applicationError}
          </p>
        )}
        {applicationMessage && (
          <p className="mb-5 text-14 text-accent" role="status">
            {applicationMessage}
          </p>
        )}

        {applicationMode === 'autopilot' && (
          <section
            aria-labelledby="autopilot-heading"
            className="mb-6 rounded-card border border-border bg-white p-5 sm:p-6"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                  <Bot aria-hidden="true" size={19} strokeWidth={1.5} />
                </span>
                <div>
                  <h2
                    className="text-16 font-semibold text-text"
                    id="autopilot-heading"
                  >
                    Auto-pilot applies with verified proof
                  </h2>
                  <p className="mt-1 text-14 leading-6 text-muted">
                    Simulated in demo. It uses only verified skill cards and
                    applies to two jobs with a verified skill match.
                  </p>
                </div>
              </div>
              <Button
                className="min-h-11 shrink-0"
                disabled={
                  verifiedItems.length === 0 ||
                  autoPilotJobs.length < 2 ||
                  isAutopilotRunning
                }
                onClick={() => void runAutopilot()}
                type="button"
              >
                {isAutopilotRunning ? (
                  <>
                    <VouchSpinner size={18} />
                    Applying…
                  </>
                ) : (
                  'Run auto-pilot'
                )}
              </Button>
            </div>
            {verifiedItems.length === 0 ? (
              <p className="mt-4 text-14 text-muted">
                Verify a skill before using auto-pilot.
              </p>
            ) : autoPilotJobs.length < 2 ? (
              <p className="mt-4 text-14 text-muted">
                Two jobs with a verified skill match are needed.{' '}
                {autoPilotJobs.length} currently available.
              </p>
            ) : (
              <p className="mt-4 text-12 text-muted">
                {autoPilotJobs.length} jobs currently have at least one verified
                skill match.
              </p>
            )}
            {autopilotLog && (
              <p
                className="mt-4 rounded-button bg-accent-soft p-4 text-14 font-medium text-accent"
                role="status"
              >
                {autopilotLog}
              </p>
            )}
          </section>
        )}

        <div className="space-y-4">
          {jobs.map((job, index) => {
            const match = jobMatches.get(job.id)
            if (!match) return null

            const hasApplied = appliedJobs.has(job.id)
            const isApplying = applyingJobId === job.id
            const isPreviewOpen = previewJobId === job.id

            return (
              <motion.article
                key={job.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.18, delay: Math.min(index * 0.04, 0.12) }}
                className="rounded-card border border-border bg-white p-5 shadow-subtle sm:p-6"
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-button bg-background text-muted">
                    <Briefcase aria-hidden="true" size={21} strokeWidth={1.5} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h2 className="break-words font-display text-20 font-semibold tracking-[-0.02em]">
                          {job.title}
                        </h2>
                        <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-14 text-muted">
                          <span className="font-medium text-text">
                            {job.company_name}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin aria-hidden="true" size={14} strokeWidth={1.5} />
                            {job.location}
                          </span>
                        </p>
                      </div>
                      {job.source === 'web-simulated' && (
                        <Badge className="rounded-pill border-border bg-background px-3 py-1 text-12 font-medium text-muted">
                          Found on the web (simulated)
                        </Badge>
                      )}
                    </div>

                    <p className="mt-4 text-14 leading-6 text-muted">
                      {job.summary}
                    </p>

                    <div className="mt-5 border-t border-border pt-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-14 font-semibold text-text">
                          Skill match
                        </h3>
                        <Badge
                          className={`rounded-pill border px-3 py-1 text-12 font-medium ${
                            match.canApply
                              ? 'border-accent/20 bg-accent-soft text-accent'
                              : 'border-border bg-background text-muted'
                          }`}
                        >
                          {match.matchedCount} of {match.totalRequired} verified
                        </Badge>
                      </div>
                      <ul className="mt-3 space-y-2">
                        {match.matchedSkills.map((skill) => (
                          <li
                            className="flex items-center justify-between gap-3 rounded-button bg-accent-soft px-3 py-2.5"
                            key={skill}
                          >
                            <span className="text-14 font-medium text-text">
                              {skill}
                            </span>
                            <span className="inline-flex items-center gap-1.5 text-12 font-medium text-accent">
                              <Check aria-hidden="true" size={15} strokeWidth={2} />
                              Verified
                            </span>
                          </li>
                        ))}
                        {match.missingSkills.map((skill) => (
                          <li
                            className="flex flex-wrap items-center justify-between gap-3 rounded-button bg-background px-3 py-2.5"
                            key={skill}
                          >
                            <span className="text-14 font-medium text-text">
                              {skill}
                            </span>
                            <button
                              className="inline-flex min-h-9 items-center gap-1.5 rounded-pill px-3 text-12 font-semibold text-accent hover:bg-accent-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                              onClick={() => handleVerifySkill(skill)}
                              type="button"
                            >
                              Verify now
                              <ArrowRight
                                aria-hidden="true"
                                size={14}
                                strokeWidth={1.5}
                              />
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5">
                      {hasApplied ? (
                        <p className="inline-flex min-h-11 items-center gap-2 text-14 font-medium text-accent">
                          <Check aria-hidden="true" size={17} strokeWidth={2} />
                          Applied with verified proof
                        </p>
                      ) : applicationMode === 'manual' ? (
                        <Button
                          className="min-h-11"
                          onClick={() =>
                            setPreviewJobId(isPreviewOpen ? null : job.id)
                          }
                          type="button"
                          variant="default"
                        >
                          {isPreviewOpen
                            ? 'Close application preview'
                            : 'Apply with Vouch'}
                        </Button>
                      ) : (
                        <p className="inline-flex min-h-10 items-center gap-2 text-12 text-muted">
                          <ShieldCheck
                            aria-hidden="true"
                            size={15}
                            strokeWidth={1.5}
                          />
                          Available to simulated auto-pilot when matched
                        </p>
                      )}
                    </div>

                    {isPreviewOpen && applicationMode === 'manual' && (
                      <ApplicationPreview
                        applying={isApplying}
                        job={job}
                        onSend={() => void sendApplication(job)}
                        verifiedItems={verifiedItems}
                      />
                    )}
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </main>
    </div>
  )
}

function ApplicationPreview({
  applying,
  job,
  onSend,
  verifiedItems,
}: {
  applying: boolean
  job: Job
  onSend: () => void
  verifiedItems: SkillVerification[]
}) {
  return (
    <section
      aria-label={`Application preview for ${job.title}`}
      className="mt-5 rounded-button border border-border bg-background p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-16 font-semibold text-text">Application preview</h3>
        <span className="text-12 text-muted">Only verified items included</span>
      </div>
      <p className="mt-2 text-14 leading-6 text-muted">
        Applying to {job.title} at {job.company_name} as your Vouch profile.
      </p>

      {verifiedItems.length > 0 ? (
        <ul className="mt-4 space-y-3">
          {verifiedItems.map((item) => (
            <li
              className="rounded-button border border-border bg-white p-4"
              key={item.id}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-14 font-semibold text-text">
                  {item.skill_name}
                </span>
                <span className="inline-flex items-center gap-1.5 text-12 font-medium text-accent">
                  <Check aria-hidden="true" size={14} strokeWidth={2} />
                  Verified · {item.score}%
                </span>
              </div>
              <p className="mt-1 text-12 text-muted">{item.lab_prompt}</p>
              <p className="mt-2 break-words text-14 leading-6 text-text">
                {item.user_submission}
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 rounded-button bg-white p-4 text-14 leading-6 text-muted">
          No verified skill cards yet. Complete a lab before sending an
          application with proof.
        </p>
      )}

      <Button
        className="mt-4 min-h-11"
        disabled={verifiedItems.length === 0 || applying}
        onClick={onSend}
        type="button"
      >
        {applying ? (
          <>
            <VouchSpinner size={18} />
            Sending…
          </>
        ) : (
          'Send application'
        )}
      </Button>
    </section>
  )
}
