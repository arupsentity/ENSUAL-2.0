'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { SYMBOL, SYMBOL_BOX } from './geometry'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

/** Animated symbol. Bars assemble on the acceleration angle, then the node connects. */
export function AnimatedSymbol({ className, loop = false }: { className?: string; loop?: boolean }) {
  return (
    <svg viewBox={`${SYMBOL_BOX.x} ${SYMBOL_BOX.y} ${SYMBOL_BOX.w} ${SYMBOL_BOX.h}`} className={className} aria-hidden>
      {SYMBOL.map((s, i) =>
        s.kind === 'polygon' ? (
          <motion.polygon
            key={i}
            points={s.points.map((p) => p.join(',')).join(' ')}
            fill={s.role === 'node' ? 'var(--color-coffee)' : 'currentColor'}
            initial={{ x: -14, opacity: 0, scaleX: 0.2 }}
            animate={{ x: 0, opacity: 1, scaleX: 1 }}
            style={{ originX: 0 }}
            transition={{
              delay: s.role === 'node' ? 0.62 : i * 0.12,
              duration: 0.7,
              ease: [0.16, 1, 0.3, 1],
              repeat: loop ? Infinity : 0,
              repeatType: 'reverse',
              repeatDelay: 0.6,
            }}
          />
        ) : null,
      )}
    </svg>
  )
}

/** First visit preloader. Shown once per session, never longer than ~1.4s. */
export function Preloader() {
  const reduced = usePrefersReducedMotion()
  const [show, setShow] = useState(() => {
    if (typeof window === 'undefined') return false
    return !sessionStorage.getItem('ensual-loaded')
  })
  useEffect(() => {
    if (!show) return
    sessionStorage.setItem('ensual-loaded', '1')
    const t = setTimeout(() => setShow(false), reduced ? 200 : 1350)
    return () => clearTimeout(t)
  }, [show, reduced])
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink text-cream"
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.8, ease: [0.83, 0, 0.17, 1] }}
          aria-hidden
        >
          <AnimatedSymbol className="h-16 w-auto" />
          <motion.span
            className="eyebrow mt-8 text-muted"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Performance is the promise
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
