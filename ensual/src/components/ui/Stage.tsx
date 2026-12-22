import type { ReactNode } from 'react'
import { MarkField } from '../motion/MarkField'
import type { Formation } from '../motion/formations'
import { Ticker, TickerNode } from '../motion/Ticker'
import { Fragment } from 'react'

/** Dark opening scene for inner pages: words on the left, the mark field building pictures on the right. */
export function Stage({ shapes, children, ticker }: { shapes: Formation[]; children: ReactNode; ticker?: string[] }) {
  return (
    <>
      <section className="stage dark-surface on-dark">
        <div className="container-x stage-inner">{children}</div>
        <MarkField shapes={shapes} className="stage-field" />
      </section>
      {ticker && (
        <div className="ticker-band" aria-hidden="true">
          <Ticker seconds={Math.max(30, ticker.length * 7)}>
            {ticker.map((t) => (
              <Fragment key={t}>
                <span className="ticker-word">{t}</span>
                <TickerNode />
              </Fragment>
            ))}
          </Ticker>
        </div>
      )}
    </>
  )
}
