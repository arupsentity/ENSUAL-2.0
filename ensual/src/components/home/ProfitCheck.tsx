'use client'

import { useId, useState } from 'react'
import { LinkButton } from '../ui/Button'
import type { Rates } from '../../lib/live'

type Cur = 'INR' | 'AED'
const LIMITS = {
  INR: { value: [200, 10000, 50], ads: [20, 5000, 10] },
  AED: { value: [10, 500, 5], ads: [1, 250, 1] },
} as const

const fit = (n: number, [min, max, step]: readonly [number, number, number]) => Math.min(max, Math.max(min, Math.round(n / step) * step))

/** Profit per order from three numbers the visitor already knows. Plain arithmetic, nothing is sent anywhere. */
export function ProfitCheck({ rates }: { rates: Rates | null }) {
  const [cur, setCur] = useState<Cur>('INR')
  const [value, setValue] = useState(1800)
  const [margin, setMargin] = useState(45)
  const [ads, setAds] = useState(520)

  const lim = LIMITS[cur]
  const money = (n: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: cur, maximumFractionDigits: cur === 'AED' && Math.abs(n) < 100 ? 1 : 0 }).format(n)
  const costs = value * (1 - margin / 100)
  const profit = value - costs - ads
  const total = Math.max(value, costs + ads)
  const pct = (n: number) => `${(Math.max(0, n) / total) * 100}%`

  const switchTo = (next: Cur) => {
    if (next === cur || !rates) return
    const k = next === 'AED' ? 1 / rates.per.AED : rates.per.AED
    setValue(fit(value * k, LIMITS[next].value))
    setAds(fit(ads * k, LIMITS[next].ads))
    setCur(next)
  }

  return (
    <section className="section profit" aria-labelledby="profit-title">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="profit-title" className="text-h2" data-reveal-css>
            Is your campaign performing? Check it here.
          </h2>
          <p className="mt-6 max-w-md text-lead">Three numbers you already have. One answer your ad dashboard will not give you.</p>
          <div className="mt-10 space-y-8">
            {rates && (
              <div role="group" aria-label="Currency" className="cur-switch">
                {(['INR', 'AED'] as const).map((c) => (
                  <button key={c} type="button" aria-pressed={cur === c} onClick={() => switchTo(c)}>
                    {c === 'INR' ? 'Rupees' : 'Dirhams'}
                  </button>
                ))}
              </div>
            )}
            <Slider label="Average order value" shown={money(value)} value={value} range={lim.value} onChange={setValue} />
            <Slider label="Gross margin, after product, shipping and fees" shown={`${margin}%`} value={margin} range={[5, 90, 1]} onChange={setMargin} />
            <Slider label="Ad cost for each order" shown={money(ads)} value={ads} range={lim.ads} onChange={setAds} />
          </div>
        </div>

        <div className="profit-card dark-surface lg:col-span-6 lg:col-start-7">
          <span data-coin className="coin-stop profit-coin" />
          <div aria-live="polite">
            <p className="text-lead text-cream/75">{profit > 0 ? 'On every order, you keep' : profit < 0 ? 'On every order, you lose' : 'On every order, you make'}</p>
            <p className={`profit-figure ${profit < 0 ? 'text-ember' : ''}`}>{money(Math.abs(profit))}</p>
          </div>
          <div className="profit-bar" aria-hidden>
            <span style={{ width: pct(costs), background: 'var(--color-coffee)' }} />
            <span style={{ width: pct(ads), background: 'var(--color-ember)' }} />
            <span style={{ width: pct(profit), background: 'var(--color-cream)' }} />
            <i style={{ left: pct(value) }} />
          </div>
          <dl className="profit-rows">
            <div>
              <dt><span style={{ background: 'var(--color-coffee)' }} />Product, shipping and fees</dt>
              <dd>{money(costs)}</dd>
            </div>
            <div>
              <dt><span style={{ background: 'var(--color-ember)' }} />Ads</dt>
              <dd>{money(ads)}</dd>
            </div>
            <div>
              <dt>Your return on ad spend</dt>
              <dd>{(value / ads).toFixed(1)}x</dd>
            </div>
            <div>
              <dt>Return you need to break even</dt>
              <dd>{(100 / margin).toFixed(1)}x</dd>
            </div>
          </dl>
          <div className="mt-10">
            <LinkButton to="/contact" variant="ember">
              {profit < 0 ? 'Help me fix this' : 'Help me grow this'}
            </LinkButton>
          </div>
        </div>
        {rates && (
          <p className="text-sm lg:col-span-12">
            1 AED = ₹{rates.per.AED.toFixed(2)} on {rates.updated}.{' '}
            <a href="https://www.exchangerate-api.com" target="_blank" rel="noopener" className="underline underline-offset-4">
              Rates By Exchange Rate API
            </a>
          </p>
        )}
      </div>
    </section>
  )
}

function Slider({ label, shown, value, range: [min, max, step], onChange }: { label: string; shown: string; value: number; range: readonly [number, number, number]; onChange: (n: number) => void }) {
  const id = useId()
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id}>{label}</label>
        <output htmlFor={id} className="shrink-0 font-heading text-[1.8rem] leading-none">
          {shown}
        </output>
      </div>
      <input
        id={id}
        type="range"
        className="profit-range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={shown}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ '--fill': `${((value - min) / (max - min)) * 100}%` } as React.CSSProperties}
      />
    </div>
  )
}
