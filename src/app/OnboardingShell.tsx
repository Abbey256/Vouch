import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

interface OnboardingShellProps {
  children: ReactNode
  currentStep?: number
  totalSteps?: number
  stepLabel?: string
}

export function OnboardingShell({
  children,
  currentStep,
  totalSteps,
  stepLabel,
}: OnboardingShellProps) {
  return (
    <div className="min-h-screen bg-background text-text">
      <header className="glass-nav sticky top-0 z-20 border-b border-border">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex h-16 max-w-content items-center justify-between px-4 sm:px-6"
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
            className="inline-flex min-h-11 items-center rounded-pill border border-border bg-white px-4 text-14 font-medium text-text hover:bg-accent-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            to="/"
          >
            Back to home
          </Link>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-[600px] px-4 pb-16 pt-8 sm:px-6 sm:pt-12">
        {currentStep !== undefined &&
          totalSteps !== undefined &&
          stepLabel && (
            <div className="mb-8">
              <div className="mb-3 flex items-center justify-between gap-4">
                <p className="text-14 font-medium text-text">{stepLabel}</p>
                <p className="shrink-0 text-12 text-muted">
                  Step {currentStep} of {totalSteps}
                </p>
              </div>
              <div
                aria-label={`Step ${currentStep} of ${totalSteps}`}
                className="h-1.5 overflow-hidden rounded-pill bg-black/10"
                role="progressbar"
                aria-valuemin={1}
                aria-valuemax={totalSteps}
                aria-valuenow={currentStep}
              >
                <div
                  className="h-full rounded-pill bg-accent transition-[width] duration-300"
                  style={{ width: `${(currentStep / totalSteps) * 100}%` }}
                />
              </div>
            </div>
          )}
        {children}
      </main>
    </div>
  )
}
