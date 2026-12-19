import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { resetDemoApplications } from '@/lib/api'
import { resetVouchDemoStorage } from '@/lib/onboarding'

const linkClass =
  'rounded-pill px-1 font-medium text-text hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent'

export function SiteFooter() {
  const navigate = useNavigate()
  const [resetError, setResetError] = useState('')

  function resetDemo() {
    setResetError('')
    try {
      resetVouchDemoStorage()
      resetDemoApplications()
      navigate('/start')
    } catch (error) {
      console.error('Unable to reset the Vouch demo.', error)
      setResetError('Unable to reset the demo. Check browser storage and try again.')
    }
  }

  return (
    <footer className="border-t border-border bg-white px-4 py-8 sm:px-6">
      <div className="mx-auto flex max-w-content flex-col gap-4 text-14 text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>Kwara AI Summit 2.0 · Work track · Built with AI agents</p>
        <ul className="flex items-center gap-6">
          <li>
            <a
              className={linkClass}
              href="https://github.com/Abbey256/Vouch"
              rel="noopener noreferrer"
              target="_blank"
            >
              GitHub
            </a>
          </li>
          <li>
            <Link className={linkClass} to="/privacy">
              Privacy
            </Link>
          </li>
          <li>
            <button className={linkClass} onClick={resetDemo} type="button">
              Reset demo
            </button>
          </li>
        </ul>
      </div>
      {resetError && (
        <p aria-live="polite" className="mx-auto mt-3 max-w-content text-14 text-flag" role="alert">
          {resetError}
        </p>
      )}
    </footer>
  )
}
