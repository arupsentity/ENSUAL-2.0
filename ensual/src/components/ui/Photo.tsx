'use client'

import { useLayoutEffect, useRef, useState } from 'react'
import { img } from '../../data/site'
import { gsap, reducedMotion } from '../../lib/gsap'

/**
 * Editorial photograph with the ENSUAL tone treatment, a mask reveal on
 * scroll and optional subtle parallax. Lazy loads with a responsive srcset.
 */
export function Photo({
  id,
  alt,
  className = '',
  imgClassName = '',
  parallax = false,
  reveal = true,
  priority = false,
  sizes = '(min-width: 1024px) 50vw, 100vw',
}: {
  id: string
  alt: string
  className?: string
  imgClassName?: string
  parallax?: boolean
  reveal?: boolean
  priority?: boolean
  sizes?: string
}) {
  const wrap = useRef<HTMLDivElement>(null)
  const im = useRef<HTMLImageElement>(null)
  const [broken, setBroken] = useState(false)
  useLayoutEffect(() => {
    if (!wrap.current || reducedMotion()) return
    const ctx = gsap.context(() => {
      if (reveal)
        gsap.fromTo(
          wrap.current,
          { clipPath: 'inset(10% 0% 10% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.4,
            ease: 'expo.out',
            scrollTrigger: { trigger: wrap.current, start: 'top 92%', once: true },
          },
        )
      if (parallax && im.current)
        gsap.fromTo(
          im.current,
          { yPercent: -5 },
          { yPercent: 5, ease: 'none', scrollTrigger: { trigger: wrap.current, start: 'top bottom', end: 'bottom top', scrub: true } },
        )
    }, wrap)
    return () => ctx.revert()
  }, [parallax, reveal])
  return (
    <div ref={wrap} className={`relative overflow-hidden bg-ink-3 ${className}`}>
      <img
        ref={im}
        src={img(id, 1400)}
        srcSet={[640, 1000, 1400, 2000].map((w) => `${img(id, w)} ${w}w`).join(', ')}
        sizes={sizes}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        referrerPolicy="no-referrer"
        onError={() => setBroken(true)}
        onLoad={() => setBroken(false)}
        className={`img-treat h-full w-full object-cover ${parallax ? 'scale-[1.12]' : ''} ${imgClassName} ${broken ? 'opacity-0' : ''}`}
      />
    </div>
  )
}
