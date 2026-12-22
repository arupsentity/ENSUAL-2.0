'use client'

import { useSyncExternalStore } from 'react'

/** One switch for all looping motion on the page: videos, tickers and the rotating question. */
let paused = false
const subs = new Set<() => void>()

export function setMotionPaused(next: boolean) {
  paused = next
  document.documentElement.toggleAttribute('data-motion-paused', next)
  subs.forEach((fn) => fn())
}

const subscribe = (fn: () => void) => {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
  subs.add(fn)
  mq.addEventListener('change', fn)
  return () => {
    subs.delete(fn)
    mq.removeEventListener('change', fn)
  }
}

export const useMotionPaused = () => useSyncExternalStore(subscribe, () => paused, () => false)
export const useReduced = () => useSyncExternalStore(subscribe, () => window.matchMedia('(prefers-reduced-motion: reduce)').matches, () => false)
