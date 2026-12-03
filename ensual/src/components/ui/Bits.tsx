'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useInView } from 'motion/react'
import { reducedMotion } from '../../lib/gsap'

export function Eyebrow({ children, className = '' }: { index?: string; children: ReactNode; className?: string }) {
  return (
    <p className={`eyebrow ${className}`}>
      <span>{children}</span>
    </p>
  )
}

/** Label for development only content. Such content is filtered out of production builds. */
export function SampleTag({ children = 'Sample profile. Development only' }: { children?: ReactNode }) {
  return <span className="eyebrow inline-block border border-dashed border-coffee px-2 py-1 text-[0.6rem] text-coffee">{children}</span>
}

export function IllustrativeTag({ children = 'Illustrative', dark = false }: { children?: ReactNode; dark?: boolean }) {
  return (
    <span className={`eyebrow inline-flex items-center gap-2 text-[0.62rem] ${dark ? 'text-cream/60' : 'text-muted'}`}>
      <span aria-hidden className="h-1.5 w-1.5 rotate-45 bg-coffee" />
      {children}
    </span>
  )
}

/** Animated counter. Use only for verified or explicitly illustrative figures. */
export function Counter({
  value,
  format = (n: number) => Math.round(n).toLocaleString('en-IN'),
  duration = 1.4,
}: {
  value: number
  format?: (n: number) => string
  duration?: number
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    if (reducedMotion()) {
      setN(value)
      return
    }
    let raf = 0
    const start = performance.now()
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / (duration * 1000))
      setN(value * (1 - Math.pow(1 - p, 4)))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value, duration])
  return <span ref={ref}>{format(n)}</span>
}
