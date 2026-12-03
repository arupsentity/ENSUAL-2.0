'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

/**
 * Reveals server-rendered elements marked with data-reveal-css as they enter
 * the viewport. Content stays visible when JavaScript is off, because the
 * hidden state only applies under the `.js` class that this component adds.
 */
export function RevealObserver() {
  const pathname = usePathname()
  useEffect(() => {
    document.documentElement.classList.add('js')
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    )
    document.querySelectorAll('[data-reveal-css]:not(.is-visible)').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [pathname])
  return null
}
