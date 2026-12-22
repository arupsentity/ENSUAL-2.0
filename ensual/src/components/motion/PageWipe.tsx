'use client'

import { useEffect, useState } from 'react'

let first = true

/** The three bars of the mark sweep away when moving between pages. Skipped on the first load. */
export function PageWipe() {
  const [on, setOn] = useState(false)
  useEffect(() => {
    if (first) {
      first = false
      return
    }
    setOn(true)
    const t = window.setTimeout(() => setOn(false), 1100)
    return () => window.clearTimeout(t)
  }, [])
  if (!on) return null
  return (
    <div className="page-wipe" aria-hidden>
      <i />
      <i />
      <i />
    </div>
  )
}
