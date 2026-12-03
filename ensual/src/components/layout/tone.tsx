'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

type Tone = 'light' | 'dark' | 'split'
const Ctx = createContext<{ tone: Tone; setTone: (t: Tone) => void }>({ tone: 'light', setTone: () => {} })

export function ToneProvider({ children }: { children: ReactNode }) {
  const [tone, setTone] = useState<Tone>('light')
  return <Ctx.Provider value={{ tone, setTone }}>{children}</Ctx.Provider>
}

export const useHeaderTone = () => useContext(Ctx)

/** Pages with a dark hero call this so the header renders in cream over it. */
export function useDarkHeader(dark: boolean | 'split' = true) {
  const { setTone } = useContext(Ctx)
  useEffect(() => {
    setTone(dark === 'split' ? 'split' : dark ? 'dark' : 'light')
    return () => setTone('light')
  }, [dark, setTone])
}

/** Drop-in for server components: renders nothing, switches the header to cream text over a dark hero. */
export function DarkHeader() {
  useDarkHeader(true)
  return null
}
