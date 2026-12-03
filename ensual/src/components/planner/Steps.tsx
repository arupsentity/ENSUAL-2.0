'use client'

import type { ReactNode } from 'react'
import { INDUSTRIES, MARKETS, CURRENCIES, PLANNER_GROUPS } from '../../lib/benchmarks'
import { OBJECTIVES, DAYS_PER_MONTH, getCurrency, fmtMoney, type PlanInput, type Overrides } from '../../lib/planner'
import { PLATFORMS } from '../../data/platforms'
import { Field } from '../ui/Field'

type Set = <K extends keyof PlanInput>(k: K, v: PlanInput[K]) => void
export interface StepProps {
  input: PlanInput
  set: Set
  ov: Overrides
  errors: Record<string, string>
}

const BUSINESS_TYPES = ['D2C brand', 'Marketplace seller', 'Retail and omnichannel', 'B2B company', 'App or platform', 'Services business', 'Other']
const AGE = ['18-24', '18-34', '25-44', '35-54', '45+', 'All adults']
const AUDIENCE = ['Consumers', 'Premium consumers', 'Young urban consumers', 'Parents and families', 'Business decision makers', 'SMB owners', 'Developers and technical buyers']
const DEMOGRAPHICS = ['All', 'Young adults (18-24)', 'Millennials (25-40)', 'Gen X (41-55)', 'Seniors (55+)', 'Women', 'Men', 'Parents and families', 'Professionals', 'Business owners', 'Students']
const GEOGRAPHICS = [
  'Pan India', 'Metro cities', 'Tier 1 cities', 'Tier 2 and Tier 3 cities', 'Maharashtra', 'Karnataka', 'Tamil Nadu', 'Kerala', 'Delhi NCR', 'West Bengal', 'Telangana',
  'Gujarat', 'Rajasthan', 'Uttar Pradesh', 'Madhya Pradesh', 'Punjab', 'Haryana', 'Bihar', 'Odisha', 'Andhra Pradesh', 'Karnataka Bengaluru', 'Tamil Nadu Chennai',
  'North India', 'South India', 'West India', 'East India', 'India', 'United States', 'United Kingdom', 'United Arab Emirates', 'Singapore', 'Global',
]

export const STEPS = ['Business', 'Objective', 'Platforms', 'Budget', 'Audience', 'Brief', 'Generate'] as const

function Choice({ on, onClick, children, className = '' }: { on: boolean; onClick: () => void; children: ReactNode; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={`relative border px-4 py-3 text-left text-sm transition-all duration-300 ${on ? 'border-ink bg-ink text-cream' : 'border-ink/15 hover:border-ink/50'} ${className}`}
    >
      {children}
      {on && <span aria-hidden className="choice-indicator absolute right-3 top-3" />}
    </button>
  )
}

export function StepBusiness({ input, set, errors }: StepProps) {
  return (
    <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
      <Field id="pl-company" label="Company name" optional>
        <input id="pl-company" className="field" value={input.company} onChange={(e) => set('company', e.target.value)} autoComplete="organization" />
      </Field>
      <Field id="pl-website" label="Website" optional>
        <input id="pl-website" className="field" placeholder="company.com" value={input.website} onChange={(e) => set('website', e.target.value)} />
      </Field>
      <Field id="pl-industry" label="Industry">
        <select id="pl-industry" className="field" value={input.industry} onChange={(e) => set('industry', e.target.value)}>
          {INDUSTRIES.map((i) => (
            <option key={i.id} value={i.id}>
              {i.name}
            </option>
          ))}
        </select>
      </Field>
      <Field id="pl-type" label="Business type">
        <select id="pl-type" className="field" value={input.businessType} onChange={(e) => set('businessType', e.target.value)}>
          {BUSINESS_TYPES.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </select>
      </Field>
      <Field id="pl-market" label="Primary market" hint="Sets cost assumptions and platform availability">
        <select id="pl-market" className="field" value={input.market} onChange={(e) => set('market', e.target.value)}>
          {MARKETS.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name}
            </option>
          ))}
        </select>
      </Field>
      <Field id="pl-geo" label="Target geography (geographics)">
        <select id="pl-geo" className="field" value={input.geography} onChange={(e) => set('geography', e.target.value)}>
          {GEOGRAPHICS.map((g) => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
      </Field>
      <Field id="pl-product" label="Product or service" className="sm:col-span-2" error={errors.product}>
        <input id="pl-product" className="field" placeholder="For example premium furniture and decor" value={input.product} onChange={(e) => set('product', e.target.value)} />
      </Field>
      <Field id="pl-aov" label={`Average order value (${input.currency})`} optional hint="Enables revenue and ROAS estimates">
        <input id="pl-aov" className="field" type="number" min={0} inputMode="decimal" value={input.aov ?? ''} onChange={(e) => set('aov', e.target.value === '' ? undefined : Math.max(0, +e.target.value))} />
      </Field>
      <Field id="pl-rev" label={`Monthly revenue (${input.currency})`} optional hint="Used for context only">
        <input id="pl-rev" className="field" type="number" min={0} inputMode="decimal" value={input.monthlyRevenue ?? ''} onChange={(e) => set('monthlyRevenue', e.target.value === '' ? undefined : Math.max(0, +e.target.value))} />
      </Field>
    </div>
  )
}

