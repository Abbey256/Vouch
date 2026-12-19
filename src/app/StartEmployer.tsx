import { useEffect, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  LoaderCircle,
  LogIn,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { OnboardingShell } from './OnboardingShell'
import { Button } from '@/components/ui/button'
import { jobs } from '@/lib/seed'
import type { Job } from '@/lib/types'
import {
  readOnboardingData,
  saveOnboardingData,
  type EmployerType,
  type EmployerVerificationMethod,
} from '@/lib/onboarding'

const employerTypes: Array<{ value: EmployerType; label: string }> = [
  { value: 'barber-shop', label: 'Barber shop' },
  { value: 'school', label: 'School' },
  { value: 'shop-sme', label: 'Shop / SME' },
  { value: 'startup', label: 'Startup' },
  { value: 'other', label: 'Other' },
]

const skillOptions = [
  'Business Operations (Excel)',
  'JavaScript Bug Fix',
] as const

const trades = [
  'Barber',
  'Teacher',
  'Developer',
  'Data analyst',
  'IT support',
  'Sales',
  'Operations',
]

type JobMode = 'sample' | 'custom'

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
    existingEmployer?.companyType ?? 'barber-shop',
  )
  const [verificationMethod, setVerificationMethod] =
    useState<EmployerVerificationMethod>(
      existingEmployer?.verificationMethod ?? 'cac',
    )
  const [verificationComplete, setVerificationComplete] = useState(false)
  const [jobMode, setJobMode] = useState<JobMode>(
    existingEmployer?.job?.source === 'employer-created' ? 'custom' : 'sample',
  )
  const [sampleJobId, setSampleJobId] = useState(
    existingEmployer?.job?.source !== 'employer-created'
      ? (existingEmployer?.job?.id ?? jobs[0]?.id ?? '')
      : (jobs[0]?.id ?? ''),
  )
  const [jobTitle, setJobTitle] = useState(
    existingEmployer?.job?.source === 'employer-created'
      ? existingEmployer.job.title
      : '',
  )
  const [trade, setTrade] = useState('Operations')
  const [requiredSkills, setRequiredSkills] = useState<string[]>([
    'Business Operations (Excel)',
  ])
  const [error, setError] = useState('')

  useEffect(() => {
    if (step !== 3) return

    setVerificationComplete(false)
    const timer = window.setTimeout(
      () => setVerificationComplete(true),
      2000,
    )
    return () => window.clearTimeout(timer)
  }, [step, verificationMethod])

  function continueToVerification(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    if (!companyName.trim()) {
      setError('Enter a sample company name to continue.')
      return
    }
    setStep(3)
  }

  function continueToJobSetup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    if (!verificationComplete) return
    setStep(4)
  }

  function finishEmployerSetup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')

    let employerJob: Job | undefined
    if (jobMode === 'sample') {
      const sampleJob = jobs.find(job => job.id === sampleJobId)
      if (!sampleJob) {
        setError('Choose an available sample job, then try again.')
        return
      }
      employerJob = {
        ...sampleJob,
        company_name: companyName.trim(),
      }
    } else {
      if (!jobTitle.trim()) {
        setError('Add a job title before continuing.')
        return
      }
      if (requiredSkills.length === 0) {
        setError('Choose at least one supported verified skill.')
        return
      }
      employerJob = {
        id: `employer-job-${Date.now()}`,
        company_name: companyName.trim(),
        title: jobTitle.trim(),
        location: 'Ilorin, Kwara',
        required_skills_json: requiredSkills,
        summary: `${trade} role at ${companyName.trim()}.`,
        source: 'employer-created',
      }
    }

    if (!employerJob) {
      setError('No job is available. Choose a sample job or create one.')
      return
    }

    try {
      saveOnboardingData({
        role: 'employer',
        companyName: companyName.trim(),
        companyType,
        verificationMethod,
        job: employerJob,
      })
      navigate(`/employer/${employerJob.id}`)
    } catch (saveError) {
      if (!(saveError instanceof DOMException)) throw saveError
      console.error('Unable to save the demo company in browser storage.', saveError)
      setError('Browser storage is unavailable. Enable it and try again.')
    }
  }

  function toggleRequiredSkill(skill: string, checked: boolean) {
    setRequiredSkills(current => {
      if (checked) return current.includes(skill) ? current : [...current, skill]
      return current.filter(item => item !== skill)
    })
  }

  return (
    <OnboardingShell
      currentStep={step}
      totalSteps={4}
      stepLabel="Set up as an employer"
    >
      <section aria-labelledby="employer-heading">
        <h1
          className="font-display text-28 font-semibold leading-tight tracking-[-0.03em]"
          id="employer-heading"
        >
          {step === 1 && 'Start with a sample sign-in'}
          {step === 2 && 'Tell us about your business'}
          {step === 3 && 'Verify your company'}
          {step === 4 && 'Choose or post a sample job'}
        </h1>
        <p className="mt-2 text-14 leading-6 text-muted">
          {step === 1 && 'Choose a sign-in option to continue the demo.'}
          {step === 2 && 'Use a fictional company name and choose a business type.'}
          {step === 3 && 'Choose one of two simulated company checks.'}
          {step === 4 &&
            'Choose a sample job or describe a role using the two supported demo skills.'}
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
                onSubmit={continueToVerification}
              >
                <label className="block text-14 font-medium text-text">
                  Company name
                  <input
                    autoComplete="organization"
                    className="mt-2 min-h-12 w-full rounded-button border border-border bg-white px-4 text-16 text-text outline-none focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/20"
                    maxLength={80}
                    onChange={event => setCompanyName(event.target.value)}
                    required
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
                      className="min-h-12 w-full appearance-none rounded-button border border-border bg-white pl-11 pr-4 text-16 text-text outline-none focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/20"
                      onChange={event => {
                        const value = employerTypes.find(
                          option => option.value === event.currentTarget.value,
                        )
                        if (value) setCompanyType(value.value)
                      }}
                      value={companyType}
                    >
                      {employerTypes.map(type => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                  </span>
                </label>
                <StepActions
                  onBack={() => setStep(1)}
                  continueLabel="Continue"
                />
              </form>
            )}

            {step === 3 && (
              <form
                className="mt-8 rounded-card border border-border bg-white p-5 shadow-subtle sm:p-6"
                onSubmit={continueToJobSetup}
              >
                <SimulationLabel />
                <fieldset className="mt-5">
                  <legend className="text-14 font-semibold text-text">
                    Choose a verification method
                  </legend>
                  <div className="mt-3 grid gap-3">
                    <VerificationOption
                      checked={verificationMethod === 'cac'}
                      description="Use a sample CAC reference, or leave it optional."
                      label="CAC number (optional)"
                      onChange={() => setVerificationMethod('cac')}
                    />
                    <VerificationOption
                      checked={verificationMethod === 'phone-location'}
                      description="Sample phone and location check. No real phone number is used."
                      label="Phone + location check"
                      onChange={() => setVerificationMethod('phone-location')}
                    />
                  </div>
                </fieldset>

                <div className="mt-5 rounded-button bg-background p-4">
                  <p className="text-12 font-medium text-muted">
                    {verificationMethod === 'cac'
                      ? 'Sample CAC reference'
                      : 'Sample contact check'}
                  </p>
                  <p className="mt-1 text-16 font-semibold text-text">
                    {verificationMethod === 'cac'
                      ? 'RC 0000000'
                      : 'Fictional phone + Ilorin location'}
                  </p>
                </div>
                <div aria-live="polite" className="mt-5 min-h-12" role="status">
                  {verificationComplete ? (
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
                      Checking sample business…
                    </span>
                  )}
                </div>
                <StepActions
                  continueDisabled={!verificationComplete}
                  onBack={() => setStep(2)}
                  continueLabel={
                    verificationComplete ? 'Continue to job setup' : 'Checking…'
                  }
                />
              </form>
            )}

            {step === 4 && (
              <form
                className="mt-8 rounded-card border border-border bg-white p-5 shadow-subtle sm:p-6"
                onSubmit={finishEmployerSetup}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <SimulationLabel />
                  <span className="text-12 text-muted">
                    Posting is simulated in this demo
                  </span>
                </div>

                <div
                  aria-label="Job setup type"
                  className="mt-5 inline-flex w-full rounded-pill border border-border bg-background p-1"
                  role="group"
                >
                  <ModeButton
                    active={jobMode === 'sample'}
                    onClick={() => setJobMode('sample')}
                  >
                    Use a sample job
                  </ModeButton>
                  <ModeButton
                    active={jobMode === 'custom'}
                    onClick={() => setJobMode('custom')}
                  >
                    Post a job
                  </ModeButton>
                </div>

                {jobMode === 'sample' ? (
                  <>
                    <label className="mt-5 block text-14 font-medium text-text">
                      Sample job
                      <select
                        className="mt-2 min-h-12 w-full rounded-button border border-border bg-white px-4 text-16 text-text outline-none focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/20"
                        onChange={event => setSampleJobId(event.target.value)}
                        value={sampleJobId}
                      >
                        {jobs.map(job => (
                          <option key={job.id} value={job.id}>
                            {job.title}
                          </option>
                        ))}
                      </select>
                    </label>
                    <p className="mt-3 text-14 leading-6 text-muted">
                      The sample role will be shown under {companyName.trim() || 'your company'}.
                    </p>
                  </>
                ) : (
                  <div className="mt-5 space-y-5">
                    <label className="block text-14 font-medium text-text">
                      Job title
                      <input
                        className="mt-2 min-h-12 w-full rounded-button border border-border bg-white px-4 text-16 text-text outline-none focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/20"
                        maxLength={80}
                        onChange={event => setJobTitle(event.target.value)}
                        placeholder="For example, Shop Operations Assistant"
                        value={jobTitle}
                      />
                    </label>
                    <label className="block text-14 font-medium text-text">
                      Trade or role area
                      <select
                        className="mt-2 min-h-12 w-full rounded-button border border-border bg-white px-4 text-16 text-text outline-none focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/20"
                        onChange={event => setTrade(event.target.value)}
                        value={trade}
                      >
                        {trades.map(item => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </label>
                    <fieldset>
                      <legend className="text-14 font-medium text-text">
                        Required verified skills
                      </legend>
                      <p className="mt-1 text-12 leading-5 text-muted">
                        Only skills currently supported by the demo can be selected.
                      </p>
                      <div className="mt-3 space-y-2">
                        {skillOptions.map(skill => (
                          <label
                            className="flex min-h-11 items-center gap-3 rounded-button border border-border px-3 py-2 text-14 text-text"
                            key={skill}
                          >
                            <input
                              checked={requiredSkills.includes(skill)}
                              className="h-4 w-4 accent-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                              onChange={event =>
                                toggleRequiredSkill(skill, event.target.checked)
                              }
                              type="checkbox"
                            />
                            {skill}
                          </label>
                        ))}
                      </div>
                    </fieldset>
                  </div>
                )}

                <StepActions
                  onBack={() => setStep(3)}
                  continueLabel="Open verified candidates"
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

function VerificationOption({
  checked,
  description,
  label,
  onChange,
}: {
  checked: boolean
  description: string
  label: string
  onChange: () => void
}) {
  return (
    <label
      className={`block cursor-pointer rounded-button border p-4 transition-colors focus-within:ring-2 focus-within:ring-accent/20 ${
        checked ? 'border-accent/40 bg-accent-soft' : 'border-border bg-white'
      }`}
    >
      <span className="flex items-start gap-3">
        <input
          checked={checked}
          className="mt-1 h-4 w-4 accent-accent"
          name="verification-method"
          onChange={onChange}
          type="radio"
        />
        <span>
          <span className="block text-14 font-semibold text-text">{label}</span>
          <span className="mt-1 block text-12 leading-5 text-muted">
            {description}
          </span>
        </span>
      </span>
    </label>
  )
}

function ModeButton({
  active,
  children,
  onClick,
}: {
  active: boolean
  children: string
  onClick: () => void
}) {
  return (
    <button
      aria-pressed={active}
      className={`min-h-11 flex-1 rounded-pill px-3 text-14 font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
        active ? 'bg-accent text-white' : 'text-muted hover:bg-white'
      }`}
      onClick={onClick}
      type="button"
    >
      {children}
    </button>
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
      <Button
        className="min-h-11 px-5"
        disabled={continueDisabled}
        type="submit"
      >
        {continueLabel}
        <ArrowRight aria-hidden="true" size={17} strokeWidth={1.5} />
      </Button>
    </div>
  )
}
