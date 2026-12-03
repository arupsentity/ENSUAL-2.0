'use client'

import { useState } from 'react'
import { motion } from 'motion/react'
import { fmtMoney, fmtNum, OBJECTIVES, pct, planSummary, planToCsv, type Plan, type Overrides, type EffectiveAssumption } from '../../lib/planner'
import { Donut, FunnelBars, seriesColor } from './Charts'
import { Assumptions } from './Assumptions'
import { IllustrativeTag } from '../ui/Bits'
import { PlatformMark } from '../ui/PlatformMark'


function download(name: string, content: string, type: string) {
  const blob = new Blob([content], { type })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = name
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

const ease = [0.16, 1, 0.3, 1] as const

export function Dashboard({
  plan,
  ov,
  effective,
  onApply,
  onSubmit,
  version,
}: {
  plan: Plan
  ov: Overrides
  effective: EffectiveAssumption[]
  onApply: (o: Overrides) => void
  onSubmit: () => void
  version: number
}) {
  const [copied, setCopied] = useState(false)
  const c = plan.currency
  const t = plan.totals
  const objs = OBJECTIVES.filter((o) => plan.input.objectives.includes(o.id))
  const slug = (plan.input.company || 'plan').replace(/[^a-z0-9]+/gi, '-').toLowerCase()

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(planSummary(plan))
    } catch {
      const ta = document.createElement('textarea')
      ta.value = planSummary(plan)
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  const pdf = () => onSubmit()

  const tiles: [string, string, string?][] = [
    ['Monthly investment', fmtMoney(t.monthly, c)],
    ['Daily investment', fmtMoney(t.daily, c)],
    [`Total, ${plan.input.durationMonths} months`, fmtMoney(t.total, c)],
    ['Est. impressions / month', fmtNum(t.impressions)],
    ['Est. reach / month', fmtNum(t.reachDedup), `Deduplicated at ${ov.overlap}% overlap. Sum of platforms ${fmtNum(t.reachSum)}`],
    ['Est. clicks / month', fmtNum(t.clicks)],
    ['Est. conversions / month', t.conversions === null ? 'Not a goal' : fmtNum(t.conversions), t.conversions === null ? 'No conversion objective selected' : `Blended CVR ${t.blendedCvr?.toFixed(2)}%`],
    t.revenue !== null ? ['Scenario revenue / month', fmtMoney(t.revenue, c, true), `ROAS ${t.roas?.toFixed(2)} at AOV ${fmtMoney(plan.input.aov ?? 0, c)}`] : ['Blended CPM', fmtMoney(t.blendedCpm, c)],
  ]

  return (
    <div className="dark-surface bg-ink text-cream" id="plan">
      <div className="container-x py-20 md:py-28">
        {/* header */}
        <div className="flex flex-col justify-between gap-8 border-b border-line-dark pb-10 lg:flex-row lg:items-end">
          <div>
            <IllustrativeTag dark>Indicative media plan. Estimates, not guarantees</IllustrativeTag>
            <h2 className="mt-5 text-h2 font-medium">{plan.input.company || 'Your media plan'}</h2>
            <p className="mt-3 text-cream/60">
              {objs.map((o) => o.label).join(', ') || 'Balanced objectives'} · {plan.lines.length} platforms · {plan.input.durationMonths} months
            </p>
          </div>
          <div className="no-print flex flex-wrap gap-2">
            <button onClick={pdf} className="inline-flex items-center gap-2 border border-cream/25 px-4 py-2.5 text-sm transition-colors hover:bg-cream hover:text-ink">
              Download media plan
            </button>
            <button onClick={() => download(`ensual-media-plan-${slug}.csv`, planToCsv(plan), 'text/csv;charset=utf-8')} className="inline-flex items-center gap-2 border border-cream/25 px-4 py-2.5 text-sm transition-colors hover:bg-cream hover:text-ink">
              Export CSV
            </button>
            <button onClick={copy} className="inline-flex items-center gap-2 border border-cream/25 px-4 py-2.5 text-sm transition-colors hover:bg-cream hover:text-ink" aria-live="polite">
              {copied ? 'Copied' : 'Copy summary'}
            </button>
            <button onClick={onSubmit} className="inline-flex items-center gap-2 bg-cream px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-cream-2">
              Submit to Ensual
            </button>
          </div>
        </div>
        {plan.warnings.length > 0 && (
          <ul className="mt-8 space-y-2 border border-coffee/30 px-4 py-3 text-sm text-cream/75">
            {plan.warnings.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
        )}

        {/* tiles */}
        <motion.div key={version} className="mt-10 grid gap-px bg-line-dark sm:grid-cols-2 lg:grid-cols-4" initial={{ opacity: 0.4 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
          {tiles.map(([k, v, note]) => (
            <div key={k} className="bg-ink p-6">
              <p className="eyebrow text-[0.6rem] text-cream/45">{k}</p>
              <p className="mt-3 text-[clamp(1.6rem,2.4vw,2.3rem)] font-medium tracking-[-0.04em]">{v}</p>
              {note && <p className="mt-1 text-xs text-cream/45">{note}</p>}
            </div>
          ))}
        </motion.div>

        {/* allocation */}
        <section className="mt-20 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow text-cream/50">Budget allocation</p>
            <div className="mt-6 flex justify-center text-cream lg:justify-start">
              <Donut items={plan.lines.map((l) => ({ label: l.name, share: l.share }))} label={fmtMoney(t.monthly, c, true)} sub="PER MONTH" size={220} dark />
            </div>
            <p className="eyebrow mb-4 mt-12 text-cream/50">Funnel allocation</p>
            <FunnelBars funnel={plan.funnel} dark />
          </div>
          <div className="overflow-x-auto lg:col-span-8">
            <p className="eyebrow mb-6 text-cream/50">Platform breakdown and forecast, per month</p>
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="text-[0.62rem] uppercase tracking-[0.12em] text-cream/45">
                <tr>
                  {['Platform', 'Share', 'Budget', 'Daily', 'CPM', 'CPC', 'CTR', 'CVR', 'Impressions', 'Reach', 'Clicks', 'Conv.'].map((h) => (
                    <th key={h} className="py-2 pr-3 font-normal">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {plan.lines.map((l, i) => (
                  <tr key={l.id} className={`border-t border-line-dark ${l.belowMinimum ? 'text-cream/60' : ''}`}>
                    <td className="py-3 pr-3">
                      <span className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 shrink-0" style={{ background: seriesColor(i, true) }} />
                        <PlatformMark id={l.id} className="h-3.5 w-3.5" />
                        <span>{l.name}</span>
                      </span>
                    </td>
                    <td className="pr-3 font-mono text-xs">{pct(l.share)}</td>
                    <td className="pr-3 font-mono text-xs">{fmtMoney(l.monthly, c, true)}</td>
                    <td className="pr-3 font-mono text-xs">{fmtMoney(l.daily, c, true)}</td>
                    <td className="pr-3 font-mono text-xs">{fmtMoney(l.pick.cpm, c)}</td>
                    <td className="pr-3 font-mono text-xs">{fmtMoney(l.cpc, c)}</td>
                    <td className="pr-3 font-mono text-xs">{l.pick.ctr.toFixed(2)}%</td>
                    <td className="pr-3 font-mono text-xs">{l.conversions === null ? 'N/A' : `${l.pick.cvr.toFixed(2)}%`}</td>
                    <td className="pr-3 font-mono text-xs" title={`Range ${fmtNum(l.range.impressions[0])} to ${fmtNum(l.range.impressions[1])}`}>
                      {fmtNum(l.impressions)}
                    </td>
                    <td className="pr-3 font-mono text-xs">{fmtNum(l.reach)}</td>
                    <td className="pr-3 font-mono text-xs" title={`Range ${fmtNum(l.range.clicks[0])} to ${fmtNum(l.range.clicks[1])}`}>
                      {fmtNum(l.clicks)}
                    </td>
                    <td className="font-mono text-xs" title={l.range.conversions ? `Range ${fmtNum(l.range.conversions[0])} to ${fmtNum(l.range.conversions[1])}` : ''}>
                      {fmtNum(l.conversions)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-xs text-cream/45">
              Point estimates use the {ov.scenario} scenario. Hover a figure to see the full range from low to high assumptions. Reach per platform assumes the stated frequency and is not
              a guaranteed unique audience.
            </p>
          </div>
        </section>

        {/* architecture */}
        <section className="mt-24">
          <p className="eyebrow mb-8 text-cream/50">Recommended campaign architecture</p>
          <div className="grid gap-px bg-line-dark md:grid-cols-2 xl:grid-cols-3">
            {plan.lines.map((l) => (
              <motion.div key={l.id} className="bg-ink p-7" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }}>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-lg font-medium">
                    <PlatformMark id={l.id} className="h-4 w-4" /> {l.name}
                  </span>
                  <span className="font-mono text-xs text-cream/50">{fmtMoney(l.monthly, c, true)}</span>
                </div>
                <div className="mt-4 flex h-1.5 overflow-hidden bg-cream/10">
                  <div className="bg-cream/80" style={{ width: pct(l.stageSplit.upper) }} />
                  <div className="bg-cream/40" style={{ width: pct(l.stageSplit.mid) }} />
                  <div className="bg-coffee" style={{ width: pct(l.stageSplit.lower) }} />
                </div>
                <p className="mt-1 font-mono text-[0.6rem] text-cream/40">
                  Awareness {pct(l.stageSplit.upper)} · Consideration {pct(l.stageSplit.mid)} · Conversion {pct(l.stageSplit.lower)}
                </p>
                <ul className="mt-5 space-y-2 text-sm text-cream/75">
                  {l.structure.map((s) => (
                    <li key={s} className="flex gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rotate-45 bg-coffee" />
                      {s}
                    </li>
                  ))}
                </ul>
                <p className="eyebrow mt-6 text-[0.58rem] text-cream/40">Creative</p>
                <p className="mt-1 text-xs text-cream/60">{l.creative.join(' · ')}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* strategy */}
        <section className="mt-24 grid gap-12 md:grid-cols-2 xl:grid-cols-4">
          {(
            [
              ['Audience strategy', plan.audience],
              ['Measurement plan', plan.measurement],
              ['Testing recommendations', plan.testing],
              ['Strategic recommendations', plan.recommendations],
            ] as const
          ).map(([h, list]) => (
            <div key={h}>
              <p className="eyebrow mb-5 text-cream/50">{h}</p>
              <ul className="space-y-3 text-[0.92rem] leading-relaxed text-cream/75">
                {list.map((x) => (
                  <li key={x} className="border-t border-line-dark pt-3">
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* assumptions */}
        <section className="no-print mt-24 border border-line-dark p-6 md:p-10" id="assumptions">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-coffee">Assumptions engine</p>
              <h3 className="mt-3 text-h3 font-medium">Revise assumptions and regenerate.</h3>
            </div>
          </div>
          <Assumptions input={plan.input} ov={ov} effective={effective} onApply={onApply} />
          <div className="mt-10 border-t border-line-dark pt-6">
            <p className="eyebrow mb-3 text-[0.62rem] text-cream/50">Transparent calculations</p>
            <ul className="grid gap-1 font-mono text-xs text-cream/65 md:grid-cols-2">
              {plan.formulas.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  )
}