export function StepObjective({ input, set, errors }: StepProps) {
  const toggle = (id: (typeof OBJECTIVES)[number]['id']) =>
    set('objectives', input.objectives.includes(id) ? input.objectives.filter((o) => o !== id) : [...input.objectives, id])
  return (
    <div>
      <p className="mb-5 text-sm text-ink/60">Select all that apply. The mix sets your funnel allocation.</p>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {OBJECTIVES.map((o) => (
          <Choice key={o.id} on={input.objectives.includes(o.id)} onClick={() => toggle(o.id)} className="min-h-[4.5rem]">
            {o.label}
          </Choice>
        ))}
      </div>
      {errors.objectives && (
        <p role="alert" className="mt-3 text-sm text-[#9b2c1c]">
          {errors.objectives}
        </p>
      )}
    </div>
  )
}

export function StepPlatforms({ input, set, errors }: StepProps) {
  const market = input.market
  const restricted: Record<string, string[]> = { flipkart: ['IN'], myntra: ['IN'], blinkit: ['IN'], zepto: ['IN'], instamart: ['IN'], walmart: ['US'] }
  const toggle = (id: string) => set('platforms', input.platforms.includes(id) ? input.platforms.filter((x) => x !== id) : [...input.platforms, id])
  return (
    <div className="space-y-5">
      <Field id="pl-platforms" label="Platforms" error={errors.platforms} hint="Open a category and choose the channels you want included in the plan.">
        <details className="planner-platform-dropdown">
          <summary>
            <span>{input.platforms.length ? `${input.platforms.length} platforms selected` : 'Choose platforms'}</span>
            <span className="planner-dropdown-chevron" aria-hidden="true" />
          </summary>
          <div className="planner-platform-menu">
            {PLANNER_GROUPS.map((g) => (
              <fieldset key={g.label} className="planner-platform-group">
                <legend>{g.label}</legend>
                <div className="planner-platform-options">
                  {g.ids.map((id) => {
                    const na = restricted[id] && !restricted[id].includes(market) && market !== 'GL'
                    const checked = input.platforms.includes(id)
                    return (
                      <label key={id} className={`planner-platform-option ${checked ? 'is-selected' : ''} ${na ? 'is-unavailable' : ''}`}>
                        <input type="checkbox" checked={checked} disabled={!!na} onChange={() => toggle(id)} />
                        <span>{PLATFORMS[id]?.name ?? id}{na ? ' · Not available in selected market' : ''}</span>
                      </label>
                    )
                  })}
                </div>
              </fieldset>
            ))}
          </div>
        </details>
      </Field>
      <div className="planner-selected-platforms" aria-live="polite">
        {input.platforms.length ? input.platforms.map((id) => (
          <button type="button" key={id} onClick={() => toggle(id)} aria-label={`Remove ${PLATFORMS[id]?.name ?? id}`}>
            {PLATFORMS[id]?.name ?? id}<span aria-hidden="true">×</span>
          </button>
        )) : <span>No platforms selected yet.</span>}
      </div>
      <p className="text-xs text-ink/45">Choose only channels that fit the audience, market and available budget. You can change this selection at any time.</p>
    </div>
  )
}

