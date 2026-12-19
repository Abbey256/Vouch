import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Check,
  MapPin,
  UserRound,
  X,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { WalletEvidenceItem } from '@/components/WalletEvidenceItem'
import {
  getEmployerCandidates,
  getJobById,
} from '@/lib/api'
import { createShareableWalletItems } from '@/lib/share'
import { readOnboardingData } from '@/lib/onboarding'
import type {
  EmployerCandidateSnapshot,
  Job,
  ShareableWalletItem,
  SkillVerification,
} from '@/lib/types'

type EmployerAction = 'invite' | 'hire'

interface RankedCandidate extends EmployerCandidateSnapshot {
  matchedSkills: string[]
  matchPercentage: number
  integrityIssueCount: number
  integritySummary: string
}

export default function Employer() {
  const { jobId } = useParams<{ jobId: string }>()
  const [job, setJob] = useState<Job | null>(null)
  const [candidateData, setCandidateData] = useState<
    EmployerCandidateSnapshot[]
  >([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [selectedCandidateId, setSelectedCandidateId] = useState<string | null>(
    null,
  )
  const [pendingAction, setPendingAction] = useState<EmployerAction | null>(null)
  const [actionMessage, setActionMessage] = useState('')
  const onboardingData = readOnboardingData()

  useEffect(() => {
    let active = true

    async function loadEmployerView() {
      if (!jobId) {
        setLoading(false)
        return
      }

      setLoading(true)
      setLoadError('')
      try {
        const [jobData, candidateSnapshots] = await Promise.all([
          getJobById(jobId),
          getEmployerCandidates(jobId),
        ])
        if (!active) return

        setJob(jobData)
        setCandidateData(candidateSnapshots)
      } catch (error) {
        console.error('Failed to load employer candidates:', error)
        if (active) {
          setLoadError(
            'Candidate data could not be loaded. Return to employer setup and try again.',
          )
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    void loadEmployerView()
    return () => {
      active = false
    }
  }, [jobId])

  const candidates = useMemo(() => {
    if (!job) return []

    return candidateData
      .map(candidate => rankCandidate(candidate, job))
      .filter((candidate): candidate is RankedCandidate => candidate !== null)
      .sort(
        (a, b) =>
          b.matchPercentage - a.matchPercentage ||
          a.integrityIssueCount - b.integrityIssueCount ||
          a.profile.full_name.localeCompare(b.profile.full_name),
      )
  }, [candidateData, job])

  const selectedCandidate = candidates.find(
    candidate => candidate.profile.id === selectedCandidateId,
  )

  function openCandidate(candidateId: string) {
    if (candidateId === selectedCandidateId) {
      setSelectedCandidateId(null)
    } else {
      setSelectedCandidateId(candidateId)
    }
    setPendingAction(null)
    setActionMessage('')
  }

  function askForAction(action: EmployerAction) {
    setPendingAction(action)
    setActionMessage('')
  }

  function confirmAction() {
    if (!selectedCandidate || !pendingAction) return

    setActionMessage(
      pendingAction === 'invite'
        ? `Interview invite marked for ${selectedCandidate.profile.full_name} (simulated).`
        : `Hire marked for ${selectedCandidate.profile.full_name} (simulated).`,
    )
    setPendingAction(null)
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-14 text-muted">Loading verified candidates…</p>
      </div>
    )
  }

  if (loadError) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4">
        <div className="max-w-md text-center">
          <p className="text-14 leading-6 text-flag" role="alert">
            {loadError}
          </p>
          <Link
            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-pill border border-border bg-white px-5 text-14 font-medium text-text hover:bg-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            to="/employer/start"
          >
            <ArrowLeft aria-hidden="true" size={16} strokeWidth={1.5} />
            Employer setup
          </Link>
        </div>
      </div>
    )
  }

  if (!job) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4">
        <div className="max-w-md text-center">
          <h1 className="font-display text-28 font-semibold tracking-[-0.02em] text-text">
            Job not found
          </h1>
          <p className="mt-2 text-14 leading-6 text-muted">
            This sample job is unavailable. Choose a job from employer setup.
          </p>
          <Link
            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-pill bg-accent px-5 text-14 font-semibold text-white hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            to="/employer/start"
          >
            Employer setup
            <ArrowRight aria-hidden="true" size={16} strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    )
  }

  const employerName =
    onboardingData?.role === 'employer'
      ? onboardingData.companyName
      : job.company_name

  return (
    <div className="min-h-screen bg-background text-text">
      <header className="border-b border-border bg-white">
        <div className="mx-auto max-w-content px-4 py-5 sm:px-6 sm:py-7">
          <nav
            aria-label="Employer navigation"
            className="mb-6 flex flex-wrap items-center justify-between gap-3"
          >
            <Link
              aria-label="Vouch home"
              className="inline-flex items-center gap-2 rounded-pill focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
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
              className="inline-flex min-h-11 items-center rounded-pill border border-border bg-white px-4 text-14 font-medium text-text hover:bg-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              to="/employer/start"
            >
              Change job
            </Link>
          </nav>

          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-button bg-background text-muted">
              <Briefcase aria-hidden="true" size={22} strokeWidth={1.5} />
            </span>
            <div className="min-w-0 flex-1">
              <h1 className="break-words font-display text-28 font-semibold leading-tight tracking-[-0.02em]">
                {job.title}
              </h1>
              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2 text-14 text-muted">
                <span className="break-words font-medium text-text">
                  {employerName}
                </span>
                {onboardingData?.role === 'employer' && (
                  <Badge className="rounded-pill border border-accent/20 bg-accent-soft px-3 py-1 text-12 font-medium text-accent">
                    Verified company (simulated)
                  </Badge>
                )}
                <span className="inline-flex items-center gap-1">
                  <MapPin aria-hidden="true" size={15} strokeWidth={1.5} />
                  {job.location}
                </span>
              </div>
            </div>
          </div>

          <p className="mt-5 max-w-3xl text-14 leading-6 text-muted">
            {job.summary}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="mr-1 text-14 font-medium text-text">
              Required verified skills
            </span>
            {job.required_skills_json.map(skill => (
              <Badge
                className="rounded-pill border-border bg-background px-3 py-1 text-12 font-medium text-text"
                key={skill}
              >
                {skill}
              </Badge>
            ))}
          </div>
          <p className="mt-4 text-12 text-muted">Sample data · Simulated in demo</p>
        </div>
      </header>

      <main className="mx-auto max-w-content px-4 py-6 sm:px-6 sm:py-8">
        <section aria-labelledby="candidate-heading">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2
              className="font-display text-20 font-semibold tracking-[-0.02em]"
              id="candidate-heading"
            >
              {candidates.length} verified{' '}
              {candidates.length === 1 ? 'candidate' : 'candidates'}
            </h2>
            <p className="text-12 text-muted">
              Ranked by match, then integrity summary
            </p>
          </div>
          <p className="mt-2 text-14 leading-6 text-muted">
            Only people with at least one verified skill are shown. Claimed
            experience stays labelled as claimed.
          </p>

          {candidates.length > 0 ? (
            <div className="mt-5 space-y-3">
              {candidates.map((candidate, index) => {
                const isOpen =
                  candidate.profile.id === selectedCandidateId

                return (
                  <motion.article
                    animate={{ opacity: 1 }}
                    initial={{ opacity: 0 }}
                    key={candidate.profile.id}
                    transition={{
                      duration: 0.18,
                      delay: Math.min(index * 0.025, 0.15),
                    }}
                    className="rounded-card border border-border bg-white p-4 shadow-subtle sm:p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex min-w-0 items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent-soft text-14 font-semibold text-accent"
                        >
                          {candidate.profile.avatar_initials}
                        </span>
                        <div className="min-w-0">
                          <h3 className="break-words text-16 font-semibold text-text">
                            {candidate.profile.full_name}
                          </h3>
                          <p className="mt-1 break-words text-14 leading-5 text-muted">
                            {candidate.profile.headline}
                          </p>
                          <p className="mt-1 inline-flex items-center gap-1 text-12 text-muted">
                            <MapPin aria-hidden="true" size={14} strokeWidth={1.5} />
                            {candidate.profile.location}
                          </p>
                        </div>
                      </div>
                      <div className="flex shrink-0 flex-wrap items-center gap-2">
                        <Badge className="rounded-pill border border-accent/20 bg-accent-soft px-3 py-1 text-12 font-semibold text-accent">
                          {candidate.matchPercentage}% match
                        </Badge>
                        {candidate.application && (
                          <Badge className="rounded-pill border-border bg-background px-3 py-1 text-12 font-medium text-muted">
                            Applied with proof
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {job.required_skills_json.map(skill => {
                        const matched = candidate.matchedSkills.includes(skill)
                        return (
                          <span
                            className={`inline-flex min-h-8 items-center gap-1.5 rounded-pill px-3 text-12 font-medium ${
                              matched
                                ? 'bg-accent-soft text-accent'
                                : 'bg-background text-muted'
                            }`}
                            key={skill}
                          >
                            {matched && (
                              <Check
                                aria-hidden="true"
                                size={14}
                                strokeWidth={2}
                              />
                            )}
                            {skill} · {matched ? 'Verified' : 'Not verified'}
                          </span>
                        )
                      })}
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3">
                      <p
                        className={`text-12 ${
                          candidate.integrityIssueCount > 0
                            ? 'text-warning'
                            : 'text-muted'
                        }`}
                      >
                        {candidate.integritySummary}
                      </p>
                      <Button
                        aria-expanded={isOpen}
                        aria-controls={`candidate-vouch-${candidate.profile.slug}`}
                        className="min-h-10"
                        onClick={() => openCandidate(candidate.profile.id)}
                        type="button"
                        variant="secondary"
                      >
                        {isOpen ? 'Close Vouch' : 'View Vouch'}
                      </Button>
                    </div>

                    {isOpen && selectedCandidate && (
                      <CandidateVouch
                        actionMessage={actionMessage}
                        candidate={selectedCandidate}
                        onAskForAction={askForAction}
                        onCancelAction={() => setPendingAction(null)}
                        onClose={() => openCandidate(candidate.profile.id)}
                        onConfirmAction={confirmAction}
                        pendingAction={pendingAction}
                      />
                    )}
                  </motion.article>
                )
              })}
            </div>
          ) : (
            <div className="mt-5 rounded-card border border-border bg-white p-6 text-center">
              <UserRound
                aria-hidden="true"
                className="mx-auto text-muted"
                size={36}
                strokeWidth={1.5}
              />
              <h3 className="mt-3 text-16 font-semibold text-text">
                No verified candidates yet
              </h3>
              <p className="mx-auto mt-2 max-w-lg text-14 leading-6 text-muted">
                The demo only shows people who have at least one verified skill.
                Try a sample job with a supported skill.
              </p>
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

function rankCandidate(
  candidate: EmployerCandidateSnapshot,
  job: Job,
): RankedCandidate | null {
  const visibleVerifications = candidate.verifications.filter(
    verification =>
      verification.status === 'VERIFIED' ||
      verification.status === 'NEEDS_REVIEW',
  )
  const verifiedSkills = visibleVerifications.filter(
    verification => verification.status === 'VERIFIED',
  )
  if (verifiedSkills.length === 0) return null

  const verifiedSkillNames = new Set(
    verifiedSkills.map(verification => verification.skill_name),
  )
  const matchedSkills = job.required_skills_json.filter(skill =>
    verifiedSkillNames.has(skill),
  )
  const integrityIssueCount = visibleVerifications.reduce(
    (total, verification) => total + countIntegritySignals(verification),
    0,
  )
  const integritySummary =
    integrityIssueCount === 0
      ? `No integrity flags across ${visibleVerifications.length} ${
          visibleVerifications.length === 1 ? 'card' : 'cards'
        }`
      : `${integrityIssueCount} integrity ${
          integrityIssueCount === 1 ? 'flag' : 'flags'
        } across ${visibleVerifications.length} ${
          visibleVerifications.length === 1 ? 'card' : 'cards'
        }`

  return {
    ...candidate,
    verifications: visibleVerifications,
    matchedSkills,
    matchPercentage: job.required_skills_json.length
      ? Math.round((matchedSkills.length / job.required_skills_json.length) * 100)
      : 0,
    integrityIssueCount,
    integritySummary,
  }
}

function countIntegritySignals(verification: SkillVerification): number {
  const telemetry = verification.telemetry_json
  return (
    telemetry.tabExits +
    telemetry.blurs +
    telemetry.fullscreenExits +
    telemetry.pasteAttempts +
    (telemetry.extendedScreen ? 1 : 0) +
    (telemetry.faceIssues ?? 0) +
    (telemetry.phoneHits ?? 0)
  )
}

function CandidateVouch({
  actionMessage,
  candidate,
  onAskForAction,
  onCancelAction,
  onClose,
  onConfirmAction,
  pendingAction,
}: {
  actionMessage: string
  candidate: RankedCandidate
  onAskForAction: (action: EmployerAction) => void
  onCancelAction: () => void
  onClose: () => void
  onConfirmAction: () => void
  pendingAction: EmployerAction | null
}) {
  const items = useMemo(
    () =>
      createShareableWalletItems(
        [],
        candidate.verifications,
        candidate.walletItems,
      ),
    [candidate.verifications, candidate.walletItems],
  )
  const verifiedCount = items.filter(item => item.status === 'VERIFIED').length
  const claimedCount = items.filter(item => item.status === 'CLAIMED').length

  return (
    <section
      aria-label={`Read-only Vouch for ${candidate.profile.full_name}`}
      className="mt-5 rounded-button border border-border bg-background p-4 sm:p-5"
      id={`candidate-vouch-${candidate.profile.slug}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="text-16 font-semibold text-text">
            {candidate.profile.full_name}&apos;s Vouch
          </h4>
          <p className="mt-1 text-12 text-muted">Read-only view · Sample data</p>
        </div>
        <button
          aria-label="Close candidate Vouch"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-muted hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          onClick={onClose}
          type="button"
        >
          <X aria-hidden="true" size={18} strokeWidth={1.5} />
        </button>
      </div>

      <div className="mt-4 rounded-[22px] bg-[#0B1117] p-5 text-white">
        <div className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent text-14 font-semibold"
          >
            {candidate.profile.avatar_initials}
          </span>
          <div className="min-w-0">
            <p className="break-words text-20 font-semibold tracking-[-0.02em]">
              {candidate.profile.full_name}
            </p>
            <p className="mt-1 break-words text-14 leading-5 text-white/75">
              {candidate.profile.headline}
            </p>
            <p className="mt-2 inline-flex items-center gap-1 text-12 text-white/75">
              <MapPin aria-hidden="true" size={14} strokeWidth={1.5} />
              {candidate.profile.location}
            </p>
          </div>
        </div>
        <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-white/15 pt-4">
          <div>
            <dt className="text-12 text-white/65">Verified items</dt>
            <dd className="mt-1 text-20 font-semibold">{verifiedCount}</dd>
          </div>
          <div>
            <dt className="text-12 text-white/65">Claimed items</dt>
            <dd className="mt-1 text-20 font-semibold">{claimedCount}</dd>
          </div>
        </dl>
      </div>

      <div className="mt-5">
        <h5 className="text-14 font-semibold text-text">Shared proof</h5>
        {items.length > 0 ? (
          <div className="mt-3 space-y-3">
            {items.map((item: ShareableWalletItem) => (
              <WalletEvidenceItem item={item} key={item.id} />
            ))}
          </div>
        ) : (
          <p className="mt-3 rounded-button border border-border bg-white p-4 text-14 leading-6 text-muted">
            No proof items are available for this candidate.
          </p>
        )}
      </div>

      <div className="mt-5 border-t border-border pt-4">
        <p className="text-12 text-muted">
          Invite and hire actions are simulated in this demo. No email is sent
          and no employment record is changed.
        </p>
        {pendingAction ? (
          <div
            aria-label="Confirm simulated hiring action"
            className="mt-4 rounded-button border border-border bg-white p-4"
            role="group"
          >
            <p className="text-14 font-medium text-text">
              {pendingAction === 'invite'
                ? `Confirm simulated interview invite for ${candidate.profile.full_name}?`
                : `Confirm simulated hire for ${candidate.profile.full_name}?`}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button
                className="min-h-10"
                onClick={onConfirmAction}
                type="button"
              >
                Confirm {pendingAction === 'invite' ? 'invite' : 'hire'}
              </Button>
              <Button
                className="min-h-10"
                onClick={onCancelAction}
                type="button"
                variant="secondary"
              >
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <div className="mt-4 flex flex-wrap gap-3">
            <Button
              className="min-h-11"
              onClick={() => onAskForAction('invite')}
              type="button"
              variant="secondary"
            >
              Invite to interview
            </Button>
            <Button
              className="min-h-11"
              onClick={() => onAskForAction('hire')}
              type="button"
            >
              Hire
            </Button>
          </div>
        )}
        {actionMessage && (
          <p className="mt-3 text-14 text-accent" role="status">
            {actionMessage}
          </p>
        )}
      </div>
    </section>
  )
}
