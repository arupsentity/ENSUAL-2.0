'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { buildPlan, defaultInput, defaultOverrides, fmtMoney, fmtNum, OBJECTIVES, pct, type Overrides, type PlanInput } from '../lib/planner'
import { STEPS, StepAudience, StepBrief, StepBudget, StepBusiness, StepObjective, StepPlatforms, type StepProps } from '../components/planner/Steps'
import { AllocationBar, FunnelBars, seriesColor } from '../components/planner/Charts'

import { SubmitPlan } from '../components/planner/SubmitPlan'
import { PageHero } from '../components/ui/PageHero'
import { IllustrativeTag } from '../components/ui/Bits'
import { Button } from '../components/ui/Button'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const STORE = 'ensual-planner-v1'
const ease = [0.16, 1, 0.3, 1] as const

function load(): PlanInput {
  try {
    const raw = localStorage.getItem(STORE)
    if (raw) return { ...defaultInput(), ...JSON.parse(raw) }
  } catch {
    /* ignore */
  }
  return defaultInput()
}

function Summary({ plan, onGenerate, compact = false }: { plan: ReturnType<typeof buildPlan>; onGenerate: () => void; compact?: boolean }) {
  const c = plan.currency
  const t = plan.totals
  return (
    <div className="dark-surface bg-ink p-6 text-cream md:p-8">
      <div className="flex items-center justify-between">
        <p className="eyebrow text-[0.62rem] text-cream/50">Live investment summary</p>
        <IllustrativeTag dark>Indicative</IllustrativeTag>
      </div>
      <p className="mt-5 text-[clamp(2.2rem,3.4vw,3.2rem)] font-medium leading-none tracking-[-0.045em]">{fmtMoney(t.monthly, c)}</p>
      <p className="mt-2 text-sm text-cream/60">
        per month · {fmtMoney(t.daily, c)} per day · {fmtMoney(t.total, c, true)} over {plan.input.durationMonths} months
      </p>

      <div className="mt-8">
        <AllocationBar items={plan.lines.map((l) => ({ label: l.name, share: l.share }))} dark />
        <ul className="mt-4 space-y-1.5 text-sm">
          {plan.lines.length === 0 && <li className="text-cream/50">Select platforms to see the allocation.</li>}
          {plan.lines.map((l, i) => (
            <li key={l.id} className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2" style={{ background: seriesColor(i, true) }} />
                {l.name}
              </span>
              <span className="font-mono text-xs text-cream/70">
                {pct(l.share)} · {fmtMoney(l.monthly, c, true)}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {!compact && (
        <>
          <div className="mt-8 border-t border-line-dark pt-6">
            <p className="eyebrow mb-4 text-[0.6rem] text-cream/45">Funnel</p>
            <FunnelBars funnel={plan.funnel} dark />
          </div>
          <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-line-dark pt-6">
            {(
              [
                ['Impressions', fmtNum(t.impressions)],
                ['Clicks', fmtNum(t.clicks)],
                ['Conversions', t.conversions === null ? 'N/A' : fmtNum(t.conversions)],
              ] as const
            ).map(([k, v]) => (
              <div key={k}>
                <dt className="eyebrow text-[0.58rem] text-cream/45">{k}</dt>
                <dd className="mt-1 text-xl font-medium tracking-[-0.03em]">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-[0.7rem] text-cream/40">Monthly estimates from illustrative assumptions. Not guaranteed.</p>
        </>
      )}
      <Button variant="light" className="mt-8 w-full" onClick={onGenerate} arrow>
        Generate My Media Plan
      </Button>
    </div>
  )
}

export default function MediaPlanner() {
  const reduced = usePrefersReducedMotion()
  const [input, setInput] = useState<PlanInput>(defaultInput)
  const [ov, setOv] = useState<Overrides>(defaultOverrides)
  const [step, setStep] = useState(0)
  const [dir, setDir] = useState(1)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitOpen, setSubmitOpen] = useState(false)
  const [sheet, setSheet] = useState(false)
  const panel = useRef<HTMLDivElement>(null)

  // Restore saved answers after hydration so the server and client render the same first frame.
  const restored = useRef(false)
  useEffect(() => {
    setInput(load())
    restored.current = true
  }, [])

  useEffect(() => {
    if (!restored.current) return
    try {
      localStorage.setItem(STORE, JSON.stringify(input))
    } catch {
      /* storage unavailable */
    }
  }, [input])

  // monetary overrides are stored in plan currency, so clear them when the currency changes
  const prevCurrency = useRef(input.currency)
  useEffect(() => {
    if (prevCurrency.current === input.currency) return
    prevCurrency.current = input.currency
    setOv((o) => ({ ...o, platforms: Object.fromEntries(Object.entries(o.platforms).map(([k, v]) => [k, { ...v, cpm: undefined }])) }))
  }, [input.currency])

  const set: StepProps['set'] = useCallback((k, v) => setInput((x) => ({ ...x, [k]: v })), [])
  const plan = useMemo(() => buildPlan(input, ov), [input, ov])


  const checkStep = (s: number) => {
    const e: Record<string, string> = {}
    if (s === 1 && !input.objectives.length) e.objectives = 'Select at least one objective.'
    if (s === 2 && !input.platforms.length) e.platforms = 'Select at least one platform.'
    if (s === 3 && !(input.monthlyBudget > 0)) e.budget = 'Enter a budget greater than zero.'
    return e
  }
  const go = (n: number) => {
    if (n > step) {
      for (let s = step; s < n; s++) {
        const e = checkStep(s)
        if (Object.keys(e).length) {
          setErrors(e)
          setStep(s)
          return
        }
      }
    }
    setErrors({})
    setDir(n > step ? 1 : -1)
    setStep(n)
    if (window.innerWidth < 1024) panel.current?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
  }
  const generate = () => {
    for (let s = 0; s < 6; s++) {
      const e = checkStep(s)
      if (Object.keys(e).length) {
        setErrors(e)
        setStep(s)
        setSheet(false)
        panel.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    setErrors({})
    setSheet(false)
    setSubmitOpen(true)
  }

  const props: StepProps = { input, set, ov, errors }
  const views = [StepBusiness, StepObjective, StepPlatforms, StepBudget, StepAudience, StepBrief]
  const titles = ['Tell us about the business.', 'What should the media achieve?', 'Where should we invest?', 'How much, and for how long?', 'Who are we trying to reach?', 'Anything else we should know?', 'Ready to generate.']
  const View = views[step]

  return (
    <>
      <PageHero
        title="Build a media plan before you spend the budget."
        accent="before you spend the budget."
        shapes={['rupee', 'pie', 'funnel', 'bars']}
        intro="Tell us about the business, the objective, the platforms you are considering and the investment. The planner turns it into an indicative plan with budget split, funnel and campaign structure that you can download as a PDF."
      />

      <section className="container-x grid gap-10 pb-24 pt-14 md:pt-20 lg:grid-cols-12" aria-label="Planner">
        {/* LEFT: inputs */}
        <div ref={panel} className="scroll-mt-24 lg:col-span-7">
          <nav aria-label="Planner steps" className="mb-10">
            <ol className="flex gap-1">
              {STEPS.map((s, i) => (
                <li key={s} className="flex-1">
                  <button
                    type="button"
                    onClick={() => (i === 6 ? generate() : go(i))}
                    aria-current={i === step ? 'step' : undefined}
                    className="group block w-full text-left"
                  >
                    <span className={`block h-0.5 transition-colors duration-500 ${i <= step ? 'bg-coffee' : 'bg-ink/12'}`} />
                    <span className={`mt-2 block font-mono text-[0.62rem] ${i === step ? 'text-ink' : 'text-muted group-hover:text-ink'}`}>
                      <span className="hidden xl:inline">{s}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </nav>

          <div className="min-h-[28rem]">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.div
                key={step}
                custom={dir}
                initial={{ opacity: 0, x: reduced ? 0 : dir * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: reduced ? 0 : dir * -40 }}
                transition={{ duration: 0.45, ease }}
              >
                <p className="font-mono text-xs text-coffee">{STEPS[step]}</p>
                <h2 className="mb-10 mt-3 text-h3 font-medium">{titles[step]}</h2>
                {View ? (
                  <View {...props} />
                ) : (
                  <div className="space-y-6">
                    <dl className="grid gap-px bg-line sm:grid-cols-2">
                      {(
                        [
                          ['Business', [input.company || 'Unnamed business', input.product].filter(Boolean).join(', ')],
                          ['Objectives', OBJECTIVES.filter((o) => input.objectives.includes(o.id)).map((o) => o.label).join(', ') || 'None selected'],
                          ['Platforms', plan.lines.map((l) => l.name).join(', ') || 'None selected'],
                          ['Budget', `${fmtMoney(input.monthlyBudget, plan.currency)} per month for ${input.durationMonths} months`],
                          ['Audience', `${input.audienceType}, ${input.ageGroup}`],
                          ['Assets', `Creative ${input.creative}, landing page ${input.landingPage}`],
                        ] as const
                      ).map(([k, v]) => (
                        <div key={k} className="bg-cream p-5">
                          <dt className="eyebrow text-[0.6rem] text-muted">{k}</dt>
                          <dd className="mt-2">{v}</dd>
                        </div>
                      ))}
                    </dl>
                    <Button onClick={generate} arrow className="w-full sm:w-auto">
                      Generate My Media Plan
                    </Button>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-12 flex items-center justify-between border-t border-line pt-6">
            <button type="button" onClick={() => go(Math.max(0, step - 1))} disabled={step === 0} className="inline-flex items-center gap-2 py-2 text-sm disabled:opacity-30">
              Back
            </button>
            {step < 6 ? (
              <Button type="button" onClick={() => go(step + 1)} className="!py-3">
                <span className="inline-flex items-center gap-2">
                  Continue
                </span>
              </Button>
            ) : (
              <span />
            )}
          </div>
        </div>

        {/* RIGHT: live summary (desktop) */}
        <aside className="hidden lg:col-span-5 lg:block" aria-label="Live investment summary">
          <div className="sticky top-24">
            <Summary plan={plan} onGenerate={generate} />
          </div>
        </aside>
      </section>

      {/* mobile summary bar */}
      <div className="no-print fixed inset-x-0 bottom-0 z-30 lg:hidden">
        <AnimatePresence>
          {sheet && (
            <motion.div className="max-h-[75vh] overflow-y-auto" initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ duration: 0.45, ease }}>
              <Summary plan={plan} onGenerate={generate} compact />
            </motion.div>
          )}
        </AnimatePresence>
        <button
          type="button"
          onClick={() => setSheet((s) => !s)}
          aria-expanded={sheet}
          className="flex w-full items-center justify-between border-t border-line-dark bg-ink px-5 py-4 text-cream"
        >
          <span className="text-left">
            <span className="block font-mono text-[0.6rem] uppercase tracking-[0.14em] text-cream/50">Monthly plan</span>
            <span className="text-lg font-medium">{fmtMoney(plan.totals.monthly, plan.currency)}</span>
          </span>
          <span className="flex items-center gap-2 text-sm text-cream/70">
            {plan.lines.length} platforms
            <span aria-hidden>{sheet ? 'Hide' : 'Show'}</span>
          </span>
        </button>
      </div>

      <div className="h-20 lg:hidden" aria-hidden />
      <AnimatePresence>{submitOpen && <SubmitPlan plan={plan} onClose={() => setSubmitOpen(false)} />}</AnimatePresence>
    </>
  )
}