const MIN_USD = 100
const MAX_USD = 1_000_000
const nice = (n: number) => {
  if (n <= 0) return 0
  const p = Math.pow(10, Math.floor(Math.log10(n)) - 1)
  return Math.round(n / p) * p
}

export function StepBudget({ input, set, ov, errors }: StepProps) {
  const cur = getCurrency(input.currency, ov)
  const min = MIN_USD * cur.perUsd
  const max = MAX_USD * cur.perUsd
  const toSlider = (v: number) => Math.round((Math.log(Math.max(min, Math.min(max, v)) / min) / Math.log(max / min)) * 1000)
  const fromSlider = (s: number) => nice(min * Math.pow(max / min, s / 1000))
  const monthly = input.monthlyBudget
  const shown = input.budgetMode === 'daily' ? Math.round(monthly / DAYS_PER_MONTH) : monthly
  const sv = toSlider(monthly)
  const setShown = (v: number) => set('monthlyBudget', input.budgetMode === 'daily' ? Math.round(v * DAYS_PER_MONTH) : v)
  const changeCurrency = (code: string) => {
    const next = getCurrency(code, ov)
    set('monthlyBudget', nice((monthly / cur.perUsd) * next.perUsd))
    if (input.aov) set('aov', Math.round((input.aov / cur.perUsd) * next.perUsd))
    set('currency', code)
  }
  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="inline-flex border border-ink/15 p-1" role="radiogroup" aria-label="Budget type">
          {(['monthly', 'daily'] as const).map((m) => (
            <button
              key={m}
              type="button"
              role="radio"
              aria-checked={input.budgetMode === m}
              onClick={() => set('budgetMode', m)}
              className={`px-5 py-2 text-sm capitalize transition-colors ${input.budgetMode === m ? 'bg-ink text-cream' : ''}`}
            >
              {m} budget
            </button>
          ))}
        </div>
        <Field id="pl-currency" label="Currency" className="w-40">
          <select id="pl-currency" className="field" value={input.currency} onChange={(e) => changeCurrency(e.target.value)}>
            {CURRENCIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.code}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div>
        <label htmlFor="pl-budget" className="eyebrow text-[0.65rem] text-muted">
          {input.budgetMode === 'daily' ? 'Daily' : 'Monthly'} budget ({cur.code})
        </label>
        <div className="mt-2 flex items-baseline gap-3 border-b border-ink/25 focus-within:border-ink">
          <span className="text-3xl text-ink/40">{cur.symbol.trim()}</span>
          <input
            id="pl-budget"
            type="number"
            min={0}
            inputMode="numeric"
            value={shown || ''}
            onChange={(e) => setShown(Math.max(0, +e.target.value))}
            className="w-full bg-transparent py-2 text-[clamp(2.2rem,5vw,3.6rem)] font-medium tracking-[-0.04em] outline-none"
            aria-describedby="pl-budget-hint"
            aria-invalid={errors.budget ? true : undefined}
          />
        </div>
        <input
          type="range"
          min={0}
          max={1000}
          value={sv}
          onChange={(e) => set('monthlyBudget', fromSlider(+e.target.value))}
          aria-label="Monthly budget slider"
          aria-valuetext={fmtMoney(monthly, cur)}
          className="range mt-8"
          style={{ ['--fill' as string]: `${sv / 10}%` }}
        />
        <div className="mt-2 flex justify-between font-mono text-[0.7rem] text-muted">
          <span>{fmtMoney(min, cur, true)}</span>
          <span>{fmtMoney(max, cur, true)} / month</span>
        </div>
        <p id="pl-budget-hint" className="mt-4 text-sm text-ink/60">
          {input.budgetMode === 'daily' ? `Equals ${fmtMoney(monthly, cur)} per month` : `Equals ${fmtMoney(monthly / DAYS_PER_MONTH, cur)} per day`} at {DAYS_PER_MONTH} days per month.
        </p>
        {errors.budget && (
          <p role="alert" className="mt-2 text-sm text-[#9b2c1c]">
            {errors.budget}
          </p>
        )}
      </div>

      <div>
        <p className="eyebrow mb-3 text-[0.65rem] text-muted">Campaign duration</p>
        <div className="flex flex-wrap gap-2">
          {[1, 2, 3, 6, 9, 12].map((m) => (
            <Choice key={m} on={input.durationMonths === m} onClick={() => set('durationMonths', m)}>
              {m} {m === 1 ? 'month' : 'months'}
            </Choice>
          ))}
        </div>
        <p className="mt-4 text-sm text-ink/60">Total investment {fmtMoney(monthly * input.durationMonths, cur)}.</p>
      </div>
    </div>
  )
}

