import type { ReactNode } from 'react'
import { Stage } from './Stage'
import { RiseTitle } from '../motion/Words'
import type { Formation } from '../motion/formations'

/** Interior page hero. Server rendered on the dark surface so the header can start in cream text. */
export function PageHero({
  title,
  accent,
  intro,
  shapes,
  ticker,
  children,
}: {
  title: string
  /** Trailing part of the title shown in ember */
  accent?: string
  intro?: ReactNode
  shapes: Formation[]
  ticker?: string[]
  children?: ReactNode
}) {
  return (
    <Stage shapes={shapes} ticker={ticker}>
      <h1 className="stage-title">
        <RiseTitle text={title} accent={accent} />
      </h1>
      {intro && (
        <div className="hero-fade stage-intro" style={{ animationDelay: '0.45s' }}>
          {intro}
        </div>
      )}
      {children}
    </Stage>
  )
}
