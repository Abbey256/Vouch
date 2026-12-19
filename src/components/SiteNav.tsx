import { Link } from 'react-router-dom'

interface NavLinkItem {
  label: string
  to: string
}

const navLinks: NavLinkItem[] = [
  { label: 'For people', to: '/#people' },
  { label: 'For employers', to: '/#employers' },
  { label: 'How it works', to: '/#how' },
  { label: 'Roadmap', to: '/#roadmap' },
  { label: 'Privacy', to: '/privacy' },
]

const linkClass =
  'rounded-pill px-1 text-14 font-medium text-muted hover:text-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent'

export function SiteNav({ showLinks = true }: { showLinks?: boolean }) {
  return (
    <header className="fixed inset-x-0 top-0 z-30 px-4 pt-4">
      <nav
        aria-label="Main navigation"
        className="glass-nav mx-auto flex max-w-content items-center justify-between gap-4 rounded-pill border border-white/50 px-3 py-2 shadow-subtle"
      >
        <Link
          aria-label="Vouch home"
          className="inline-flex items-center gap-2 rounded-pill focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          to="/"
        >
          <img alt="" className="h-7 w-7 object-contain" height="28" src="/vouch-mark.png" width="28" />
          <span className="font-display text-16 font-semibold">Vouch</span>
        </Link>

        {showLinks && (
          <ul className="hidden items-center gap-6 lg:flex">
            {navLinks.map((item) => (
              <li key={item.label}>
                <Link className={linkClass} to={item.to}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        )}

        <Link
          className="inline-flex min-h-11 items-center rounded-pill border border-border bg-white px-4 py-2 text-14 font-semibold text-text hover:bg-accent-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          to="/u/tunde-ade"
        >
          Build my Vouch
        </Link>
      </nav>
    </header>
  )
}
