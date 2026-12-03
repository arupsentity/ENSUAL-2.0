import { SYMBOL, SYMBOL_BOX, WORDMARK, WORDMARK_BOX, type Shape } from './geometry'

function ShapeEl({ s, node }: { s: Shape; node?: string }) {
  if (s.kind === 'polygon')
    return <polygon points={s.points.map((p) => p.join(',')).join(' ')} fill={s.role === 'node' && node ? node : 'currentColor'} />
  const t = s.tx ? `translate(${s.tx} 0)` : undefined
  return s.stroke ? (
    <path transform={t} d={s.d} fill="none" stroke="currentColor" strokeWidth={s.stroke} />
  ) : (
    <path transform={t} d={s.d} fill="currentColor" />
  )
}

/** The independent ENSUAL symbol. `node` optionally colours the connection node. */
export function Symbol({ className, node, title = 'ENSUAL' }: { className?: string; node?: string; title?: string }) {
  return (
    <svg viewBox={`${SYMBOL_BOX.x} ${SYMBOL_BOX.y} ${SYMBOL_BOX.w} ${SYMBOL_BOX.h}`} className={className} role="img" aria-label={title}>
      {SYMBOL.map((s, i) => (
        <ShapeEl key={i} s={s} node={node} />
      ))}
    </svg>
  )
}

export function Wordmark({ className, node }: { className?: string; node?: string }) {
  return (
    <svg viewBox={`0 0 ${WORDMARK_BOX.w} ${WORDMARK_BOX.h}`} className={className} role="img" aria-label="ENSUAL">
      {WORDMARK.map((s, i) => (
        <ShapeEl key={i} s={s} node={node} />
      ))}
    </svg>
  )
}

/** Primary horizontal logo: symbol plus wordmark, sized by height. */
export function Logo({ className = 'h-7', node }: { className?: string; node?: string }) {
  return (
    <span className={`inline-flex items-center gap-[0.42em] ${className}`} style={{ fontSize: 'inherit' }}>
      <Symbol className="h-full w-auto" node={node} />
      <Wordmark className="h-[50%] w-auto" node={node} />
    </span>
  )
}
