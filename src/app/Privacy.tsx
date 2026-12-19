import { useState } from 'react'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteNav } from '@/components/SiteNav'
import { privacyContact, privacyNote, privacyRows } from '@/lib/privacyContent'

type View = 'demo' | 'production'

const views: Array<{ id: View; label: string }> = [
  { id: 'demo', label: 'In this demo' },
  { id: 'production', label: 'In production (planned)' },
]

export default function Privacy() {
  // Mobile shows one column at a time through a segmented control. Desktop shows both side by side.
  const [view, setView] = useState<View>('demo')

  return (
    <div className="bg-background text-text">
      <SiteNav showLinks={false} />
      <main className="mx-auto max-w-content px-4 pb-16 pt-32 sm:px-6">
        <h1 className="font-display text-40 font-bold tracking-[-0.02em]">Privacy</h1>
        <p className="mt-4 max-w-2xl rounded-card border border-warning/30 bg-warning/10 p-4 text-14 text-text">
          {privacyNote}
        </p>

        <div
          role="tablist"
          aria-label="Choose what to read"
          className="mt-8 grid grid-cols-2 gap-1 rounded-pill border border-border bg-white p-1 lg:hidden"
        >
          {views.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={view === item.id}
              onClick={() => setView(item.id)}
              className={`min-h-11 rounded-pill px-2 text-14 font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                view === item.id ? 'bg-accent text-white' : 'text-muted'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="mt-8 hidden grid-cols-[160px_1fr_1fr] gap-6 px-6 text-14 font-semibold lg:grid">
          <span className="sr-only">Topic</span>
          <span>In this demo</span>
          <span>In production (planned)</span>
        </div>

        <ul className="mt-4 space-y-4 lg:mt-2">
          {privacyRows.map((row) => (
            <li
              key={row.topic}
              className="grid gap-4 rounded-card border border-border bg-white p-6 shadow-subtle lg:grid-cols-[160px_1fr_1fr] lg:gap-6"
            >
              <h2 className="text-20 font-semibold tracking-[-0.02em]">{row.topic}</h2>
              <p className={`text-14 text-muted ${view === 'demo' ? '' : 'hidden'} lg:block`}>
                <span className="mb-1 block text-12 font-medium text-text lg:hidden">In this demo</span>
                {row.demo}
              </p>
              <p className={`text-14 text-muted ${view === 'production' ? '' : 'hidden'} lg:block`}>
                <span className="mb-1 block text-12 font-medium text-text lg:hidden">In production (planned)</span>
                {row.production}
              </p>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-14 text-muted">Contact: {privacyContact}</p>
      </main>
      <SiteFooter />
    </div>
  )
}
