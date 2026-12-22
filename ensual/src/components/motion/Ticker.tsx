import type { ReactNode } from 'react'

/** Endless ticker. The second copy is decorative and hidden from assistive technology and the tab order. */
export function Ticker({ children, seconds = 40, reverse = false, className = '' }: { children: ReactNode; seconds?: number; reverse?: boolean; className?: string }) {
  return (
    <div className={`ticker ${className}`}>
      <div className="ticker-track" style={{ animationDuration: `${seconds}s`, animationDirection: reverse ? 'reverse' : undefined }}>
        <div className="ticker-set">{children}</div>
        <div className="ticker-set" aria-hidden="true" inert>
          {children}
        </div>
      </div>
    </div>
  )
}

/** The slanted node from the Ensual mark, used between ticker items. */
export const TickerNode = () => <span aria-hidden className="ticker-node" />
