'use client'

import { useEffect, useRef, useState } from 'react'
import { useMotionPaused, useReduced } from '../motion/motionState'
import type { Rates } from '../../lib/live'

const ROWS = [
  ['Surat', 'Asia/Kolkata', 'INR'],
  ['Dubai', 'Asia/Dubai', 'AED'],
  ['Riyadh', 'Asia/Riyadh', 'SAR'],
  ['Doha', 'Asia/Qatar', 'QAR'],
  ['Muscat', 'Asia/Muscat', 'OMR'],
  ['Manama', 'Asia/Bahrain', 'BHD'],
  ['Kuwait', 'Asia/Kuwait', 'KWD'],
] as const

const BUDGETS = [
  [100000, '₹1 lakh'],
  [500000, '₹5 lakh'],
  [2500000, '₹25 lakh'],
  [10000000, '₹1 crore'],
] as const

const MOOD = [
  [5, 'Asleep'],
  [8, 'First scroll'],
  [11, 'Getting to work'],
  [14, 'Lunch break'],
  [17, 'Afternoon lull'],
  [20, 'Heading home'],
  [24, 'Prime time'],
] as const

const W = { city: 6, time: 5, half: 2, cur: 3, sum: 10, mood: 15 }
const GLYPHS = 'ABCDEFGHIJKLMNOPRSTUVWY0123456789'

/** A station departure board for ad budgets: what the money is worth in each market and what people there are doing now. */
export function RateBoard({ rates }: { rates: Rates | null }) {
  const board = useRef<HTMLDivElement>(null)
  const [now, setNow] = useState<Date | null>(null)
  const [budget, setBudget] = useState<number>(BUDGETS[0][0])
  const reduced = useReduced()
  const paused = useMotionPaused()

  useEffect(() => {
    setNow(new Date())
    const t = window.setInterval(() => setNow(new Date()), 5000)
    return () => window.clearInterval(t)
  }, [])

  const rows = ROWS.map(([city, timeZone, cur]) => {
    const part = (o: Intl.DateTimeFormatOptions) => (now ? new Intl.DateTimeFormat('en-US', { timeZone, ...o }).formatToParts(now) : [])
    const get = (type: string) => part({ hour: 'numeric', minute: '2-digit', hour12: true }).find((p) => p.type === type)?.value ?? ''
    const hour = Number(part({ hour: 'numeric', hourCycle: 'h23' }).find((p) => p.type === 'hour')?.value ?? 0)
    const sum = cur === 'INR' ? budget : rates?.per[cur] ? budget / rates.per[cur] : null
    return {
      city,
      time: now ? `${get('hour')}:${get('minute')}` : '',
      half: get('dayPeriod'),
      cur,
      sum: sum === null ? '' : Math.round(sum).toLocaleString('en-US'),
      mood: now ? MOOD.find(([h]) => hour < h)![1] : '',
    }
  })
  const signature = JSON.stringify(rows)

  // Flaps are driven directly: around 280 cells change at once, which is too much for state updates.
  useEffect(() => {
    const el = board.current
    if (!el || !now) return
    const cells = [...el.querySelectorAll<HTMLElement>('.flap')]
    const show = (n: HTMLElement, ch: string) => {
      n.dataset.c = ch
      n.firstElementChild!.textContent = ch
    }
    if (reduced || paused) {
      cells.forEach((n) => show(n, n.dataset.to || ' '))
      return
    }
    let timer = 0
    let left: { n: HTMLElement; wait: number; steps: number }[] = []
    const start = () => {
      left = cells
        .filter((n) => (n.dataset.c ?? ' ') !== (n.dataset.to || ' '))
        .map((n) => ({ n, wait: Number(n.dataset.x) * 0.45 + Number(n.dataset.y) * 1.6, steps: 4 + Math.floor(Math.random() * 6) }))
      timer = window.setInterval(() => {
        left = left.filter((q) => {
          if (q.wait-- > 0) return true
          q.steps--
          const target = q.n.dataset.to || ' '
          show(q.n, q.steps <= 0 ? target : GLYPHS[Math.floor(Math.random() * GLYPHS.length)])
          q.n.classList.toggle('flip-a', q.steps % 2 === 0)
          q.n.classList.toggle('flip-b', q.steps % 2 !== 0)
          return q.steps > 0
        })
        if (!left.length) window.clearInterval(timer)
      }, 62)
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        start()
      },
      { threshold: 0.2 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      window.clearInterval(timer)
    }
    // signature holds every visible value
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [signature, reduced, paused])

  let x = 0
  const flaps = (value: string, width: number, y: number, end = false) => {
    const s = end ? value.toUpperCase().padStart(width) : value.toUpperCase().padEnd(width)
    return [...s].map((ch, i) => (
      <span key={i} className="flap" data-to={ch} data-x={x++} data-y={y}>
        <span suppressHydrationWarning> </span>
      </span>
    ))
  }

  return (
    <section className="board-section dark-surface on-dark" aria-labelledby="board-title">
      <div className="container-x">
        <div className="board-head">
          <h2 id="board-title" className="text-h2" data-reveal-css>
            Where could your budget go today?
          </h2>
          <span data-coin className="coin-stop board-coin" />
          <div role="group" aria-label="Monthly ad budget" className="budget-switch">
            {BUDGETS.map(([n, label]) => (
              <button key={n} type="button" aria-pressed={budget === n} onClick={() => setBudget(n)}>
                {label}
              </button>
            ))}
          </div>
        </div>

        <table className="sr-only">
          <caption>Local time and the value of the chosen budget in each market</caption>
          <tbody>
            {rows.map((r) => (
              <tr key={r.city}>
                <th scope="row">{r.city}</th>
                <td>
                  {r.time} {r.half}
                </td>
                <td>{r.sum && `${r.cur} ${r.sum}`}</td>
                <td>{r.mood}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div ref={board} className="board" aria-hidden>
          {rows.map((r, y) => {
            x = 0
            return (
              <div key={r.city} className="board-row">
                <span className="b-city">{flaps(r.city, W.city, y)}</span>
                <span className="b-time">
                  {flaps(r.time, W.time, y, true)}
                  <i />
                  {flaps(r.half, W.half, y)}
                </span>
                <span className="b-sum">
                  {flaps(r.sum && r.cur, W.cur, y)}
                  <i />
                  {flaps(r.sum, W.sum, y, true)}
                </span>
                <span className="b-mood">{flaps(r.mood, W.mood, y)}</span>
              </div>
            )
          })}
        </div>
        {rates && (
          <p className="mt-6 text-sm text-cream/70">
            Rates for {rates.updated}.{' '}
            <a href="https://www.exchangerate-api.com" target="_blank" rel="noopener" className="underline underline-offset-4">
              Rates By Exchange Rate API
            </a>
          </p>
        )}
      </div>
    </section>
  )
}
