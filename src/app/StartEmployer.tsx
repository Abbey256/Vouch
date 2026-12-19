import { useEffect, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Building2, Check, LoaderCircle, LogIn } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { OnboardingShell } from './OnboardingShell'
import { jobs } from '@/lib/seed'
import {
  readOnboardingData,
  saveOnboardingData,
  type EmployerType,
} from '@/lib/onboarding'

const employerTypes: EmployerType[] = ['barber', 'shop', 'startup', 'SME']

function isEmployerType(value: string): value is EmployerType {
  return employerTypes.some(type => type === value)
}

export default function StartEmployer() {
  const navigate = useNavigate()
  const existingData = readOnboardingData()
  const existingEmployer =
    existingData?.role === 'employer' ? existingData : null
  const [step, setStep] = useState(1)
  const [companyName, setCompanyName] = useState(
    existingEmployer?.companyName ?? 'Ilorin Barber Studio',
  )
  const [companyType, setCompanyType] = useState<EmployerType>(
    existingEmployer?.companyType ?? 'barber',
  )
  const [cacChecked, setCacChecked] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (step !== 3) return

    setCacChecked(false)
    const timer = window.setTimeout(() => setCacChecked(true), 2000)
    return () => window.clearTimeout(timer)
  }, [step])

  function finish(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')

    if (step === 2 && !companyName.trim()) {
      setError('Enter a sample company name to continue.')
      return
    }

    if (step < 3) {
      setStep(current => current + 1)
      return
    }

    const firstJob = jobs[0]
    if (!firstJob) {
      setError('No sample employer job is available yet. Please try again later.')
      return
    }

    try {
      saveOnboardingData({
        role: 'employer',
        companyName: companyName.trim(),
        companyType,
      })
      navigate(`/employer/${firstJob.id}`)
    } catch (saveError) {
      if (!(saveError instanceof DOMException)) throw saveError
      console.error('Unable to save the demo company in browser storage.', saveError)
      setError('Browser storage is unavailable. Enable it and try again.')
    }
  }

  return (
    <OnboardingShell currentStep={step} totalSteps={3} stepLabel="Set up as an employer">
      <section aria-labelledby="employer-heading">
        <h1
          className="font-display text-28 font-semibold leading-tight tracking-[-0.03em]"
          id="employer-heading"
        >
          {step === 1 && 'Start with a sample sign-in'}
          {step === 2 && 'Tell us about your business'}
          {step === 3 && 'Verify your company'}
        </h1>
        <p className="mt-2 text-14 leading-6 text-muted">
          {step === 1 && 'Choose a sign-in option to continue the demo.'}
          {step === 2 && 'Use a sample company name and choose a business type.'}
          {step === 3 && 'See how a sample company check appears in Vouch.'}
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
                  business.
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
                className="mt-8 rounded-card border border-border bg-white p-5 shadow-subtle sm:p-6"
                onSubmit={finish}
              >
                <label className="block text-14 font-medium text-text">
                  Company name
                  <input
                    autoComplete="organization"
                    className="mt-2 min-h-12 w-full rounded-button border border-border bg-white px-4 text-16 text-text outline-none focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/20"
                    maxLength={80}
                    onChange={event => setCompanyName(event.target.value)}
                    value={companyName}
                  />
                </label>
                <label className="mt-5 block text-14 font-medium text-text">
                  Business type
                  <span className="relative mt-2 block">
                    <Building2
                      aria-hidden="true"
                      className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                      size={18}
                      strokeWidth={1.5}
                    />
                    <select
                      className="min-h-12 w-full appearance-none rounded-button border border-border bg-white pl-11 pr-4 text-16 capitalize text-text outline-none focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/20"
                      onChange={event => {
                        const value = event.currentTarget.value
                        if (isEmployerType(value)) setCompanyType(value)
                      }}
                      value={companyType}
                    >
                      {employerTypes.map(type => (
                        <option className="capitalize" key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </span>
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
                <p className="mt-5 text-14 font-medium text-text">
                  Sample CAC registration
                </p>
                <p className="mt-1 font-display text-28 font-semibold tracking-[0.04em] text-text">
                  RC 0000000
                </p>
                <div
                  aria-live="polite"
                  className="mt-5 min-h-12"
                  role="status"
                >
                  {cacChecked ? (
                    <span className="inline-flex min-h-10 items-center gap-2 rounded-pill border border-accent/20 bg-accent-soft px-4 text-14 font-medium text-accent">
                      <Check aria-hidden="true" size={17} strokeWidth={1.5} />
                      Verified company (simulated)
                    </span>
                  ) : (
                    <span className="inline-flex min-h-10 items-center gap-2 text-14 text-muted">
                      <LoaderCircle
                        aria-hidden="true"
                        className="animate-spin text-accent"
                        size={18}
                        strokeWidth={1.5}
                      />
                      Checking sample registration…
                    </span>
                  )}
                </div>
                <StepActions
                  continueDisabled={!cacChecked}
                  onBack={() => setStep(2)}
                  continueLabel={
                    cacChecked ? 'Open employer view' : 'Checking…'
                  }
                />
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
