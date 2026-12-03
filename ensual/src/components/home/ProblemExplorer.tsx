'use client'

import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from '../../lib/router'
import type { Problem } from '../../data/home'

/**
 * Accessible tab interface (WAI-ARIA tabs pattern, arrow-key navigation).
 * All panels are server rendered in the HTML so crawlers and no-JS readers get
 * every problem. Only the selected one is shown once JS runs.
 */
export function ProblemExplorer({ problems }: { problems: Problem[] }) {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const base = useId()

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const n = problems.length
    let next = -1
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (i + 1) % n
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (i - 1 + n) % n
    if (e.key === 'Home') next = 0
    if (e.key === 'End') next = n - 1
    if (next >= 0) {
      e.preventDefault()
      setActive(next)
      tabs.current[next]?.focus()
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      <div role="tablist" aria-label="Common growth problems" aria-orientation="vertical" className="flex gap-2 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:overflow-visible lg:pb-0">
        {problems.map((p, i) => (
          <button
            key={p.id}
            ref={(el) => {
              tabs.current[i] = el
            }}
            role="tab"
            id={`${base}-tab-${i}`}
            aria-selected={active === i}
            aria-controls={`${base}-panel-${i}`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKey(e, i)}
            className="problem-tab shrink-0 border border-line px-5 py-4 text-left font-heading text-[1.15rem] leading-snug transition-colors hover:border-ink lg:text-[1.3rem]"
          >
            {p.tab}
          </button>
        ))}
      </div>

      <div className="lg:col-span-8">
        {problems.map((p, i) => (
          <div
            key={p.id}
            role="tabpanel"
            id={`${base}-panel-${i}`}
            aria-labelledby={`${base}-tab-${i}`}
            hidden={active !== i}
            tabIndex={0}
            className="problem-panel-enter bg-cream-3 p-6 outline-offset-4 md:p-10"
          >
            <p className="font-heading text-[1.7rem] leading-tight md:text-[2.2rem]">{p.symptom}</p>
            <dl className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
              <div>
                <dt className="eyebrow text-muted">Why it happens</dt>
                <dd className="mt-2 text-ink/80">{p.why}</dd>
              </div>
              <div>
                <dt className="eyebrow text-muted">What it costs you</dt>
                <dd className="mt-2 text-ink/80">{p.cost}</dd>
              </div>
              <div>
                <dt className="eyebrow text-muted">What needs to change</dt>
                <dd className="mt-2 text-ink/80">{p.change}</dd>
              </div>
              <div>
                <dt className="eyebrow text-ember-deep">How Ensual helps</dt>
                <dd className="mt-2 text-ink">{p.help}</dd>
              </div>
            </dl>
            <div className="mt-10 border-t border-line pt-8">
              <p className="eyebrow text-muted">What the engagement involves</p>
              <ol className="mt-4 grid gap-3 sm:grid-cols-2">
                {p.engagement.map((step, n) => (
                  <li key={step} className="flex gap-3">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink text-[0.75rem] text-cream">{n + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
                {p.services.map((s) => (
                  <Link key={s.to} to={s.to} className="inline-flex items-center gap-1.5 font-mono text-[0.95rem] link-underline">
                    {s.label}
                    <ArrowUpRight aria-hidden size={16} />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
