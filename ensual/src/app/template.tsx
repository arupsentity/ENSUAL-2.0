import type { ReactNode } from 'react'
import { PageWipe } from '../components/motion/PageWipe'

export default function Template({ children }: { children: ReactNode }) {
  return (
    <>
      <PageWipe />
      {children}
    </>
  )
}
