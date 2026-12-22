'use client'

import { Fragment, useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { useReduced } from './motionState'

/** Page title that rises word by word. Trailing accent words take the ember colour. */
export function RiseTitle({ text, accent = '' }: { text: string; accent?: string }) {
  const words = text.split(' ')
  const from = accent && text.endsWith(accent) ? words.length - accent.split(' ').length : words.length
  return (
    <>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="rise">
            <span className={i >= from ? 'text-ember' : undefined} style={{ animationDelay: `${0.08 + i * 0.055}s` }}>
              {w}
            </span>
          </span>{' '}
        </Fragment>
      ))}
    </>
  )
}

/** Paragraph whose words light up as it is read down the page. */
export function LitText({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduced = useReduced()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'end 0.55'] })
  const words = text.split(' ')
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <Lit p={scrollYProgress} a={i / words.length} b={(i + 3) / (words.length + 2)} on={reduced}>
            {w}
          </Lit>{' '}
        </Fragment>
      ))}
    </p>
  )
}

function Lit({ p, a, b, on, children }: { p: MotionValue<number>; a: number; b: number; on: boolean; children: string }) {
  const opacity = useTransform(p, [a, b], [0.28, 1])
  return <motion.span style={{ opacity: on ? 1 : opacity }}>{children}</motion.span>
}