export function StepAudience({ input, set }: StepProps) {
  return (
    <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
      <Field id="pl-age" label="Target age group">
        <select id="pl-age" className="field" value={input.ageGroup} onChange={(e) => set('ageGroup', e.target.value)}>
          {AGE.map((a) => (
            <option key={a}>{a}</option>
          ))}
        </select>
      </Field>
      <Field id="pl-gender" label="Gender" optional>
        <select id="pl-gender" className="field" value={input.gender} onChange={(e) => set('gender', e.target.value)}>
          {['All', 'Women', 'Men'].map((a) => (
            <option key={a}>{a}</option>
          ))}
        </select>
      </Field>
      <Field id="pl-loc" label="Target location (geographics)">
        <select id="pl-loc" className="field" value={input.location || 'Pan India'} onChange={(e) => set('location', e.target.value)}>
          {GEOGRAPHICS.map((g) => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
      </Field>
      <Field id="pl-aud" label="Audience type (demographics)">
        <select id="pl-aud" className="field" value={input.audienceType} onChange={(e) => set('audienceType', e.target.value)}>
          {[...AUDIENCE, ...DEMOGRAPHICS].map((a) => (
            <option key={a} value={a}>{a}</option>
          ))}
        </select>
      </Field>
      <div className="sm:col-span-2">
        <p className="eyebrow mb-3 text-[0.65rem] text-muted">Existing customer base</p>
        <div className="flex flex-wrap gap-2">
          {(
            [
              ['yes', 'Yes, a large base'],
              ['some', 'Some customers'],
              ['no', 'Not yet'],
            ] as const
          ).map(([v, l]) => (
            <Choice key={v} on={input.existingCustomers === v} onClick={() => set('existingCustomers', v)}>
              {l}
            </Choice>
          ))}
        </div>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="pl-acq" className="flex justify-between text-sm">
          <span className="eyebrow text-[0.65rem] text-muted">New customer acquisition focus</span>
          <span className="font-mono">{input.newCustomerFocus}%</span>
        </label>
        <input
          id="pl-acq"
          type="range"
          min={0}
          max={100}
          step={5}
          value={input.newCustomerFocus}
          onChange={(e) => set('newCustomerFocus', +e.target.value)}
          className="range mt-4"
          style={{ ['--fill' as string]: `${input.newCustomerFocus}%` }}
        />
        <div className="mt-2 flex justify-between text-xs text-ink/50">
          <span>Existing customers</span>
          <span>New customers</span>
        </div>
      </div>
      <label className="flex cursor-pointer items-center justify-between border-t border-line pt-4 text-sm sm:col-span-2">
        Retargeting required
        <input type="checkbox" checked={input.retargeting} onChange={(e) => set('retargeting', e.target.checked)} className="h-4 w-4 accent-[var(--color-coffee)]" />
      </label>
      {(
        [
          ['creative', 'Creative availability'],
          ['landingPage', 'Landing page availability'],
        ] as const
      ).map(([k, l]) => (
        <div key={k}>
          <p className="eyebrow mb-3 text-[0.65rem] text-muted">{l}</p>
          <div className="flex flex-wrap gap-2">
            {(
              [
                ['ready', 'Ready'],
                ['partial', 'Partial'],
                ['none', 'Needed'],
              ] as const
            ).map(([v, t]) => (
              <Choice key={v} on={input[k] === v} onClick={() => set(k, v)}>
                {t}
              </Choice>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export function StepBrief({ input, set }: StepProps) {
  return (
    <Field id="pl-brief" label="Tell us what you're trying to achieve" optional hint={`${input.brief.length} / 3,000`}>
      <textarea
        id="pl-brief"
        className="field min-h-[220px] resize-y text-lg leading-relaxed"
        maxLength={3000}
        placeholder="We are a premium home furnishing brand looking to increase online sales across India. Our monthly media budget is ₹5 lakh. We want to combine Meta and Google Ads with marketplace advertising."
        value={input.brief}
        onChange={(e) => set('brief', e.target.value)}
      />
    </Field>
  )
}
