'use client'

import { motion } from 'motion/react'
import type { Stage } from '../../lib/benchmarks'

/** Palette steps drawn only from the brand colours. */
export const SERIES = ['#171512', '#70513D', '#918476', '#493326', '#B8A894', '#2A2621', '#A07A5E', '#5C534A', '#D3C5B0', '#8A6A55', '#3A332C', '#C4B39C']
export const SERIES_DARK = ['#F3EBDD', '#70513D', '#918476', '#C4B39C', '#A07A5E', '#E8DDCC', '#5C534A', '#D3C5B0', '#8A6A55', '#B8A894', '#493326', '#7A6E62']
export const seriesColor = (i: number, dark = false) => (dark ? SERIES_DARK : SERIES)[i % SERIES.length]

const ease = [0.16, 1, 0.3, 1] as const

export function AllocationBar({ items, dark = false }: { items: { label: string; share: number }[]; dark?: boolean }) {
  return (
    <div>
      <div className={`flex h-3 w-full overflow-hidden ${dark ? 'bg-cream/10' : 'bg-ink/8'}`} role="img" aria-label={items.map((i) => `${i.label} ${Math.round(i.share * 100)}%`).join(', ')}>
        {items.map((it, i) => (
          <motion.div
            key={it.label}
            className="h-full border-r border-cream/60 last:border-r-0"
            style={{ backgroundColor: seriesColor(i, dark) }}
            initial={false}
            animate={{ width: `${it.share * 100}%` }}
            transition={{ duration: 0.7, ease }}
          />
        ))}
      </div>
    </div>
  )
}

export function Donut({ items, size = 180, label, sub, dark = false }: { items: { label: string; share: number }[]; size?: number; label: string; sub?: string; dark?: boolean }) {
  const r = 70
  const c = 2 * Math.PI * r
  let acc = 0
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} role="img" aria-label={`Budget split: ${items.map((i) => `${i.label} ${Math.round(i.share * 100)}%`).join(', ')}`}>
      <circle cx="100" cy="100" r={r} fill="none" stroke="currentColor" strokeOpacity="0.08" strokeWidth="22" />
      {items.map((it, i) => {
        const len = it.share * c
        const el = (
          <motion.circle
            key={it.label}
            cx="100"
            cy="100"
            r={r}
            fill="none"
            stroke={seriesColor(i, dark)}
            strokeWidth="22"
            strokeDasharray={`${Math.max(0, len - 1.5)} ${c}`}
            initial={false}
            animate={{ strokeDashoffset: -acc }}
            transform="rotate(-90 100 100)"
            transition={{ duration: 0.7, ease }}
          />
        )
        acc += len
        return el
      })}
      <text x="100" y="98" textAnchor="middle" fontSize="20" fontWeight="500" fill="currentColor" letterSpacing="-0.5">
        {label}
      </text>
      {sub && (
        <text x="100" y="118" textAnchor="middle" fontSize="9" fill="currentColor" opacity="0.55" letterSpacing="1.5" fontFamily="var(--font-mono)">
          {sub}
        </text>
      )}
    </svg>
  )
}

export function FunnelBars({ funnel, dark = false }: { funnel: Record<Stage, number>; dark?: boolean }) {
  const rows: [Stage, string][] = [
    ['upper', 'Awareness'],
    ['mid', 'Consideration'],
    ['lower', 'Conversion'],
  ]
  return (
    <div className="space-y-3">
      {rows.map(([k, l], i) => (
        <div key={k} className="grid grid-cols-[7rem_1fr_3rem] items-center gap-3 text-sm">
          <span className={dark ? 'text-cream/70' : 'text-ink/70'}>{l}</span>
          <div className={`h-6 ${dark ? 'bg-cream/8' : 'bg-ink/6'}`} style={{ marginInline: `${i * 6}%` }}>
            <motion.div className={`h-full ${i === 2 ? 'bg-coffee' : dark ? 'bg-cream/80' : 'bg-ink'}`} initial={false} animate={{ width: `${funnel[k] * 100}%` }} transition={{ duration: 0.7, ease }} />
          </div>
          <span className="text-right font-mono text-xs">{Math.round(funnel[k] * 100)}%</span>
        </div>
      ))}
    </div>
  )
}
