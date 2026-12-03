import type { ReactNode } from 'react'

/**
 * Interior page hero. Server rendered on the dark surface so the header can
 * start in cream text. The entrance is CSS only and respects reduced motion.
 */
export function PageHero({
  title,
  accent,
  intro,
  children,
}: {
  title: string
  /** Trailing part of the title shown in ember */
  accent?: string
  intro?: ReactNode
  children?: ReactNode
}) {
  const lead = accent && title.endsWith(accent) ? title.slice(0, -accent.length).trimEnd() : title
  return (
    <section className="dark-surface on-dark relative overflow-hidden">
      <div className="container-x pb-16 pt-36 md:pb-24 md:pt-44">
        <h1 className="hero-fade max-w-[16ch] text-h1">
          {lead}
          {accent && title.endsWith(accent) && (
            <>
              {' '}
              <span className="text-ember">{accent}</span>
            </>
          )}
        </h1>
        {intro && (
          <div className="hero-fade mt-10 max-w-2xl text-lead text-cream/75" style={{ animationDelay: '0.15s' }}>
            {intro}
          </div>
        )}
        {children}
      </div>
    </section>
  )
}
