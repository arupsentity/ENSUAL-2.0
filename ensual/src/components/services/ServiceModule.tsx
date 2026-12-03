'use client'

import { MODULES } from './Modules'
import type { ServiceModule as ModuleKey } from '../../data/services'

/** Client boundary for the interactive service demonstrations. */
export function ServiceModule({ module }: { module: ModuleKey }) {
  const M = MODULES[module]
  if (!M) return null
  return (
    <div className={M.dark ? 'dark-surface on-dark p-6 md:p-10' : ''}>
      <M.C />
    </div>
  )
}
