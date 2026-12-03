'use client'

import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { PLATFORM_GROUPS } from '../../data/platforms'
import { PlatformMark } from '../ui/PlatformMark'
import { IllustrativeTag } from '../ui/Bits'
import type { ServiceModule } from '../../data/services'

const ease = [0.16, 1, 0.3, 1] as const
const tabCls = (on: boolean, dark = false) =>
  `px-4 py-2.5 text-sm transition-colors border ${
    on ? (dark ? 'bg-cream text-ink border-cream' : 'bg-ink text-cream border-ink') : dark ? 'border-cream/20 hover:border-cream/60' : 'border-ink/15 hover:border-ink/50'
  }`

/* 1. Performance marketing: platforms by role */
function PlatformMatrix() {
  const [g, setG] = useState(0)
  const roles: Record<string, [number, number, number]> = {
    Search: [0.2, 0.6, 1],
    Social: [0.9, 0.8, 0.6],
    'Video and audio': [1, 0.5, 0.2],
    'Retail media': [0.2, 0.5, 1],
    Programmatic: [1, 0.4, 0.3],
  }
  const group = PLATFORM_GROUPS[g]
  const fit = roles[group.label]
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="flex flex-wrap content-start gap-2 lg:col-span-12" role="tablist">
        {PLATFORM_GROUPS.map((x, i) => (
          <button key={x.label} role="tab" aria-selected={g === i} onClick={() => setG(i)} className={tabCls(g === i)}>
            {x.label}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={g} className="grid gap-px bg-line sm:grid-cols-2 lg:col-span-7 lg:grid-cols-3" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease }}>
          {group.ids.map((id) => (
            <div key={id} className="flex aspect-[5/3] flex-col justify-between bg-cream p-5">
              <PlatformMark id={id} className="h-6 w-6" />
              <PlatformMark id={id} className="hidden" showName />
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
      <div className="lg:col-span-5">
        <p className="text-lg">{group.note}</p>
        <p className="eyebrow mt-8 text-muted">Funnel role</p>
        <div className="mt-4 space-y-4">
          {['Awareness', 'Consideration', 'Conversion'].map((stage, i) => (
            <div key={stage}>
              <div className="flex justify-between text-sm">
                <span>{stage}</span>
              </div>
              <div className="mt-2 h-2 bg-ink/8">
                <motion.div className="h-full bg-coffee" animate={{ width: `${fit[i] * 100}%` }} transition={{ duration: 0.8, ease }} />
              </div>
            </div>
          ))}
        </div>
        <p className="mt-6 text-xs text-ink/50">Relative suitability by stage, used as the starting weight in our planning model.</p>
      </div>
    </div>
  )
}

/* 2. Marketplace flywheel */
function Flywheel() {
  const nodes = [
    { t: 'Advertising', d: 'Sponsored placements put priority SKUs in front of shoppers on the terms that matter.' },
    { t: 'Sales velocity', d: 'More qualified traffic and strong listings turn into more orders per day.' },
    { t: 'Organic rank', d: 'Marketplace algorithms reward velocity and conversion with higher organic positions.' },
    { t: 'Lower cost per sale', d: 'Organic sales grow, so advertising becomes a smaller share of revenue. TACoS falls.' },
  ]
  const inputs = ['Listing quality', 'Price position', 'Stock cover', 'Reviews']
  const [a, setA] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setA((x) => (x + 1) % 4), 3200)
    return () => clearInterval(t)
  }, [])
  const R = 150
  return (
    <div className="grid items-center gap-12 lg:grid-cols-2">
      <div className="relative mx-auto aspect-square w-full max-w-[440px]">
        <svg viewBox="-220 -220 440 440" className="h-full w-full">
          <circle r={R} fill="none" stroke="var(--color-ink)" strokeOpacity="0.12" />
          <motion.circle
            r={R}
            fill="none"
            stroke="var(--color-coffee)"
            strokeWidth="2"
            strokeDasharray={`${(Math.PI * 2 * R) / 4} ${Math.PI * 2 * R}`}
            animate={{ rotate: a * 90 - 90 }}
            transition={{ duration: 1, ease }}
          />
          {nodes.map((n, i) => {
            const ang = (i / 4) * Math.PI * 2 - Math.PI / 2
            const x = Math.cos(ang) * R
            const y = Math.sin(ang) * R
            return (
              <g key={n.t} onClick={() => setA(i)} className="cursor-pointer" role="button" aria-label={n.t}>
                <rect x={x - 9} y={y - 9} width="18" height="18" transform={`rotate(45 ${x} ${y})`} fill={a === i ? 'var(--color-coffee)' : 'var(--color-cream)'} stroke="var(--color-ink)" />
                <text x={x} y={y + (y > 0 ? 38 : -26)} textAnchor="middle" fontSize="14" fill="var(--color-ink)" fontWeight={a === i ? 600 : 400}>
                  {n.t}
                </text>
              </g>
            )
          })}
          <text textAnchor="middle" y="-6" fontSize="11" letterSpacing="2" fill="var(--color-muted)" fontFamily="var(--font-mono)">
            COMPOUNDING
          </text>
          <text textAnchor="middle" y="14" fontSize="11" letterSpacing="2" fill="var(--color-muted)" fontFamily="var(--font-mono)">
            LOOP
          </text>
        </svg>
      </div>
      <div>
        <AnimatePresence mode="wait">
          <motion.div key={a} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.5, ease }}>
            <h4 className="text-h3 font-medium">{nodes[a].t}</h4>
            <p className="mt-4 max-w-md text-lead text-ink/70">{nodes[a].d}</p>
          </motion.div>
        </AnimatePresence>
        <p className="eyebrow mt-10 text-muted">Inputs that keep the loop turning</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {inputs.map((x) => (
            <li key={x} className="border border-line px-3 py-1.5 text-sm">
              {x}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/* 3. Quick commerce shelf */
function Shelf() {
  const [avail, setAvail] = useState(60)
  const [sponsored, setSponsored] = useState(false)
  const [offer, setOffer] = useState(false)
  // illustrative scoring model, shown openly
  const score = Math.round(avail * 0.5 + (sponsored ? 30 : 0) + (offer ? 12 : 0) * (avail / 100))
  const position = avail < 30 ? -1 : Math.max(0, 7 - Math.round(score / 14))
  const tiles = Array.from({ length: 8 }, (_, i) => i)
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="space-y-8 lg:col-span-4">
        <div>
          <label htmlFor="avail" className="flex justify-between text-sm">
            <span>Availability across dark stores</span>
            <span className="font-mono">{avail}%</span>
          </label>
          <input id="avail" type="range" min={0} max={100} value={avail} onChange={(e) => setAvail(+e.target.value)} className="range mt-3" style={{ ['--fill' as string]: `${avail}%` }} />
        </div>
        <label className="flex cursor-pointer items-center justify-between border-t border-line pt-4 text-sm">
          Sponsored search placement
          <input type="checkbox" checked={sponsored} onChange={(e) => setSponsored(e.target.checked)} className="h-4 w-4 accent-[var(--color-coffee)]" />
        </label>
        <label className="flex cursor-pointer items-center justify-between border-t border-line pt-4 text-sm">
          Price offer active
          <input type="checkbox" checked={offer} onChange={(e) => setOffer(e.target.checked)} className="h-4 w-4 accent-[var(--color-coffee)]" />
        </label>
        <div className="border-t border-line pt-4">
          <IllustrativeTag>Illustrative model</IllustrativeTag>
          <p className="mt-2 text-xs leading-relaxed text-ink/55">
            Visibility score = availability × 0.5 + sponsored 30 + offer 12 × availability. Below 30 percent availability, the product is effectively absent.
          </p>
        </div>
      </div>
      <div className="lg:col-span-8">
        <div className="mx-auto max-w-md border border-line bg-cream p-4 shadow-[0_30px_60px_-30px_rgba(23,21,18,0.35)]">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-medium">Snacks and munchies</span>
            <span className="font-mono text-xs text-muted">Delivery in 10 min</span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {tiles.map((t) => {
              const mine = t === position
              return (
                <motion.div layout key={mine ? 'mine' : `t${t}`} className={`relative flex aspect-[3/4] flex-col justify-end p-1.5 ${mine ? 'bg-ink text-cream' : 'bg-cream-2'}`} transition={{ duration: 0.6, ease }}>
                  {mine && sponsored && <span className="absolute left-1 top-1 bg-coffee px-1 text-[0.5rem] uppercase text-cream">Ad</span>}
                  <span className="text-[0.6rem] leading-tight">{mine ? 'Your product' : 'Competitor'}</span>
                  {mine && offer && <span className="text-[0.55rem] text-cream/70">Offer</span>}
                </motion.div>
              )
            })}
          </div>
          <p className="mt-3 text-center text-xs text-ink/60">
            {position < 0 ? 'Out of stock in most stores. Not visible.' : position < 4 ? 'Visible in the first scroll.' : 'Below the fold. Most shoppers will not see it.'}
          </p>
        </div>
        <p className="mt-6 text-center font-mono text-sm">Visibility score {Math.min(100, score)} / 100</p>
      </div>
    </div>
  )
}

/* 4. Google Ads campaign explorer */
const CAMPAIGNS = [
  { t: 'Search', role: 'Capture explicit intent on chosen queries.', inv: 'Google Search results', ctr: [3, 7], cvr: [3, 8], stage: 'Conversion' },
  { t: 'Performance Max', role: 'Goal based automation across all Google inventory.', inv: 'Search, Shopping, YouTube, Display, Discover, Gmail, Maps', ctr: [0.8, 2.5], cvr: [1.5, 4], stage: 'Full funnel' },
  { t: 'Shopping', role: 'Product led ads driven by your feed.', inv: 'Shopping tab and search results', ctr: [0.8, 2], cvr: [1.5, 4], stage: 'Conversion' },
  { t: 'YouTube', role: 'Reach and action with video.', inv: 'YouTube and video partners', ctr: [0.3, 0.9], cvr: [0.5, 1.5], stage: 'Awareness' },
  { t: 'Demand Gen', role: 'Visual prospecting with lookalike audiences.', inv: 'YouTube, Discover, Gmail', ctr: [0.5, 1.5], cvr: [0.8, 2], stage: 'Consideration' },
  { t: 'Display', role: 'Remarketing and contextual reach.', inv: 'Google Display Network', ctr: [0.1, 0.5], cvr: [0.3, 1], stage: 'Consideration' },
  { t: 'App', role: 'Installs and in app actions.', inv: 'Play, Search, YouTube, Display', ctr: [0.5, 2], cvr: [10, 40], stage: 'Conversion' },
]
function CampaignExplorer() {
  const [i, setI] = useState(0)
  const c = CAMPAIGNS[i]
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <ul className="lg:col-span-4" role="tablist">
        {CAMPAIGNS.map((x, k) => (
          <li key={x.t}>
            <button role="tab" aria-selected={i === k} onClick={() => setI(k)} className={`flex w-full items-center justify-between border-b border-line-dark py-3 text-left transition-colors ${i === k ? 'text-cream' : 'text-cream/45 hover:text-cream/80'}`}>
              <span className="text-lg">{x.t}</span>
              {i === k && <motion.span layoutId="camp" className="h-2 w-2 rotate-45 bg-coffee" />}
            </button>
          </li>
        ))}
      </ul>
      <AnimatePresence mode="wait">
        <motion.div key={i} className="lg:col-span-8" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease }}>
          <p className="eyebrow text-cream/50">{c.stage}</p>
          <h4 className="mt-3 text-h3 font-medium">{c.t}</h4>
          <p className="mt-3 text-lead text-cream/75">{c.role}</p>
          <p className="mt-2 text-sm text-cream/50">Inventory: {c.inv}</p>
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            {[
              ['Click through rate', c.ctr, 10],
              ['Conversion rate', c.cvr, 40],
            ].map(([label, r, max]) => {
              const [lo, hi] = r as number[]
              return (
                <div key={label as string}>
                  <div className="flex justify-between text-sm">
                    <span>{label as string}</span>
                    <span className="font-mono text-cream/70">
                      {lo} to {hi}%
                    </span>
                  </div>
                  <div className="relative mt-3 h-2 bg-cream/10">
                    <motion.div className="absolute h-full bg-coffee" animate={{ left: `${(lo / (max as number)) * 100}%`, width: `${((hi - lo) / (max as number)) * 100}%` }} transition={{ duration: 0.7, ease }} />
                  </div>
                </div>
              )
            })}
          </div>
          <div className="mt-6">
            <IllustrativeTag dark>Illustrative ranges for planning discussion. Actual results depend on account history, market and offer.</IllustrativeTag>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

/* 5. Meta creative testing matrix */
function CreativeMatrix() {
  const concepts = ['Problem and solution', 'Social proof', 'Founder story']
  const formats = ['Reels 9:16', 'Static 4:5', 'Carousel', 'Creator UGC']
  const [cell, setCell] = useState<[number, number]>([0, 0])
  const [round, setRound] = useState(1)
  const winner = round === 2 ? 0 : null
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="overflow-x-auto lg:col-span-8">
        <table className="w-full min-w-[520px] border-collapse text-sm">
          <thead>
            <tr>
              <th className="p-2 text-left font-normal text-ink/50">Concept / Format</th>
              {formats.map((f) => (
                <th key={f} className="p-2 text-left font-mono text-xs font-normal text-ink/60">
                  {f}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {concepts.map((c, ci) => (
              <tr key={c} className={winner !== null && winner !== ci ? 'opacity-30 transition-opacity' : 'transition-opacity'}>
                <th className="p-2 text-left font-medium">{c}</th>
                {formats.map((f, fi) => {
                  const on = cell[0] === ci && cell[1] === fi
                  return (
                    <td key={f} className="p-1">
                      <button
                        onClick={() => setCell([ci, fi])}
                        aria-label={`${c} as ${f}`}
                        aria-pressed={on}
                        className={`flex aspect-[4/5] w-full items-end p-2 text-left text-[0.7rem] transition-colors ${on ? 'bg-ink text-cream' : 'bg-cream-2 hover:bg-ink/10'}`}
                      >
                        {round === 1 ? `C${ci + 1}.F${fi + 1}` : ci === 0 ? 'Scale' : 'Paused'}
                      </button>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="lg:col-span-4">
        <p className="eyebrow text-muted">Selected cell</p>
        <p className="mt-3 text-xl font-medium">
          {concepts[cell[0]]} as {formats[cell[1]]}
        </p>
        <p className="mt-3 leading-relaxed text-ink/65">
          Each cell receives the same fixed test budget. We judge on cost per result once spend reaches a preset threshold, with thumb stop and hold rate as early
          signals.
        </p>
        <div className="mt-8 flex gap-2">
          <button onClick={() => setRound(1)} className={tabCls(round === 1)}>
            Round 1: test
          </button>
          <button onClick={() => setRound(2)} className={tabCls(round === 2)}>
            Round 2: decide
          </button>
        </div>
        <p className="mt-4 text-xs text-ink/50">Example outcome for illustration: one concept graduates to scaling, the rest pause and inform the next round.</p>
      </div>
    </div>
  )
}

/* 6. LinkedIn ABM tiers */
function Abm() {
  const tiers = [
    { t: 'Tier 1', n: 'Strategic accounts', w: 45, f: 'Thought leadership, Conversation Ads, sales alignment', width: 40 },
    { t: 'Tier 2', n: 'Priority accounts', w: 35, f: 'Document Ads, Lead Gen Forms, retargeting', width: 70 },
    { t: 'Tier 3', n: 'Market accounts', w: 20, f: 'Sponsored content for awareness at scale', width: 100 },
  ]
  const [i, setI] = useState(0)
  return (
    <div className="grid items-center gap-12 lg:grid-cols-2">
      <div className="space-y-2">
        {[...tiers].reverse().map((t) => {
          const k = tiers.indexOf(t)
          return (
            <button key={t.t} onClick={() => setI(k)} className="mx-auto block w-full" aria-pressed={i === k}>
              <motion.div
                className={`mx-auto flex h-20 items-center justify-between px-6 transition-colors ${i === k ? 'bg-coffee text-cream' : 'bg-cream/10 text-cream/70 hover:bg-cream/15'}`}
                style={{ width: `${t.width}%` }}
                layout
              >
                <span className="font-mono text-xs">{t.t}</span>
                <span className="text-sm">{t.n}</span>
              </motion.div>
            </button>
          )
        })}
        <p className="pt-4 text-center text-xs text-cream/50">Accounts move up a tier as engagement grows.</p>
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease }}>
          <p className="font-mono text-sm text-coffee">{tiers[i].t}</p>
          <h4 className="mt-2 text-h3 font-medium">{tiers[i].n}</h4>
          <p className="mt-4 text-lead text-cream/70">{tiers[i].f}</p>
          <p className="eyebrow mt-8 text-cream/50">Example budget weight</p>
          <p className="mt-2 text-6xl font-medium tracking-[-0.05em]">{tiers[i].w}%</p>
          <div className="mt-4">
            <IllustrativeTag dark>Illustrative split, set per programme</IllustrativeTag>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

/* 7. X objective planner */
function Objectives() {
  const o = [
    { t: 'Awareness', bid: 'Reach, cost per thousand', fmt: 'Short video, image posts, takeovers around moments', kpi: 'Reach and video completion' },
    { t: 'Engagement', bid: 'Cost per engagement', fmt: 'Promoted posts joining category conversations', kpi: 'Engagement rate and follows' },
    { t: 'Website traffic', bid: 'Cost per link click or site visit', fmt: 'Website cards with a clear reason to click', kpi: 'Cost per landing page view' },
    { t: 'Conversions', bid: 'Cost per conversion', fmt: 'Website cards and video with offer', kpi: 'Cost per purchase or lead' },
  ]
  const [i, setI] = useState(0)
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {o.map((x, k) => (
          <button key={x.t} onClick={() => setI(k)} className={tabCls(i === k)} aria-pressed={i === k}>
            {x.t}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.dl key={i} className="mt-10 grid gap-px bg-line md:grid-cols-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          {[
            ['Optimisation', o[i].bid],
            ['Formats', o[i].fmt],
            ['Success metric', o[i].kpi],
          ].map(([k, v], n) => (
            <motion.div key={k} className="bg-cream p-8" initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: n * 0.08, duration: 0.5, ease }}>
              <dt className="eyebrow text-muted">{k}</dt>
              <dd className="mt-4 text-xl leading-snug tracking-[-0.02em]">{v}</dd>
            </motion.div>
          ))}
        </motion.dl>
      </AnimatePresence>
    </div>
  )
}

/* 8. Reddit community map */
function Communities() {
  const groups = [
    { g: 'Research', items: [['r/headphones', 'Specification comparisons and honest trade offs'], ['r/audiophile', 'Sound signature detail, no hype']] },
    { g: 'Workspace', items: [['r/battlestations', 'Desk setups featuring the product in context'], ['r/WorkOnline', 'Comfort over long work sessions']] },
    { g: 'Deals', items: [['r/IndianGaming', 'Value positioning and bundle offers'], ['r/BuyItForLife', 'Durability and warranty']] },
  ]
  const [hover, setHover] = useState<string | null>(null)
  const sel = groups.flatMap((g) => g.items).find(([n]) => n === hover)
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="grid gap-6 sm:grid-cols-3 lg:col-span-8">
        {groups.map((g) => (
          <div key={g.g}>
            <p className="eyebrow mb-4 text-muted">{g.g} intent</p>
            <ul className="space-y-2">
              {g.items.map(([n]) => (
                <li key={n}>
                  <button
                    onMouseEnter={() => setHover(n)}
                    onFocus={() => setHover(n)}
                    onClick={() => setHover(n)}
                    className={`w-full border px-4 py-5 text-left font-mono text-sm transition-colors ${hover === n ? 'border-ink bg-ink text-cream' : 'border-line hover:border-ink/40'}`}
                  >
                    {n}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="lg:col-span-4">
        <p className="eyebrow text-muted">Creative angle</p>
        <p className="mt-4 text-h3 font-medium">{sel ? sel[1] : 'Select a community'}</p>
        <div className="mt-6">
          <IllustrativeTag>Example plan for a fictional electronics brand</IllustrativeTag>
        </div>
      </div>
    </div>
  )
}

/* 9. Retail media search page */
function SearchShelf() {
  const types = [
    { id: 'sb', t: 'Sponsored Brands', d: 'Headline banner with logo and up to three products. Builds brand consideration on category terms.' },
    { id: 'sp', t: 'Sponsored Products', d: 'Individual listings blended into results. The workhorse for sales and rank building.' },
    { id: 'sd', t: 'Sponsored Display', d: 'Placements on product pages and off site. Retargeting and competitor conquest.' },
  ]
  const [a, setA] = useState('sp')
  const hi = (id: string) => (a === id ? 'ring-2 ring-coffee bg-coffee/10' : '')
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="space-y-2 lg:col-span-4">
        {types.map((t) => (
          <button key={t.id} onClick={() => setA(t.id)} aria-pressed={a === t.id} className={`block w-full border p-5 text-left transition-colors ${a === t.id ? 'border-ink bg-ink text-cream' : 'border-line hover:border-ink/40'}`}>
            <span className="font-medium">{t.t}</span>
            <span className={`mt-2 block text-sm ${a === t.id ? 'text-cream/70' : 'text-ink/60'}`}>{t.d}</span>
          </button>
        ))}
      </div>
      <div className="lg:col-span-8">
        <div className="border border-line bg-cream p-4">
          <div className="mb-4 flex h-9 items-center border border-line px-3 font-mono text-xs text-ink/50">wireless headphones</div>
          <div className="grid grid-cols-12 gap-3">
            <div className={`col-span-12 flex h-16 items-center gap-3 bg-cream-2 px-4 transition-all ${hi('sb')}`}>
              <span className="h-8 w-8 bg-ink/80" />
              <span className="text-xs">Brand headline banner</span>
              <span className="ml-auto flex gap-2">
                {[0, 1, 2].map((k) => (
                  <span key={k} className="h-10 w-10 bg-ink/15" />
                ))}
              </span>
            </div>
            <div className="col-span-12 grid grid-cols-2 gap-3 md:col-span-9 md:grid-cols-3">
              {Array.from({ length: 6 }).map((_, k) => (
                <div key={k} className={`aspect-[4/5] bg-cream-2 p-2 transition-all ${k === 0 || k === 3 ? hi('sp') : ''}`}>
                  <span className="block h-2/3 bg-ink/10" />
                  <span className="mt-2 block text-[0.6rem] text-ink/60">{k === 0 || k === 3 ? 'Sponsored' : 'Organic result'}</span>
                </div>
              ))}
            </div>
            <div className={`col-span-12 hidden flex-col gap-2 bg-cream-2 p-2 transition-all md:col-span-3 md:flex ${hi('sd')}`}>
              <span className="h-24 bg-ink/10" />
              <span className="text-[0.6rem] text-ink/60">Display placement</span>
            </div>
          </div>
        </div>
        <p className="mt-3 text-xs text-ink/50">Simplified, generic layout. Placement positions vary by marketplace and device.</p>
      </div>
    </div>
  )
}

/* 10. Website speed vs conversion */
function Vitals() {
  const [t, setT] = useState(3)
  const k = 0.12 // assumed relative decline per extra second
  const base = 3 // assumed conversion rate at 1 second
  const cr = (s: number) => base * Math.exp(-k * (s - 1))
  const pts = useMemo(() => Array.from({ length: 71 }, (_, i) => 1 + i * 0.1).map((s) => [s, cr(s)] as const), [])
  const x = (s: number) => ((s - 1) / 7) * 100
  const y = (v: number) => 100 - (v / 3.2) * 100
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <label htmlFor="lcp" className="flex justify-between text-sm">
          <span>Page load time</span>
          <span className="font-mono">{t.toFixed(1)} s</span>
        </label>
        <input id="lcp" type="range" min={1} max={8} step={0.1} value={t} onChange={(e) => setT(+e.target.value)} className="range mt-3" style={{ ['--fill' as string]: `${((t - 1) / 7) * 100}%` }} />
        <p className="mt-10 text-6xl font-medium tracking-[-0.05em]">{cr(t).toFixed(2)}%</p>
        <p className="mt-2 text-sm text-ink/60">Modelled conversion rate, {Math.round((1 - cr(t) / cr(1)) * 100)}% below a one second page.</p>
        <div className="mt-6">
          <IllustrativeTag>Assumption: 3% at 1 second, 12% relative decline per extra second</IllustrativeTag>
        </div>
      </div>
      <div className="lg:col-span-8">
        <svg viewBox="-6 -4 112 112" className="h-auto w-full">
          {[0, 25, 50, 75, 100].map((g) => (
            <line key={g} x1="0" x2="100" y1={g} y2={g} stroke="var(--color-ink)" strokeOpacity="0.08" strokeWidth="0.3" />
          ))}
          <path d={pts.map(([s, v], i) => `${i ? 'L' : 'M'} ${x(s)} ${y(v)}`).join(' ')} fill="none" stroke="var(--color-ink)" strokeWidth="0.6" />
          <line x1={x(t)} x2={x(t)} y1="0" y2="100" stroke="var(--color-coffee)" strokeWidth="0.4" strokeDasharray="1 1" />
          <rect x={x(t) - 1.5} y={y(cr(t)) - 1.5} width="3" height="3" fill="var(--color-coffee)" transform={`rotate(45 ${x(t)} ${y(cr(t))})`} />
          {[1, 2.5, 4, 8].map((s) => (
            <text key={s} x={x(s)} y="106" fontSize="3" textAnchor="middle" fill="var(--color-muted)" fontFamily="var(--font-mono)">
              {s}s
            </text>
          ))}
          <rect x={x(1)} y="0" width={x(2.5)} height="100" fill="var(--color-coffee)" opacity="0.06" />
          <text x={x(1.1)} y="5" fontSize="3" fill="var(--color-coffee)" fontFamily="var(--font-mono)">
            LCP GOOD
          </text>
        </svg>
      </div>
    </div>
  )
}

/* 11. AI agent workflow */
const FLOW = {
  sources: ['Ad platforms', 'Analytics', 'Commerce', 'CRM'],
  agents: ['Collector', 'Analyst', 'QA checker', 'Report writer'],
  human: 'Human approval',
  outputs: ['Budget recommendations', 'Weekly report', 'Alerts'],
}
const LOG = [
  'Collector pulls spend, revenue and lead data from connected sources',
  'Analyst compares week on week performance and flags shifts',
  'QA checker validates tracking, naming and pacing rules',
  'Report writer drafts a narrative with sources linked',
  'Human reviews recommendations and approves changes',
  'Approved actions are logged and the report is shared',
]
function AgentFlow() {
  const [step, setStep] = useState(-1)
  useEffect(() => {
    if (step < 0 || step >= LOG.length - 1) return
    const t = setTimeout(() => setStep((s) => s + 1), 1300)
    return () => clearTimeout(t)
  }, [step])
  const col = (on: boolean) => `border px-3 py-3 text-sm transition-all duration-500 ${on ? 'border-coffee bg-coffee text-cream' : 'border-cream/15 text-cream/60'}`
  return (
    <div>
      <div className="grid gap-6 md:grid-cols-4">
        <div className="space-y-2">
          <p className="eyebrow mb-3 text-cream/45">Sources</p>
          {FLOW.sources.map((s) => (
            <div key={s} className={col(step === 0)}>
              {s}
            </div>
          ))}
        </div>
        <div className="space-y-2">
          <p className="eyebrow mb-3 text-cream/45">Agents</p>
          {FLOW.agents.map((s, i) => (
            <div key={s} className={col(step === i || (i === 0 && step === 0))}>
              {s}
            </div>
          ))}
        </div>
        <div className="flex flex-col">
          <p className="eyebrow mb-3 text-cream/45">Checkpoint</p>
          <div className={`${col(step === 4)} flex flex-1 items-center justify-center text-center`}>{FLOW.human}</div>
        </div>
        <div className="space-y-2">
          <p className="eyebrow mb-3 text-cream/45">Outputs</p>
          {FLOW.outputs.map((s) => (
            <div key={s} className={col(step === 5)}>
              {s}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-12">
        <div className="md:col-span-3">
          <button
            onClick={() => setStep(step >= LOG.length - 1 || step < 0 ? 0 : step)}
            className="inline-flex items-center gap-2 bg-cream px-5 py-3 text-sm font-medium text-ink"
          >
            {step >= LOG.length - 1 ? 'Run again' : step >= 0 ? 'Running' : 'Run workflow'}
          </button>
        </div>
        <ol className="font-mono text-xs text-cream/70 md:col-span-9" aria-live="polite">
          {LOG.slice(0, step + 1).map((l, i) => (
            <motion.li key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className="border-b border-line-dark py-2">
              {l}
            </motion.li>
          ))}
          {step < 0 && <li className="py-2 text-cream/40">Press run to trace an illustrative weekly cycle.</li>}
        </ol>
      </div>
    </div>
  )
}

export const MODULES: Record<ServiceModule, { C: () => React.JSX.Element; dark?: boolean }> = {
  'platform-matrix': { C: PlatformMatrix },
  flywheel: { C: Flywheel },
  shelf: { C: Shelf },
  'campaign-explorer': { C: CampaignExplorer, dark: true },
  'creative-matrix': { C: CreativeMatrix },
  abm: { C: Abm, dark: true },
  objectives: { C: Objectives },
  communities: { C: Communities },
  'search-shelf': { C: SearchShelf },
  vitals: { C: Vitals },
  'agent-flow': { C: AgentFlow, dark: true },
}
