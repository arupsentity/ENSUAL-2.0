'use client'

import { useLayoutEffect, useRef, type ReactNode, type ElementType } from 'react'
import { gsap, reducedMotion } from '../../lib/gsap'

/**
 * Scroll triggered editorial reveal. Children marked with data-reveal rise in
 * with a stagger as the section enters the viewport. Never pins or hijacks scroll.
 */
export function Reveal({
  children,
  as: Tag = 'div',
  className,
  stagger = 0.08,
  y = 36,
  id,
}: {
  children: ReactNode
  as?: ElementType
  className?: string
  stagger?: number
  y?: number
  id?: string
}) {
  const ref = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    if (!ref.current || reducedMotion()) return
    const ctx = gsap.context(() => {
      const items = ref.current!.querySelectorAll('[data-reveal]')
      const targets = items.length ? Array.from(items) : [ref.current!]
      gsap.from(targets, {
        y,
        opacity: 0,
        duration: 1.1,
        ease: 'expo.out',
        stagger,
        scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true },
      })
    }, ref)
    return () => ctx.revert()
  }, [stagger, y])
  return (
    <Tag ref={ref} className={className} id={id}>
      {children}
    </Tag>
  )
}

/** Headline that reveals word by word from behind a mask. The accent phrase is set in the serif italic. */
export function SplitHeadline({
  text,
  accent,
  className,
  as: Tag = 'h2',
  delay = 0,
  immediate = false,
}: {
  text: string
  accent?: string
  className?: string
  as?: ElementType
  delay?: number
  immediate?: boolean
}) {
  const ref = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    if (!ref.current || reducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from(ref.current!.querySelectorAll('.w > span'), {
        yPercent: 110,
        duration: 1.2,
        ease: 'expo.out',
        stagger: 0.055,
        delay,
        scrollTrigger: immediate ? undefined : { trigger: ref.current, start: 'top 88%', once: true },
      })
    }, ref)
    return () => ctx.revert()
  }, [delay, immediate])

  const parts: { t: string; accent: boolean }[] = []
  if (accent && text.includes(accent)) {
    const idx = text.indexOf(accent)
    const a = text.slice(0, idx)
    const b = text.slice(idx + accent.length)
    if (a.trim()) parts.push({ t: a, accent: false })
    parts.push({ t: accent, accent: true })
    if (b.trim()) parts.push({ t: b, accent: false })
  } else parts.push({ t: text, accent: false })

  const words = parts.flatMap((p) =>
    p.t
      .split(' ')
      .filter(Boolean)
      .map((w) => ({ w, accent: p.accent })),
  )
  return (
    <Tag ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((x, i) => {
          // punctuation directly after an accent phrase attaches to the preceding word
          const glue = i < words.length - 1 && /^[.,]/.test(words[i + 1].w)
          return (
            <span key={i} className="w inline-block overflow-hidden pb-[0.1em] align-bottom">
              <span className={`inline-block ${x.accent ? 'serif-accent pr-[0.04em] text-coffee' : ''}`}>
                {x.w}
                {glue || i === words.length - 1 ? '' : ' '}
              </span>
            </span>
          )
        })}
      </span>
    </Tag>
  )
}
