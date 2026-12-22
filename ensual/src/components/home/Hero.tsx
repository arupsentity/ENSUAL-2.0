'use client'

import { useEffect, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { LinkButton } from '../ui/Button'
import { LoopVideo } from '../motion/LoopVideo'
import { setMotionPaused, useMotionPaused, useReduced } from '../motion/motionState'

const QUESTIONS = [
  ['about your', 'ad spend?'],
  ['if your campaign', 'is performing?'],
  ['if your product', 'is in demand?'],
]
const HOLD = 3600

export function Hero() {
  const [i, setI] = useState(0)
  const [prev, setPrev] = useState(-1)
  const paused = useMotionPaused()
  const reduced = useReduced()
  const still = paused || reduced

  useEffect(() => {
    if (still) return
    const t = window.setTimeout(() => {
      setPrev(i)
      setI((i + 1) % QUESTIONS.length)
    }, HOLD)
    return () => window.clearTimeout(t)
  }, [i, still])

  return (
    <section className="hero dark-surface" aria-labelledby="hero-title">
      <LoopVideo name="hero" small="hero-sm" className="hero-film" eager />
      <div className="hero-shade" />
      <div className="container-x hero-inner">
        <h1 id="hero-title" className="hero-title">
          <span className="sr-only">Are you still thinking about your ad spend, if your campaign is performing, or if your product is in demand?</span>
          <span aria-hidden>
            <span className="hero-line">
              <span style={{ animationDelay: '0.05s' }}>Are you </span>
            </span>
            <span className="hero-line">
              <span style={{ animationDelay: '0.14s' }}>still thinking</span>
            </span>
            <span className="hero-q">
              {QUESTIONS.map((q, n) => (
                <span key={n} className={`hero-q-item ${n === i ? 'is-on' : n === prev ? 'is-off' : ''}`}>
                  {q.map((line) => (
                    <span key={line} className="hero-q-line">
                      <span>
                        {line}
                        {line.endsWith('?') && <i data-coin className="coin-stop hero-coin" />}
                      </span>
                    </span>
                  ))}
                </span>
              ))}
            </span>
          </span>
        </h1>
        <div className="hero-foot hero-fade" style={{ animationDelay: '0.5s' }}>
          <p className="max-w-xl text-lead text-cream">
            Show us the numbers. We run ads, marketplaces and quick commerce for brands in India, the UAE and the Middle East, and we will tell you what is working, what is not and what to fix first.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <LinkButton to="/contact" variant="ember">
              Discuss your growth
            </LinkButton>
            <LinkButton to="/media-planner" variant="outline-light" arrow={false}>
              Build your media plan
            </LinkButton>
            {!reduced && (
              <button type="button" className="motion-toggle" onClick={() => setMotionPaused(!paused)} aria-label={paused ? 'Play motion on this page' : 'Pause motion on this page'}>
                {paused ? <Play aria-hidden size={18} /> : <Pause aria-hidden size={18} />}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
