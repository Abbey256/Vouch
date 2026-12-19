import { useEffect, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  Check,
  Code2,
  GraduationCap,
  Heart,
  LoaderCircle,
  LogIn,
} from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { OnboardingShell } from './OnboardingShell'
import { extractClaims } from '@/lib/api'
import { profiles } from '@/lib/seed'
import { createPersonSlug, saveOnboardingData } from '@/lib/onboarding'
import { sampleCvs } from '@/lib/sampleCvs'
import type { ClaimCategory, ExtractedClaim } from '@/lib/types'

const reservedSlugs = profiles.map((profile) => profile.slug)
const kwaraTowns = ['Ilorin', 'Offa', 'Omu-Aran', 'Jebba', 'Patigi', 'Lafiagi']
const careerGoals = [
  'AI engineer',
  'Operations assistant',
  'Frontend developer',
  'Business analyst',
]
const stepLabels = [
  'Sign in',
  'Profile',
  'Identity',
  'CV',
  'Claims',
  'Career goal',
]
const supportedSkillRoutes: Record<string, string> = {
  'Business Operations (Excel)': 'business-ops-excel',
  'JavaScript Bug Fix': 'javascript-bug-fix',
}

export default function StartPerson() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [fullName, setFullName] = useState('Sample Candidate')
  const [initials, setInitials] = useState('SC')
  const [location, setLocation] = useState('Ilorin, Kwara')
  const [careerGoal, setCareerGoal] = useState('')
  const [slug, setSlug] = useState('')
  const [ninChecked, setNinChecked] = useState(false)
  const [claims, setClaims] = useState<ExtractedClaim[]>([])
  const [cvTitle, setCvTitle] = useState('')
  const [activeCvId, setActiveCvId] = useState('')
  const [pastedCvText, setPastedCvText] = useState('')
  const [isExtracting, setIsExtracting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (step !== 3) return

    setNinChecked(false)
    const timer = window.setTimeout(() => setNinChecked(true), 2000)
    return () => window.clearTimeout(timer)
  }, [step])

  function continueStep(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')

    if (step === 2 && (!fullName.trim() || !initials.trim())) {
      setError('Enter the fictional sample name and initials to continue.')
      return
    }

    if (step < 6) {
      setStep((current) => current + 1)
      return
    }

    if (!slug) {
      setError('Choose a CV and extract its claims before finishing.')
      return
    }

    try {
      saveOnboardingData({
        role: 'person',
        fullName: fullName.trim(),
        initials: initials.trim().toUpperCase(),
        careerGoal,
        slug,
        location,
        claims,
      })
      navigate(`/u/${slug}`)
    } catch (saveError) {
      if (!(saveError instanceof DOMException)) throw saveError
      console.error('Unable to save the demo profile in browser storage.', saveError)
      setError('Browser storage is unavailable. Enable it and try again.')
    }
  }

  async function extractAndContinue(text: string, selectedCvTitle: string) {
    setError('')
    setIsExtracting(true)

    try {
      const extractedClaims = await extractClaims(text)
      const personSlug =
        slug || createPersonSlug(fullName.trim(), reservedSlugs)
      saveOnboardingData({
        role: 'person',
        fullName: fullName.trim(),
        initials: initials.trim().toUpperCase(),
        careerGoal: '',
        slug: personSlug,
        location,
        claims: extractedClaims,
      })
      setClaims(extractedClaims)
      setCvTitle(selectedCvTitle)
      setSlug(personSlug)
      setStep(5)
    } catch (extractionError) {
      console.error('Unable to extract or save fictional CV claims.', extractionError)
      if (extractionError instanceof DOMException) {
        setError('Browser storage is unavailable. Enable it and try again.')
      } else {
        setError(
          extractionError instanceof Error
            ? extractionError.message
            : 'Claims could not be extracted. Review the CV text and try again.',
        )
      }
    } finally {
      setIsExtracting(false)
    }
  }

  function useSampleCv(cvId: string) {
    const cv = sampleCvs.find((sample) => sample.id === cvId)
    if (!cv) {
      throw new Error(`Unknown sample CV: ${cvId}`)
    }
    setActiveCvId(cv.id)
    void extractAndContinue(
      cv.buildText(fullName.trim(), location),
      cv.title,
    )
  }

  return (
    <OnboardingShell
      currentStep={step}
      totalSteps={6}
      stepLabel={stepLabels[step - 1]}
    >
      <section aria-labelledby="person-heading">
        <h1
          className="font-display text-28 font-semibold leading-tight tracking-[-0.03em]"
          id="person-heading"
        >
          {step === 1 && 'Start with a sample sign-in'}
          {step === 2 && 'Make this profile yours'}
          {step === 3 && 'Verify your identity'}
          {step === 4 && 'Choose a CV'}
          {step === 5 && 'Review your claims'}
          {step === 6 && 'Where do you want to go?'}
        </h1>
        <p className="mt-2 text-14 leading-6 text-muted">
          {step === 1 && 'Choose a sign-in option to continue the demo.'}
          {step === 2 && 'Use a fictional name and sample details for this demo.'}
          {step === 3 && 'See how a sample identity check appears in Vouch.'}
          {step === 4 &&
            'Choose a fictional sample CV or paste fictional CV text to extract claims.'}
          {step === 5 &&
            `${cvTitle ? `Claims found in ${cvTitle}.` : 'Claims found in your CV.'} Each starts as Claimed.`}
          {step === 6 && 'Choose a career goal now or leave it for later.'}
        </p>
        {step <= 3 && <SimulationLabel />}

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            initial={{ opacity: 0, x: 12 }}
            transition={{ duration: 0.18 }}
          >
            {step === 1 && (
              <div className="mt-6 rounded-card border border-border bg-white p-5 shadow-subtle sm:p-6">
                <p className="text-14 leading-6 text-muted">
                  No account is created. Sign-in is simulated for this sample
                  profile.
                </p>
                <button
                  className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-pill bg-accent px-5 py-3 text-14 font-semibold text-white hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  onClick={() => setStep(2)}
                  type="button"
                >
                  <LogIn aria-hidden="true" size={18} strokeWidth={1.5} />
                  Continue with Google / Apple / Email
                </button>
              </div>
            )}

            {step === 2 && (
              <form
                className="mt-6 space-y-5 rounded-card border border-border bg-white p-5 shadow-subtle sm:p-6"
                onSubmit={continueStep}
              >
                <div className="flex items-center gap-4">
                  <div
                    aria-hidden="true"
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-accent text-16 font-semibold text-white"
                  >
                    {initials.trim().slice(0, 3).toUpperCase() || '—'}
                  </div>
                  <p className="text-14 leading-6 text-muted">
                    This demo uses initials instead of uploading a photo.
                  </p>
                </div>
                <label className="block text-14 font-medium text-text">
                  Fictional sample name
                  <input
                    autoComplete="off"
                    className="mt-2 min-h-12 w-full rounded-button border border-border bg-white px-4 text-16 text-text outline-none focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/20"
                    maxLength={60}
                    onChange={(event) => setFullName(event.target.value)}
                    value={fullName}
                  />
                </label>
                <label className="block text-14 font-medium text-text">
                  Photo initials
                  <input
                    autoComplete="off"
                    className="mt-2 min-h-12 w-full rounded-button border border-border bg-white px-4 text-16 uppercase text-text outline-none focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/20"
                    maxLength={3}
                    onChange={(event) => setInitials(event.target.value)}
                    value={initials}
                  />
                </label>
                <label className="block text-14 font-medium text-text">
                  Kwara town
                  <select
                    className="mt-2 min-h-12 w-full rounded-button border border-border bg-white px-4 text-16 text-text outline-none focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/20"
                    onChange={(event) =>
                      setLocation(`${event.target.value}, Kwara`)
                    }
                    value={location.replace(', Kwara', '')}
                  >
                    {kwaraTowns.map((town) => (
                      <option key={town} value={town}>
                        {town}
                      </option>
                    ))}
                  </select>
                </label>
                <StepActions onBack={() => setStep(1)} continueLabel="Continue" />
              </form>
            )}

            {step === 3 && (
              <form
                className="mt-6 rounded-card border border-border bg-white p-5 shadow-subtle sm:p-6"
                onSubmit={continueStep}
              >
                <p className="text-14 font-medium text-text">Sample NIN</p>
                <p className="mt-1 font-display text-28 font-semibold tracking-[0.04em] text-text">
                  12345678901
                </p>
                <div
                  aria-live="polite"
                  className="mt-5 min-h-12"
                  role="status"
                >
                  {ninChecked ? (
                    <span className="inline-flex min-h-10 items-center gap-2 rounded-pill border border-accent/20 bg-accent-soft px-4 text-14 font-medium text-accent">
                      <Check aria-hidden="true" size={17} strokeWidth={1.5} />
                      NIN verified (simulated)
                    </span>
                  ) : (
                    <span className="inline-flex min-h-10 items-center gap-2 text-14 text-muted">
                      <LoaderCircle
                        aria-hidden="true"
                        className="animate-spin text-accent"
                        size={18}
                        strokeWidth={1.5}
                      />
                      Checking sample NIN…
                    </span>
                  )}
                </div>
                <StepActions
                  continueDisabled={!ninChecked}
                  onBack={() => setStep(2)}
                  continueLabel={ninChecked ? 'Continue' : 'Checking…'}
                />
              </form>
            )}

            {step === 4 && (
              <div className="mt-6 space-y-6">
                <div className="space-y-3">
                  {sampleCvs.map((cv) => (
                    <article
                      className="rounded-card border border-border bg-white p-4 shadow-subtle sm:p-5"
                      key={cv.id}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <span className="text-12 font-medium text-muted">
                            {cv.category} · Sample CV
                          </span>
                          <h2 className="mt-1 text-16 font-semibold text-text">
                            {cv.title}
                          </h2>
                          <p className="mt-1 text-14 leading-6 text-muted">
                            {cv.preview}
                          </p>
                        </div>
                        <span className="shrink-0 rounded-pill bg-background px-3 py-1 text-12 text-muted">
                          {fullName.trim() || 'Sample Candidate'}
                        </span>
                      </div>
                      <button
                        aria-label={`Use ${cv.title} CV`}
                        className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-pill border border-border bg-white px-4 text-14 font-semibold text-text hover:bg-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50"
                        disabled={isExtracting}
                        onClick={() => useSampleCv(cv.id)}
                        type="button"
                      >
                        {isExtracting && activeCvId === cv.id ? (
                          <LoaderCircle
                            aria-hidden="true"
                            className="animate-spin"
                            size={17}
                            strokeWidth={1.5}
                          />
                        ) : (
                          <BookOpen aria-hidden="true" size={17} strokeWidth={1.5} />
                        )}
                        {isExtracting && activeCvId === cv.id
                          ? 'Extracting claims…'
                          : 'Use this CV'}
                      </button>
                    </article>
                  ))}
                </div>

                <div className="rounded-card border border-border bg-white p-5 shadow-subtle sm:p-6">
                  <label
                    className="block text-16 font-semibold text-text"
                    htmlFor="pasted-cv"
                  >
                    Paste fictional CV text
                  </label>
                  <p className="mt-2 text-14 leading-6 text-muted">
                    Use fictional sample text only. On extraction, text is sent
                    to OpenRouter through a Supabase Edge Function. Do not
                    include real names or personal details.
                  </p>
                  <textarea
                    className="mt-4 min-h-36 w-full resize-y rounded-button border border-border bg-white px-4 py-3 text-14 leading-6 text-text outline-none focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/20"
                    id="pasted-cv"
                    maxLength={20000}
                    onChange={(event) => setPastedCvText(event.target.value)}
                    placeholder={'Education: ...\nWork: ...\nSkills: ...\nCharacter: ...'}
                    value={pastedCvText}
                  />
                  <p className="mt-2 text-right text-12 text-muted">
                    {pastedCvText.length.toLocaleString()} / 20,000
                  </p>
                  <button
                    className="mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-pill bg-accent px-5 text-14 font-semibold text-white hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50"
                    disabled={!pastedCvText.trim() || isExtracting}
                    onClick={() => {
                      setActiveCvId('pasted')
                      void extractAndContinue(pastedCvText, 'pasted sample CV')
                    }}
                    type="button"
                  >
                    {isExtracting && (
                      <LoaderCircle
                        aria-hidden="true"
                        className="animate-spin"
                        size={17}
                        strokeWidth={1.5}
                      />
                    )}
                    Extract claims
                    {!isExtracting && (
                      <ArrowRight aria-hidden="true" size={17} strokeWidth={1.5} />
                    )}
                  </button>
                </div>
                <button
                  className="inline-flex min-h-11 items-center gap-2 rounded-pill px-3 text-14 font-medium text-muted hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  onClick={() => setStep(3)}
                  type="button"
                >
                  <ArrowLeft aria-hidden="true" size={17} strokeWidth={1.5} />
                  Back to identity check
                </button>
              </div>
            )}

            {step === 5 && (
              <div className="mt-6 space-y-3">
                {claims.length > 0 ? (
                  claims.map((claim) => (
                    <ClaimCard claim={claim} key={claim.id} />
                  ))
                ) : (
                  <div className="rounded-card border border-border bg-white p-5 shadow-subtle sm:p-6">
                    <p className="text-16 font-semibold text-text">
                      No structured claims found
                    </p>
                    <p className="mt-2 text-14 leading-6 text-muted">
                      Try a sample CV or add lines starting with Education:,
                      Work:, Skills:, or Character:.
                    </p>
                  </div>
                )}
                <div className="flex items-center justify-between gap-3 pt-3">
                  <button
                    className="inline-flex min-h-11 items-center gap-2 rounded-pill px-3 text-14 font-medium text-muted hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    onClick={() => setStep(4)}
                    type="button"
                  >
                    <ArrowLeft aria-hidden="true" size={17} strokeWidth={1.5} />
                    Change CV
                  </button>
                  <button
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-pill bg-accent px-5 text-14 font-semibold text-white hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    onClick={() => setStep(6)}
                    type="button"
                  >
                    Continue
                    <ArrowRight aria-hidden="true" size={17} strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            )}

            {step === 6 && (
              <form
                className="mt-6 rounded-card border border-border bg-white p-5 shadow-subtle sm:p-6"
                onSubmit={continueStep}
              >
                <label
                  className="block text-14 font-medium text-text"
                  htmlFor="career-goal"
                >
                  Career goal (optional)
                </label>
                <select
                  className="mt-3 min-h-12 w-full rounded-button border border-border bg-white px-4 text-16 text-text outline-none focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/20"
                  id="career-goal"
                  onChange={(event) => setCareerGoal(event.target.value)}
                  value={careerGoal}
                >
                  <option value="">Choose later</option>
                  {careerGoals.map((goal) => (
                    <option key={goal} value={goal}>
                      {goal}
                    </option>
                  ))}
                </select>
                <StepActions onBack={() => setStep(5)} continueLabel="Open my Vouch" />
              </form>
            )}
          </motion.div>
        </AnimatePresence>

        {error && (
          <p className="mt-4 text-14 text-flag" role="alert">
            {error}
          </p>
        )}
      </section>
    </OnboardingShell>
  )
}

