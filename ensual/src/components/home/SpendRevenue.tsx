'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { useReduced } from '../motion/motionState'

const SPEND = 'M0 470C180 455 300 420 440 350S760 160 1000 40'
const REVENUE = 'M0 500C180 480 300 440 440 405S760 372 1000 366'

/** Height of the revenue line at x, read from the same two curves as the REVENUE path. */
function revenueAt(x: number) {
  const [p0, p1, p2, p3] = x < 440 ? [[0, 500], [180, 480], [300, 440], [440, 405]] : [[440, 405], [580, 370], [760, 372], [1000, 366]]
  let lo = 0
  let hi = 1
  const at = (t: number, k: 0 | 1) => (1 - t) ** 3 * p0[k] + 3 * (1 - t) ** 2 * t * p1[k] + 3 * (1 - t) * t * t * p2[k] + t ** 3 * p3[k]
  for (let i = 0; i < 14; i++) {
    const mid = (lo + hi) / 2
    if (at(mid, 0) < x) lo = mid
    else hi = mid
  }
  return at(lo, 1)
}

/** Scroll-drawn picture of the problem: spend keeps climbing and revenue stops following. */
export function SpendRevenue() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReduced()
  const { scrollYProgress: s } = useScroll({ target: ref, offset: ['start 0.95', 'end end'] })
  const clip = useTransform(s, [0.02, 0.76], ['inset(0 82% 0 0)', 'inset(0 0% 0 0)'])
  const ask = useTransform(s, [0.13, 0.25], ['130%', '0%'])
  const drawn = useTransform(s, [0.02, 0.76], [0.18, 1])
  const coinX = useTransform(drawn, (u) => `${3 + u * 90}%`)
  const coinY = useTransform(drawn, (u) => `${(revenueAt(30 + u * 900) / 520) * 100}%`)
  const gap = useTransform(s, [0.76, 0.88], [0, 1])
  const lift = useTransform(s, [0.76, 0.88], [24, 0])

  return (
    <section ref={ref} data-coin-range className={`spend ${reduced ? 'is-static' : ''}`} aria-labelledby="spend-title">
      <div className="spend-stage">
        <div className="container-x relative z-10">
          <h2 id="spend-title" className="spend-title">
            <span className="block">Your ad spend is up.</span>
            <span className="block overflow-hidden pb-[0.12em]">
              <motion.span className="inline-block text-ember-deep" style={{ y: reduced ? '0%' : ask }}>
                Is your revenue?
              </motion.span>
            </span>
          </h2>
        </div>
        <div className="spend-chart" role="img" aria-label="Illustration: ad spend keeps rising while revenue flattens, and the gap between them widens.">
          <motion.div className="absolute inset-0" style={{ clipPath: reduced ? 'none' : clip }}>
            <svg viewBox="0 0 1000 520" preserveAspectRatio="none" className="h-full w-full" aria-hidden>
              <path d={`${REVENUE}V520H0Z`} fill="var(--color-ink)" />
              <path d={`${SPEND}V366C760 372 580 370 440 405S180 480 0 500Z`} fill="var(--color-ember)" />
            </svg>
          </motion.div>
          <motion.p className="spend-tag spend-tag-gap" style={{ opacity: reduced ? 1 : gap, y: reduced ? 0 : lift }}>
            This gap is our job.
          </motion.p>
          <motion.p className="spend-tag spend-tag-rev" style={{ opacity: reduced ? 1 : gap }}>
            Revenue
          </motion.p>
          {!reduced && <motion.span data-coin className="coin-stop spend-coin" style={{ left: coinX, top: coinY }} />}
        </div>
      </div>
    </section>
  )
}
