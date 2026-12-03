'use client'

import { useEffect, useState } from 'react'
import { defaultOverrides, getCurrency, type Overrides, type PlanInput, type EffectiveAssumption } from '../../lib/planner'
import { CURRENCIES, type Range } from '../../lib/benchmarks'
import { Button } from '../ui/Button'

type Row = { cpm: Range; ctr: Range; cvr: Range; frequency: number; share?: number }

/**
 * Editable assumptions engine. Edits are drafted locally and applied with
 * one action so the plan regenerates deliberately, not on every keystroke.
 */
export function Assumptions({
  input,
  ov,
  effective,
  onApply,
}: {
  input: PlanInput
  ov: Overrides
  effective: EffectiveAssumption[]
  onApply: (o: Overrides) => void
}) {
  const selected = effective.filter((e) => input.platforms.includes(e.id))
  const build = () =>
    Object.fromEntries(selected.map((e) => [e.id, { cpm: e.cpm, ctr: e.ctr, cvr: e.cvr, frequency: e.frequency, share: ov.platforms[e.id]?.share } as Row]))
  const [rows, setRows] = useState<Record<string, Row>>(build)
  const [overlap, setOverlap] = useState(ov.overlap)
  const [scenario, setScenario] = useState(ov.scenario)
  const [fx, setFx] = useState(getCurrency(input.currency, ov).perUsd)
  const [dirty, setDirty] = useState(false)

  // resync when the underlying plan inputs change
  useEffect(() => {
    setRows(build())
    setOverlap(ov.overlap)
    setScenario(ov.scenario)
    setFx(getCurrency(input.currency, ov).perUsd)
    setDirty(false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [input.platforms.join(), input.market, input.industry, input.currency, ov])

  const edit = (id: string, key: keyof Row, idx: number | null, v: number | undefined) => {
    setDirty(true)
    setRows((r) => {
      const row = { ...r[id] }
      if (idx === null) (row as Record<string, unknown>)[key] = v
      else {
        const arr = [...(row[key] as Range)] as Range
        arr[idx] = v ?? 0
        ;(row as Record<string, unknown>)[key] = arr
      }
      return { ...r, [id]: row }
    })
  }

  const apply = () => {
    const platforms: Overrides['platforms'] = {}
    for (const e of selected) {
      const r = rows[e.id]
      const fix = (x: Range): Range => [Math.max(0.0001, Math.min(x[0], x[1])), Math.max(0.0001, Math.max(x[0], x[1]))]
      platforms[e.id] = {
        cpm: fix(r.cpm),
        ctr: fix(r.ctr),
        cvr: fix(r.cvr),
        frequency: Math.max(1, r.frequency || 1),
        ...(r.share !== undefined && !isNaN(r.share) ? { share: Math.max(0, Math.min(100, r.share)) } : {}),
      }
    }
    onApply({ platforms, overlap: Math.max(0, Math.min(90, overlap)), scenario, fx: { ...ov.fx, [input.currency]: fx > 0 ? fx : getCurrency(input.currency).perUsd } })
    setDirty(false)
  }

  const num = (v: number, on: (n: number) => void, step = 0.01, label: string) => (
    <input
      type="number"
      step={step}
      min={0}
      value={Number.isFinite(v) ? +v.toFixed(4) : ''}
      onChange={(e) => on(e.target.value === '' ? NaN : +e.target.value)}
      aria-label={label}
      className="w-full min-w-[4.5rem] border-b border-cream/20 bg-transparent py-1 font-mono text-xs outline-none focus:border-cream"
    />
  )
  const c = getCurrency(input.currency, ov)

  return (
    <div>
      <div className="mb-8 grid gap-6 md:grid-cols-4">
        <div>
          <p className="eyebrow mb-2 text-[0.62rem] text-cream/50">Scenario</p>
          <div className="flex border border-cream/20 p-0.5">
            {(['conservative', 'base', 'optimistic'] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => {
                  setScenario(s)
                  setDirty(true)
                }}
                className={`flex-1 px-2 py-1.5 text-xs capitalize ${scenario === s ? 'bg-cream text-ink' : 'text-cream/70'}`}
                aria-pressed={scenario === s}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
        <label className="block">
          <span className="eyebrow mb-2 block text-[0.62rem] text-cream/50">Cross platform overlap %</span>
          {num(overlap, (n) => (setOverlap(n), setDirty(true)), 1, 'Audience overlap percent')}
        </label>
        <label className="block">
          <span className="eyebrow mb-2 block text-[0.62rem] text-cream/50">{c.code} per 1 USD</span>
          {num(fx, (n) => (setFx(n), setDirty(true)), 0.01, 'Exchange rate')}
        </label>
        <div className="flex items-end gap-2">
          <Button type="button" variant="light" onClick={apply} disabled={!dirty} className="!py-2.5 !text-sm">
            Apply and regenerate
          </Button>
          <button type="button" onClick={() => onApply({ ...defaultOverrides(), fx: {} })} className="p-2.5 text-cream/60 hover:text-cream" aria-label="Reset all assumptions" title="Reset all assumptions">
            Reset
          </button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[820px] text-left text-sm">
          <thead className="text-[0.65rem] uppercase tracking-[0.12em] text-cream/45">
            <tr>
              <th className="py-2 pr-3 font-normal">Platform</th>
              <th className="py-2 pr-3 font-normal" colSpan={2}>
                CPM {c.code} low / high
              </th>
              <th className="py-2 pr-3 font-normal" colSpan={2}>
                CTR % low / high
              </th>
              <th className="py-2 pr-3 font-normal" colSpan={2}>
                CVR % low / high
              </th>
              <th className="py-2 pr-3 font-normal">Frequency</th>
              <th className="py-2 font-normal">Fixed share %</th>
            </tr>
          </thead>
          <tbody>
            {selected.map((e) => {
              const r = rows[e.id]
              if (!r) return null
              return (
                <tr key={e.id} className="border-t border-line-dark">
                  <td className="py-2 pr-3">{e.name}</td>
                  <td className="pr-2">{num(r.cpm[0], (n) => edit(e.id, 'cpm', 0, n), 0.01, `${e.name} CPM low`)}</td>
                  <td className="pr-3">{num(r.cpm[1], (n) => edit(e.id, 'cpm', 1, n), 0.01, `${e.name} CPM high`)}</td>
                  <td className="pr-2">{num(r.ctr[0], (n) => edit(e.id, 'ctr', 0, n), 0.01, `${e.name} CTR low`)}</td>
                  <td className="pr-3">{num(r.ctr[1], (n) => edit(e.id, 'ctr', 1, n), 0.01, `${e.name} CTR high`)}</td>
                  <td className="pr-2">{num(r.cvr[0], (n) => edit(e.id, 'cvr', 0, n), 0.01, `${e.name} CVR low`)}</td>
                  <td className="pr-3">{num(r.cvr[1], (n) => edit(e.id, 'cvr', 1, n), 0.01, `${e.name} CVR high`)}</td>
                  <td className="pr-3">{num(r.frequency, (n) => edit(e.id, 'frequency', null, n), 0.1, `${e.name} frequency`)}</td>
                  <td>
                    <input
                      type="number"
                      min={0}
                      max={100}
                      placeholder="Auto"
                      value={r.share ?? ''}
                      onChange={(ev) => edit(e.id, 'share', null, ev.target.value === '' ? undefined : +ev.target.value)}
                      aria-label={`${e.name} fixed share`}
                      className="w-full min-w-[4.5rem] border-b border-cream/20 bg-transparent py-1 font-mono text-xs outline-none placeholder:text-cream/30 focus:border-cream"
                    />
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-xs leading-relaxed text-cream/50">
        Defaults are illustrative planning ranges adjusted for {input.market === 'GL' ? 'multiple markets' : 'the selected market'} and industry. They are not verified benchmarks. Replace them
        with your account history or platform forecasts for decisions. Exchange rates are illustrative. Conservative uses high CPM and low rates. Optimistic does the reverse, and base
        uses the midpoint.
      </p>
      <p className="mt-2 font-mono text-[0.65rem] text-cream/35">Supported currencies: {CURRENCIES.map((x) => x.code).join(', ')}</p>
    </div>
  )
}
