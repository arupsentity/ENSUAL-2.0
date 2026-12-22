'use client'

import { useEffect, useRef, useState } from 'react'
import { Link } from '../../lib/router'
import { MarkField } from '../motion/MarkField'
import { SERVICE_SHAPES } from '../motion/formations'

export interface WallItem {
  slug: string
  name: string
  pillar: string
  text: string
}

/** All services as one tall list. The field beside it rebuilds itself as whichever service is in focus. */
export function ServiceWall({ items }: { items: WallItem[] }) {
  const [active, setActive] = useState(0)
  const list = useRef<HTMLUListElement>(null)

  useEffect(() => {
    let raf = 0
    const pick = () => {
      raf = 0
      const mid = window.innerHeight * (window.innerWidth < 1024 ? 0.68 : 0.5)
      let best = 0
      let min = Infinity
      ;[...(list.current?.children ?? [])].forEach((n, i) => {
        const r = n.getBoundingClientRect()
        const d = Math.abs(r.top + r.height / 2 - mid)
        if (d < min) {
          min = d
          best = i
        }
      })
      setActive(best)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(pick)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  const s = items[active]
  return (
    <div className="wall">
      <ul ref={list} className="wall-list">
        {items.map((x, i) => (
          <li key={x.slug}>
            <Link to={`/services/${x.slug}`} className={`wall-link ${i === active ? 'is-on' : ''}`} onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)}>
              {x.name}
            </Link>
          </li>
        ))}
      </ul>
      <div className="wall-stage">
        <MarkField shapes={SERVICE_SHAPES[s.slug]} hold={2600} />
        <div className="wall-text">
          <p className="text-ember">{s.pillar}</p>
          <p className="mt-2 text-cream">{s.text}</p>
        </div>
      </div>
    </div>
  )
}
