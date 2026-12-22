'use client'

import { useEffect, useRef } from 'react'
import { cells, COLS, type Formation } from './formations'
import { useMotionPaused, useReduced } from './motionState'

const TONES = {
  dark: ['#f5ecdd', '#e07a3a'],
  light: ['#1a120d', '#c25a22'],
  ember: ['#1a120d', '#f5ecdd'],
} as const

interface Mark {
  x: number
  y: number
  vx: number
  vy: number
  tx: number
  ty: number
  s: number
  ts: number
  accent: boolean
  wait: number
  k: number
}

/**
 * Hundreds of slanted pieces of the Ensual mark that fly together into a picture,
 * hold it, scatter from the pointer and rebuild as the next one. Runs only while visible.
 */
export function MarkField({ shapes, tone = 'dark', hold = 4200, className = '' }: { shapes: Formation[]; tone?: keyof typeof TONES; hold?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const marks = useRef<Mark[]>([])
  const paused = useMotionPaused()
  const reduced = useReduced()
  const key = shapes.join('|')

  useEffect(() => {
    const cv = ref.current
    const c = cv?.getContext('2d')
    if (!cv || !c) return
    const list = key.split('|') as Formation[]
    const still = paused || reduced
    let w = 0
    let h = 0
    let unit = 1
    let ox = 0
    let oy = 0
    let index = 0
    let raf = 0
    let last = 0
    let next = 0
    let visible = false
    let ready = false
    let dead = false
    const ptr = { x: -9999, y: -9999 }

    const aim = (instant: boolean) => {
      const pts = cells(list[index % list.length])
      const all = marks.current
      while (all.length < pts.length) {
        const from = all.length && Math.random() < 0.7 ? all[Math.floor(Math.random() * all.length)] : null
        all.push({ x: from?.x ?? Math.random() * w, y: from?.y ?? h + Math.random() * h * 0.6, vx: 0, vy: 0, tx: 0, ty: 0, s: 0, ts: 0, accent: false, wait: 0, k: 0.6 + Math.random() * 0.8 })
      }
      // Stable shuffle: pieces cross the picture instead of sliding to the nearest cell.
      const step = 7919 % Math.max(1, pts.length) || 1
      const safe = pts.length % step === 0 && step !== 1 ? 1 : step
      all.forEach((q, i) => {
        const p = i < pts.length ? pts[(i * safe) % pts.length] : null
        if (p) {
          q.tx = ox + p.x * unit
          q.ty = oy + p.y * unit
          q.accent = p.accent
          q.wait = instant ? 0 : (p.x / 400) * 420 + Math.random() * 180
        } else q.wait = Math.random() * 300
        q.ts = p ? 1 : 0
        if (instant) {
          q.x = q.tx
          q.y = q.ty
          q.s = q.ts
          q.vx = q.vy = 0
        }
      })
    }

    const paint = () => {
      c.clearRect(0, 0, w, h)
      const pw = (400 / COLS) * unit
      const mw = pw * 0.74
      const mh = pw * 0.46
      const sh = mh * 0.3
      for (const accent of [false, true]) {
        c.fillStyle = TONES[tone][accent ? 1 : 0]
        c.beginPath()
        for (const q of marks.current) {
          if (q.accent !== accent || q.s < 0.03) continue
          const stretch = 1 + Math.min(2.2, Math.hypot(q.vx, q.vy) * 0.05)
          const a = (mw / 2) * q.s * stretch
          const b = (mh / 2) * q.s
          const k = sh * q.s
          c.moveTo(q.x - a + k, q.y - b)
          c.lineTo(q.x + a + k, q.y - b)
          c.lineTo(q.x + a - k, q.y + b)
          c.lineTo(q.x - a - k, q.y + b)
          c.closePath()
        }
        c.fill()
      }
    }

    const tick = (now: number) => {
      raf = 0
      if (!visible || !ready || dead) return
      const dt = Math.min(34, now - (last || now))
      last = now
      const f = dt / 16.7
      if (now > next) {
        if (next && list.length > 1) {
          index++
          aim(false)
        }
        next = now + hold
      }
      const R = Math.max(60, w * 0.11)
      const damp = Math.pow(0.86, f)
      for (const q of marks.current) {
        if (q.wait > 0) q.wait -= dt
        else {
          const wave = Math.sin(now * 0.0016 + q.tx * 0.012 + q.ty * 0.02) * unit * 1.3
          q.vx += (q.tx - q.x) * 0.018 * q.k * f
          q.vy += (q.ty + wave - q.y) * 0.018 * q.k * f
          q.s += (q.ts - q.s) * 0.09 * f
        }
        const dx = q.x - ptr.x
        const dy = q.y - ptr.y
        const d2 = dx * dx + dy * dy
        if (d2 < R * R) {
          const d = Math.sqrt(d2) || 1
          const push = (1 - d / R) * 2.6 * f
          q.vx += (dx / d) * push
          q.vy += (dy / d) * push
        }
        q.vx *= damp
        q.vy *= damp
        q.x += q.vx * f
        q.y += q.vy * f
      }
      paint()
      raf = requestAnimationFrame(tick)
    }

    const run = () => {
      if (still || !ready) return
      if (visible && !raf) {
        last = 0
        raf = requestAnimationFrame(tick)
      }
    }

    const size = () => {
      const r = cv.getBoundingClientRect()
      if (!r.width || !r.height) return
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      w = cv.clientWidth
      h = cv.clientHeight
      cv.width = Math.round(w * dpr)
      cv.height = Math.round(h * dpr)
      c.setTransform(dpr, 0, 0, dpr, 0, 0)
      unit = Math.min(w / 440, h / 330)
      ox = (w - 400 * unit) / 2
      oy = (h - 300 * unit) / 2
      if (!ready) return
      aim(still)
      if (still) paint()
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      const r = cv.getBoundingClientRect()
      ptr.x = e.clientX - r.left
      ptr.y = e.clientY - r.top
    }

    const ro = new ResizeObserver(size)
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      run()
    })
    const face = getComputedStyle(document.documentElement).getPropertyValue('--font-bagnard').split(',')[0]
    Promise.resolve(document.fonts.load(`40px ${face}`))
      .catch(() => {})
      .then(() => {
        if (dead) return
        ready = true
        size()
        ro.observe(cv)
        io.observe(cv)
        window.addEventListener('pointermove', onMove, { passive: true })
      })
    return () => {
      dead = true
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
    }
  }, [key, tone, hold, paused, reduced])

  return <canvas ref={ref} aria-hidden className={`mark-field ${className}`} />
}