function ClaimCard({ claim }: { claim: ExtractedClaim }) {
  const skillRoute = claim.skillName
    ? supportedSkillRoutes[claim.skillName]
    : undefined

  return (
    <article className="rounded-card border border-border bg-white p-4 shadow-subtle sm:p-5">
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
          <ClaimIcon category={claim.category} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-16 font-semibold text-text">{claim.title}</h2>
            <span className="rounded-pill bg-accent-soft px-3 py-1 text-12 font-medium text-accent">
              Claimed
            </span>
          </div>
          <p className="mt-1 text-12 capitalize text-muted">{claim.category}</p>
          <p className="mt-2 break-words text-14 leading-6 text-muted">
            {claim.description}
          </p>
          {claim.category === 'skill' &&
            (skillRoute ? (
              <Link
                className="mt-3 inline-flex min-h-10 items-center gap-2 rounded-pill border border-accent/20 px-4 text-14 font-semibold text-accent hover:bg-accent-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                to={`/verify?skill=${encodeURIComponent(skillRoute)}`}
              >
                Prove it
                <ArrowRight aria-hidden="true" size={16} strokeWidth={1.5} />
              </Link>
            ) : (
              <p className="mt-3 text-14 font-medium text-muted">
                Verification coming (roadmap)
              </p>
            ))}
        </div>
      </div>
    </article>
  )
}

