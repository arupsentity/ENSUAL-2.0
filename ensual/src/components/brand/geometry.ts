/**
 * ENSUAL identity geometry. Single source of truth for the symbol and the
 * wordmark. Used by React components and by scripts/build-brand.ts, which
 * writes the static SVG assets in public/brand.
 *
 * The symbol: three sheared bars that read as an E. Each bar is a separate
 * performance engine; together they form one forward-leaning system. The
 * middle engine is split into a bar and a detached node: the point where
 * channels connect. The shear angle is the brand's acceleration angle and is
 * reused across the identity.
 */

export type Shape =
  | { kind: 'polygon'; points: [number, number][]; role?: 'bar' | 'node' }
  | { kind: 'path'; d: string; stroke?: number; tx?: number }

export const SHEAR = 0.3 // horizontal shift per unit of height
const BASE_Y = 40
const BASE_X = 6

const xl = (y: number) => BASE_X + (BASE_Y - y) * SHEAR

function shearedBar(y0: number, y1: number, start: number, length: number, role: 'bar' | 'node' = 'bar'): Shape {
  // start is measured from the sheared left edge
  return {
    kind: 'polygon',
    role,
    points: [
      [xl(y0) + start, y0],
      [xl(y0) + start + length, y0],
      [xl(y1) + start + length, y1],
      [xl(y1) + start, y1],
    ],
  }
}

/** Symbol on a 48 x 48 grid. Visual bounds: x 6 to 45.6, y 8 to 40. */
export const SYMBOL: Shape[] = [
  shearedBar(8, 15, 0, 30), // upper engine: longest, expansion
  shearedBar(20.5, 27.5, 0, 15.5), // middle engine
  shearedBar(20.5, 27.5, 19.5, 7, 'node'), // connection node
  shearedBar(33, 40, 0, 24), // foundation engine
]
export const SYMBOL_BOX = { x: 6, y: 8, w: 39.6, h: 32 }

/** Wordmark letters, cap height 20, stem weight 3.4. */
const W = 3.4
const H = 20
const rect = (x: number, y: number, w: number, h: number): Shape => ({
  kind: 'polygon',
  points: [
    [x, y],
    [x + w, y],
    [x + w, y + h],
    [x, y + h],
  ],
})
const move = (s: Shape, dx: number): Shape =>
  s.kind === 'polygon'
    ? { ...s, points: s.points.map(([x, y]) => [x + dx, y] as [number, number]) }
    : { ...s, tx: (s.tx ?? 0) + dx }

const LETTERS: { w: number; shapes: Shape[] }[] = [
  // E: echoes the symbol with a split middle stroke
  { w: 12, shapes: [rect(0, 0, W, H), rect(0, 0, 12, W), rect(0, 8.3, 6.8, W), rect(8.6, 8.3, 3.4, W), rect(0, H - W, 12, W)] },
  // N
  {
    w: 14,
    shapes: [
      rect(0, 0, W, H),
      rect(14 - W, 0, W, H),
      { kind: 'polygon', points: [[0, 0], [W + 0.7, 0], [14, H], [14 - W - 0.7, H]] },
    ],
  },
  // S: geometric, constant stroke
  {
    w: 13,
    shapes: [
      {
        kind: 'path',
        stroke: W,
        d: 'M 12.10 4.60 C 11.20 2.40 9.30 1.70 6.60 1.70 C 3.70 1.70 1.70 3.10 1.70 5.70 C 1.70 8.40 4.10 9.20 6.70 9.90 C 9.60 10.70 11.30 11.70 11.30 14.40 C 11.30 17.00 9.30 18.30 6.50 18.30 C 3.90 18.30 2.10 17.30 0.90 15.30',
      },
    ],
  },
  // U
  { w: 13.5, shapes: [{ kind: 'path', stroke: W, d: 'M 1.70 0.00 L 1.70 13.25 A 5.05 5.05 0 0 0 11.80 13.25 L 11.80 0.00' }] },
  // A: no crossbar, a connection node in the counter
  {
    w: 15,
    shapes: [
      { kind: 'path', d: 'M 0.00 20.00 L 6.20 0.00 L 8.80 0.00 L 15.00 20.00 L 11.50 20.00 L 7.50 6.60 L 3.50 20.00 Z' },
      { ...rect(6.0, 13.2, 3, 3), role: 'node' } as Shape,
    ],
  },
  // L
  { w: 11, shapes: [rect(0, 0, W, H), rect(0, H - W, 11, W)] },
]

const TRACKING = [6.4, 6.6, 6.4, 6.2, 5.2] // optical spacing between letters

export const WORDMARK: Shape[] = (() => {
  let x = 0
  const out: Shape[] = []
  LETTERS.forEach((l, i) => {
    l.shapes.forEach((s) => out.push(move(s, x)))
    x += l.w + (TRACKING[i] ?? 0)
  })
  return out
})()
export const WORDMARK_BOX = { w: LETTERS.reduce((a, l) => a + l.w, 0) + TRACKING.reduce((a, b) => a + b, 0), h: H }

export function shapeToSvg(s: Shape, color: string, nodeColor = color): string {
  if (s.kind === 'polygon') {
    const fill = s.role === 'node' ? nodeColor : color
    return `<polygon points="${s.points.map((p) => p.map((n) => +n.toFixed(2)).join(',')).join(' ')}" fill="${fill}"/>`
  }
  const t = s.tx ? ` transform="translate(${+s.tx.toFixed(2)} 0)"` : ''
  if (s.stroke) return `<path${t} d="${s.d}" fill="none" stroke="${color}" stroke-width="${s.stroke}" stroke-linecap="butt"/>`
  return `<path${t} d="${s.d}" fill="${color}"/>`
}
