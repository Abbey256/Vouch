import { Link } from 'react-router-dom'

const linkClass =
  'rounded-pill px-1 font-medium text-text hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent'

export function SiteFooter() {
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
        </ul>
      </div>
    </footer>
  )
}
