import { MarkField } from './MarkField'
import type { Formation } from './formations'

const TONES = ['ember', 'light', 'dark', 'ember'] as const

/** Full-width cards that pile on top of each other while scrolling. */
export function StackCards({ items, shapes, step = false }: { items: { title: string; text: string }[]; shapes: Formation[]; step?: boolean }) {
  return (
    <ol className="stack">
      {items.map((m, i) => (
        <li key={m.title} className={`stack-card is-${TONES[i % 4]}`} style={{ top: `calc(6.5rem + ${i * 1.1}rem)` }}>
          <div>
            {step && <p className="text-lead">Step {i + 1}</p>}
            <p className="stack-title">{m.title}</p>
            <p className="mt-5 max-w-xl text-lead">{m.text}</p>
          </div>
          <MarkField shapes={[shapes[i % shapes.length]]} tone={TONES[i % 4]} />
        </li>
      ))}
    </ol>
  )
}
