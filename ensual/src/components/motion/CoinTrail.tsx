'use client'

import { useEffect, useRef } from 'react'
import { useMotionPaused, useReduced } from './motionState'

/**
 * One rupee, followed down the page. It starts as the dot of the hero question mark,
 * rolls down the margin between sections, lands on every [data-coin] stop and ends
 * as the full stop of the closing headline.
 *
 * A stop may sit inside [data-coin-range]. The coin then stays with it for that whole range.
 */
export function CoinTrail() {
  const ref = useRef<HTMLDivElement>(null)
  const paused = useMotionPaused()
  const reduced = useReduced()

  useEffect(() => {
    const el = ref.current
    const body = el?.firstElementChild as HTMLElement | null
    if (!el || !body || reduced) return
    let raf = 0
    let seen = false
    const at = { x: 0, y: 0, s: 20, r: 0 }
    const smooth = (t: number) => t * t * (3 - 2 * t)

    const frame = () => {
      raf = requestAnimationFrame(frame)
      if (document.hidden) return
      const vh = window.innerHeight
      const vw = document.documentElement.clientWidth
      const focus = vh * 0.5
      // All positions are read in viewport space, so sticky stops work without special cases.
      const stops = [...document.querySelectorAll<HTMLElement>('[data-coin]')]
        .filter((n) => !n.closest('.hero-q-item:not(.is-on)'))
        .map((n) => {
          const r = n.getBoundingClientRect()
          const g = n.closest('[data-coin-range]')?.getBoundingClientRect()
          const y = r.top + r.height / 2
          return { x: r.left + r.width / 2, y, s: r.width, dot: n.matches('.hero-coin, .end-coin'), from: g ? g.top + vh * 0.35 : y - vh * 0.26, to: g ? g.bottom - vh * 0.35 : y + vh * 0.26 }
        })
      if (!stops.length) {
        el.style.opacity = '0'
        return
      }
      // At the very top the coin is always the dot of the question mark, wherever that sits on the screen.
      stops[0].to = Math.max(stops[0].to, focus - window.scrollY + 40)
      let i = 0
      while (i < stops.length - 1 && focus > stops[i + 1].from) i++
      const p = stops[i]
      const n = stops[i + 1]
      let x = p.x
      let y = p.y
      let s = p.s
      let r = i * 720
      let dot = p.dot
      if (n && focus > p.to) {
        const t = Math.min(1, Math.max(0, (focus - p.to) / Math.max(1, n.from - p.to)))
        const e = smooth(t)
        // Out to the margin, down it, and back in to the next stop.
        const lane = smooth(Math.min(1, Math.min(t, 1 - t) / 0.3))
        const edge = vw - (vw < 768 ? 10 : 28)
        const small = vw < 768 ? 26 : 38
        x = (p.x + (n.x - p.x) * e) * (1 - lane) + edge * lane
        y = p.y + (n.y - p.y) * e
        s = (p.s + (n.s - p.s) * e) * (1 - lane) + small * lane
        r += e * 720
        dot = lane < 0.12 && (t < 0.5 ? p.dot : n.dot)
      }
      const k = seen ? 0.17 : 1
      const ky = seen ? 0.34 : 1
      seen = true
      at.x += (x - at.x) * k
      at.y += (y - at.y) * ky
      at.s += (s - at.s) * k
      at.r += (r - at.r) * k
      el.style.opacity = '1'
      el.style.transform = `translate3d(${at.x - 50}px,${at.y - 50}px,0) scale(${at.s / 100})`
      const idle = paused ? 0 : Math.sin(performance.now() / 900) * 16
      body.style.transform = `rotateX(${dot ? 0 : 14}deg) rotateY(${at.r + (dot ? 0 : idle)}deg)`
      el.classList.toggle('is-dot', dot)
    }
    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [paused, reduced])

  if (reduced) return null
  return (
    <div ref={ref} className="coin" aria-hidden>
      <div className="coin-body">
        {Array.from({ length: 9 }, (_, i) => (
          <i key={i} style={{ transform: `translateZ(${i - 4}px)` }} />
        ))}
        <b>₹</b>
        <b className="coin-back">₹</b>
      </div>
    </div>
  )
}