function ClaimIcon({ category }: { category: ClaimCategory }) {
  const iconProps = { 'aria-hidden': true, size: 18, strokeWidth: 1.5 }

  if (category === 'education') return <GraduationCap {...iconProps} />
  if (category === 'work') return <BriefcaseBusiness {...iconProps} />
  if (category === 'skill') return <Code2 {...iconProps} />
  return <Heart {...iconProps} />
}

function SimulationLabel() {
  return (
    <span className="mt-4 inline-flex min-h-8 items-center rounded-pill border border-border bg-background px-3 text-12 font-medium text-muted">
      Simulated in demo
    </span>
  )
}

interface StepActionsProps {
  onBack: () => void
  continueLabel: string
  continueDisabled?: boolean
}

function StepActions({
  onBack,
  continueLabel,
  continueDisabled = false,
}: StepActionsProps) {
  return (
    <div className="mt-6 flex items-center justify-between gap-3">
      <button
        className="inline-flex min-h-11 items-center gap-2 rounded-pill px-3 text-14 font-medium text-muted hover:bg-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        onClick={onBack}
        type="button"
      >
        <ArrowLeft aria-hidden="true" size={17} strokeWidth={1.5} />
        Back
      </button>
      <button
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-pill bg-accent px-5 text-14 font-semibold text-white hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50"
        disabled={continueDisabled}
        type="submit"
      >
        {continueLabel}
        <ArrowRight aria-hidden="true" size={17} strokeWidth={1.5} />
      </button>
    </div>
  )
}
