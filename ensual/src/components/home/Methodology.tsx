'use client'

import { useLayoutEffect, useRef } from 'react'
import { gsap, reducedMotion } from '../../lib/gsap'

export const STAGES = [
  { title: 'Understand', text: 'Understand the business, customer, competition and commercial objectives.' },
  { title: 'Architect', text: 'Develop the acquisition and growth strategy.' },
  { title: 'Activate', text: 'Execute across platforms, marketplaces and commerce ecosystems.' },
  { title: 'Optimise', text: 'Measure, experiment and improve performance continuously.' },
]

/**
 * Four stage progression. Horizontal on desktop, vertical on mobile. A
 * progress line fills as the section scrolls through the viewport (scrubbed,
 * never pinned) and each stage activates as the line reaches it.
 */
export function Methodology({ stages = STAGES, dark = false }: { stages?: { title: string; text: string }[]; dark?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    if (!ref.current) return
    if (reducedMotion()) {
      ref.current.querySelectorAll<HTMLElement>('.stage').forEach((s) => s.classList.add('is-on'))
      return
    }
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      const build = (prop: 'scaleX' | 'scaleY') => {
        gsap.fromTo(
          '.progress-fill',
          { [prop]: 0 },
          {
            [prop]: 1,
            ease: 'none',
            scrollTrigger: { trigger: ref.current, start: 'top 75%', end: 'bottom 55%', scrub: 0.6 },
          },
        )
        gsap.utils.toArray<HTMLElement>('.stage').forEach((el, i) => {
          gsap.to(el, {
            scrollTrigger: {
              trigger: ref.current,
              start: () => `top+=${(i / stages.length) * (ref.current!.offsetHeight * 0.6)} 72%`,
              onEnter: () => el.classList.add('is-on'),
              onLeaveBack: () => el.classList.remove('is-on'),
            },
          })
        })
      }
      mm.add('(min-width: 768px)', () => build('scaleX'))
      mm.add('(max-width: 767px)', () => build('scaleY'))
    }, ref)
    return () => ctx.revert()
  }, [stages.length])

  const line = dark ? 'bg-cream/15' : 'bg-ink/12'
  return (
    <div ref={ref} className="relative">
      {/* track */}
      <div className={`absolute left-[11px] top-2 bottom-2 w-px md:left-0 md:right-0 md:top-[11px] md:bottom-auto md:h-px md:w-auto ${line}`} />
      <div className="progress-fill absolute left-[11px] top-2 bottom-2 w-px origin-top bg-coffee md:left-0 md:right-0 md:top-[11px] md:bottom-auto md:h-px md:w-auto md:origin-left" />
      <ol className="relative grid gap-12 md:grid-cols-4 md:gap-8">
        {stages.map((s) => (
          <li key={s.title} className="stage group relative pl-12 md:pl-0 md:pt-14">
            <span
              className={`absolute left-0 top-0 flex h-[23px] w-[23px] items-center justify-center border transition-colors duration-500 ${
                dark ? 'border-cream/30 bg-ink' : 'border-ink/25 bg-cream'
              } group-[.is-on]:border-coffee group-[.is-on]:bg-coffee`}
            >
              <span className={`h-1.5 w-1.5 rotate-45 transition-colors duration-500 ${dark ? 'bg-cream/40' : 'bg-ink/40'} group-[.is-on]:bg-cream`} />
            </span>
            <h3 className="text-[clamp(1.8rem,2.6vw,2.6rem)] font-medium leading-none tracking-[-0.045em] opacity-35 transition-opacity duration-700 group-[.is-on]:opacity-100">
              {s.title}
            </h3>
            <p className={`mt-4 max-w-[17rem] leading-relaxed ${dark ? 'text-cream/65' : 'text-ink/65'}`}>{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}
