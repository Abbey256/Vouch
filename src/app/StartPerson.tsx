import { useEffect, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Check, LoaderCircle, LogIn } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { OnboardingShell } from './OnboardingShell'
import { profiles } from '@/lib/seed'
import { createPersonSlug, saveOnboardingData } from '@/lib/onboarding'

const reservedSlugs = profiles.map(profile => profile.slug)
const careerGoals = [
  'AI engineer',
  'Operations assistant',
  'Frontend developer',
  'Business analyst',
]

export default function StartPerson() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [fullName, setFullName] = useState('Sample Candidate')
  const [initials, setInitials] = useState('SC')
  const [careerGoal, setCareerGoal] = useState(careerGoals[1])
  const [ninChecked, setNinChecked] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (step !== 3) return

    setNinChecked(false)
    const timer = window.setTimeout(() => setNinChecked(true), 2000)
    return () => window.clearTimeout(timer)
  }, [step])

  function finish(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')

    if (step === 2 && (!fullName.trim() || !initials.trim())) {
      setError('Enter your sample name and initials to continue.')
      return
    }

    if (step < 4) {
      setStep(current => current + 1)
      return
    }

    try {
      const slug = createPersonSlug(fullName.trim(), reservedSlugs)
      saveOnboardingData({
        role: 'person',
        fullName: fullName.trim(),
        initials: initials.trim().toUpperCase(),
        careerGoal,
        slug,
      })
      navigate(`/u/${slug}`)
    } catch (saveError) {
      if (!(saveError instanceof DOMException)) throw saveError
      console.error('Unable to save the demo profile in browser storage.', saveError)
      setError('Browser storage is unavailable. Enable it and try again.')
    }
  }

  return (
    <OnboardingShell currentStep={step} totalSteps={4} stepLabel="Build my Vouch">
      <section aria-labelledby="person-heading">
        <h1
          className="font-display text-28 font-semibold leading-tight tracking-[-0.03em]"
          id="person-heading"
        >
          {step === 1 && 'Start with a sample sign-in'}
          {step === 2 && 'Make this profile yours'}
          {step === 3 && 'Verify your identity'}
          {step === 4 && 'Where do you want to go?'}
        </h1>
        <p className="mt-2 text-14 leading-6 text-muted">
          {step === 1 && 'Choose a sign-in option to continue the demo.'}
          {step === 2 && 'Your sample details are ready to edit.'}
          {step === 3 && 'See how a sample identity check appears in Vouch.'}
          {step === 4 && 'Choose a career goal to personalize your Vouch.'}
        </p>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            initial={{ opacity: 0, x: 12 }}
            transition={{ duration: 0.18 }}
          >
            {step === 1 && (
              <div className="mt-8 rounded-card border border-border bg-white p-5 shadow-subtle sm:p-6">
                <SimulationLabel />
                <p className="mt-4 text-14 leading-6 text-muted">
                  No account is created. Sign-in is simulated for this sample
                  profile.
                </p>
                <button
                  className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-pill bg-accent px-5 py-3 text-14 font-semibold text-white hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  onClick={() => setStep(2)}
                  type="button"
                >
                  <LogIn aria-hidden="true" size={18} strokeWidth={1.5} />
                  Continue with Google / Apple
                </button>
              </div>
            )}

            {step === 2 && (
              <form
                className="mt-8 space-y-5 rounded-card border border-border bg-white p-5 shadow-subtle sm:p-6"
                onSubmit={finish}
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
                  Name
                  <input
                    autoComplete="name"
                    className="mt-2 min-h-12 w-full rounded-button border border-border bg-white px-4 text-16 text-text outline-none focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/20"
                    maxLength={60}
                    onChange={event => setFullName(event.target.value)}
                    value={fullName}
                  />
                </label>
                <label className="block text-14 font-medium text-text">
                  Photo initials
                  <input
                    autoComplete="off"
                    className="mt-2 min-h-12 w-full rounded-button border border-border bg-white px-4 text-16 uppercase text-text outline-none focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/20"
                    maxLength={3}
                    onChange={event => setInitials(event.target.value)}
                    value={initials}
                  />
                </label>
                <StepActions onBack={() => setStep(1)} continueLabel="Continue" />
              </form>
            )}

            {step === 3 && (
              <form
                className="mt-8 rounded-card border border-border bg-white p-5 shadow-subtle sm:p-6"
                onSubmit={finish}
              >
                <SimulationLabel />
                <p className="mt-5 text-14 font-medium text-text">Sample NIN</p>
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
              <form
                className="mt-8 rounded-card border border-border bg-white p-5 shadow-subtle sm:p-6"
                onSubmit={finish}
              >
                <fieldset>
                  <legend className="text-14 font-medium text-text">
                    Choose a career goal
                  </legend>
                  <div className="mt-3 grid gap-2">
                    {careerGoals.map(goal => (
                      <button
                        aria-pressed={careerGoal === goal}
                        className={`flex min-h-12 items-center justify-between rounded-button border px-4 text-left text-14 font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                          careerGoal === goal
                            ? 'border-accent bg-accent-soft text-accent'
                            : 'border-border bg-white text-text hover:bg-background'
                        }`}
                        key={goal}
                        onClick={() => setCareerGoal(goal)}
                        type="button"
                      >
                        {goal}
                        {careerGoal === goal && (
                          <Check aria-hidden="true" size={18} strokeWidth={1.5} />
                        )}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <StepActions onBack={() => setStep(3)} continueLabel="Open my Vouch" />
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

function SimulationLabel() {
  return (
    <span className="inline-flex min-h-8 items-center rounded-pill border border-border bg-background px-3 text-12 font-medium text-muted">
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
