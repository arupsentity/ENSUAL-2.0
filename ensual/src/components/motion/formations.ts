import { SYMBOL } from '../brand/geometry'

/**
 * Pictures the mark field can build. Each one draws on a 400 x 300 stage.
 * m() selects the main colour and a() the accent. The field samples the result
 * and sends one slanted piece of the Ensual mark to every filled cell.
 */
type C = CanvasRenderingContext2D
const M = '#ff0000'
const A = '#00ff00'
const m = (c: C) => ((c.fillStyle = M), (c.strokeStyle = M))
const a = (c: C) => ((c.fillStyle = A), (c.strokeStyle = A))
const line = (c: C, w: number, pts: number[][], close = false) => {
  c.lineWidth = w
  c.beginPath()
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)))
  if (close) c.closePath()
  c.stroke()
}
const poly = (c: C, pts: number[][]) => {
  c.beginPath()
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)))
  c.closePath()
  c.fill()
}
const disc = (c: C, x: number, y: number, r: number) => {
  c.beginPath()
  c.arc(x, y, r, 0, Math.PI * 2)
  c.fill()
}
const ring = (c: C, x: number, y: number, r: number, w: number, from = 0, to = Math.PI * 2) => {
  c.lineWidth = w
  c.beginPath()
  c.arc(x, y, r, from, to)
  c.stroke()
}
const box = (c: C, x: number, y: number, w: number, h: number, r = 10) => {
  c.beginPath()
  c.roundRect(x, y, w, h, r)
  c.fill()
}
const frame = (c: C, x: number, y: number, w: number, h: number, t: number, r = 16) => {
  c.lineWidth = t
  c.beginPath()
  c.roundRect(x, y, w, h, r)
  c.stroke()
}
const text = (c: C, s: string, size: number, y = 160, x = 200) => {
  const face = getComputedStyle(document.documentElement).getPropertyValue('--font-bagnard') || 'Georgia'
  c.font = `${size}px ${face}`
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.fillText(s, x, y)
}

const DRAW: Record<string, (c: C) => void> = {
  bars: (c) => {
    m(c)
    ;[70, 110, 155, 205].forEach((h, i) => box(c, 40 + i * 66, 285 - h, 48, h, 4))
    a(c)
    box(c, 304, 20, 52, 265, 4)
  },
  gap: (c) => {
    a(c)
    c.beginPath()
    c.moveTo(20, 245)
    c.bezierCurveTo(160, 225, 230, 160, 385, 15)
    c.lineTo(385, 170)
    c.bezierCurveTo(260, 176, 170, 205, 20, 262)
    c.fill()
    m(c)
    c.beginPath()
    c.moveTo(20, 275)
    c.bezierCurveTo(170, 218, 260, 190, 385, 184)
    c.lineTo(385, 290)
    c.lineTo(20, 290)
    c.fill()
  },
  rupee: (c) => {
    m(c)
    ring(c, 200, 150, 125, 26)
    a(c)
    line(c, 20, [[148, 92], [254, 92]])
    line(c, 20, [[148, 130], [254, 130]])
    c.lineWidth = 20
    c.beginPath()
    c.moveTo(150, 92)
    c.bezierCurveTo(240, 88, 240, 170, 152, 168)
    c.lineTo(228, 226)
    c.stroke()
  },
  search: (c) => {
    m(c)
    frame(c, 24, 30, 352, 78, 18, 39)
    ;[150, 200, 250].forEach((y, i) => box(c, 40, y, [300, 250, 200][i], 22, 4))
    a(c)
    ring(c, 318, 64, 17, 11)
    line(c, 12, [[330, 77], [346, 92]])
    box(c, 40, 150, 90, 22, 4)
  },
  magnify: (c) => {
    m(c)
    ring(c, 175, 125, 92, 28)
    line(c, 38, [[248, 200], [326, 278]])
    a(c)
    ;[34, 58, 86].forEach((h, i) => box(c, 126 + i * 36, 168 - h, 26, h, 3))
  },
  cursor: (c) => {
    a(c)
    poly(c, [[110, 20], [110, 250], [168, 196], [206, 285], [250, 266], [212, 180], [292, 176]])
  },
  infinity: (c) => {
    c.lineCap = 'round'
    c.lineWidth = 44
    m(c)
    c.beginPath()
    c.moveTo(200, 150)
    c.bezierCurveTo(140, 60, 45, 60, 45, 150)
    c.bezierCurveTo(45, 240, 140, 240, 200, 150)
    c.stroke()
    a(c)
    c.beginPath()
    c.moveTo(214, 128)
    c.bezierCurveTo(270, 60, 355, 60, 355, 150)
    c.bezierCurveTo(355, 240, 270, 240, 214, 172)
    c.stroke()
  },
  play: (c) => {
    m(c)
    frame(c, 40, 40, 320, 220, 26, 40)
    a(c)
    poly(c, [[160, 90], [160, 210], [262, 150]])
  },
  phone: (c) => {
    m(c)
    frame(c, 128, 14, 144, 272, 18, 26)
    box(c, 156, 176, 88, 16, 3)
    box(c, 156, 204, 60, 16, 3)
    a(c)
    box(c, 156, 50, 88, 108, 6)
  },
  network: (c) => {
    m(c)
    const n = [[70, 70], [330, 60], [60, 235], [340, 235], [200, 275]]
    n.forEach(([x, y]) => line(c, 10, [[200, 145], [x, y]]))
    n.forEach(([x, y]) => disc(c, x, y, 30))
    a(c)
    disc(c, 200, 145, 52)
  },
  person: (c) => {
    a(c)
    disc(c, 200, 82, 56)
    m(c)
    c.beginPath()
    c.moveTo(70, 288)
    c.bezierCurveTo(74, 130, 326, 130, 330, 288)
    c.fill()
  },
  cross: (c) => {
    m(c)
    poly(c, [[70, 20], [148, 20], [330, 280], [252, 280]])
    a(c)
    poly(c, [[262, 20], [326, 20], [138, 280], [74, 280]])
  },
  upvote: (c) => {
    a(c)
    poly(c, [[200, 12], [318, 140], [246, 140], [246, 216], [154, 216], [154, 140], [82, 140]])
    m(c)
    box(c, 82, 244, 236, 34, 6)
  },
  bubble: (c) => {
    m(c)
    frame(c, 34, 24, 332, 190, 28, 44)
    poly(c, [[92, 214], [176, 214], [92, 290]])
    a(c)
    ;[128, 200, 272].forEach((x) => disc(c, x, 119, 22))
  },
  shelf: (c) => {
    ;[92, 186, 280].forEach((y, r) => {
      m(c)
      box(c, 24, y, 352, 14, 2)
      ;[0, 1, 2, 3, 4, 5].forEach((i) => {
        if (r === 1 && (i === 2 || i === 3)) a(c)
        else m(c)
        const h = [58, 70, 48, 66][(i + r) % 4]
        box(c, 34 + i * 58, y - 6 - h, 40, h, 5)
      })
    })
  },
  bag: (c) => {
    m(c)
    poly(c, [[88, 100], [312, 100], [336, 288], [64, 288]])
    ring(c, 200, 100, 56, 20, Math.PI, Math.PI * 2)
    c.globalCompositeOperation = 'destination-out'
    c.lineWidth = 34
    ring(c, 200, 150, 54, 30, 0, Math.PI)
    c.globalCompositeOperation = 'source-over'
    a(c)
    ring(c, 200, 150, 54, 15, 0, Math.PI)
  },
  crates: (c) => {
    m(c)
    ;[[36, 196], [152, 196], [268, 196], [94, 98]].forEach(([x, y]) => box(c, x, y, 102, 88, 6))
    a(c)
    box(c, 210, 98, 102, 88, 6)
    box(c, 152, 6, 102, 82, 6)
  },
  ten: (c) => {
    m(c)
    text(c, '10', 300, 168)
    a(c)
    disc(c, 372, 266, 18)
  },
  pin: (c) => {
    a(c)
    c.beginPath()
    c.moveTo(200, 292)
    c.bezierCurveTo(80, 160, 92, 12, 200, 12)
    c.bezierCurveTo(308, 12, 320, 160, 200, 292)
    c.fill()
    c.globalCompositeOperation = 'destination-out'
    disc(c, 200, 112, 40)
    c.globalCompositeOperation = 'source-over'
    m(c)
    line(c, 14, [[24, 288], [128, 288]])
    line(c, 14, [[272, 288], [376, 288]])
  },
  bolt: (c) => {
    a(c)
    poly(c, [[242, 8], [98, 170], [188, 170], [154, 292], [304, 122], [212, 122]])
  },
  browser: (c) => {
    m(c)
    frame(c, 22, 24, 356, 254, 16, 18)
    box(c, 22, 62, 356, 12, 0)
    box(c, 50, 104, 140, 24, 3)
    box(c, 50, 142, 110, 14, 3)
    box(c, 50, 168, 124, 14, 3)
    a(c)
    box(c, 50, 208, 92, 34, 17)
    box(c, 218, 104, 130, 138, 6)
  },
  chip: (c) => {
    m(c)
    frame(c, 110, 60, 180, 180, 24, 18)
    ;[95, 150, 205].forEach((p) => {
      line(c, 14, [[p + 50, 8], [p + 50, 50]])
      line(c, 14, [[p + 50, 250], [p + 50, 292]])
      line(c, 14, [[52, p], [100, p]])
      line(c, 14, [[300, p], [348, p]])
    })
    a(c)
    box(c, 156, 106, 88, 88, 8)
  },
  loop: (c) => {
    m(c)
    ring(c, 200, 150, 105, 32, Math.PI * 0.62, Math.PI * 1.48)
    poly(c, [[180, 4], [262, 48], [186, 92]])
    a(c)
    ring(c, 200, 150, 105, 32, Math.PI * 1.7, Math.PI * 2.4)
    poly(c, [[222, 208], [214, 296], [136, 252]])
  },
  pie: (c) => {
    m(c)
    ring(c, 200, 152, 98, 62, Math.PI * 0.08, Math.PI * 1.42)
    a(c)
    ring(c, 212, 138, 98, 62, Math.PI * 1.5, Math.PI * 2)
  },
  funnel: (c) => {
    m(c)
    poly(c, [[30, 20], [370, 20], [326, 86], [74, 86]])
    poly(c, [[84, 102], [316, 102], [272, 168], [128, 168]])
    a(c)
    poly(c, [[138, 184], [262, 184], [230, 284], [170, 284]])
  },
  question: (c) => {
    m(c)
    c.lineWidth = 46
    c.beginPath()
    c.moveTo(118, 100)
    c.bezierCurveTo(118, 10, 286, 10, 284, 104)
    c.bezierCurveTo(282, 156, 200, 150, 200, 214)
    c.stroke()
    a(c)
    disc(c, 200, 264, 28)
  },
  logo: (c) => {
    for (const s of SYMBOL) {
      if (s.kind !== 'polygon') continue
      if (s.role === 'node') a(c)
      else m(c)
      poly(c, s.points.map(([x, y]) => [200 + (x - 25.8) * 9, 150 + (y - 24) * 9]))
    }
  },
}

export type Formation = keyof typeof DRAW | `text:${string}`

/** Which pictures each service builds. */
export const SERVICE_SHAPES: Record<string, Formation[]> = {
  'performance-marketing': ['bars', 'gap', 'rupee'],
  'marketplace-management': ['bag', 'crates', 'bars'],
  'quick-commerce': ['ten', 'pin', 'bolt'],
  'google-ads': ['search', 'cursor', 'bars'],
  'meta-ads': ['infinity', 'play', 'phone'],
  'linkedin-ads': ['network', 'person', 'bars'],
  'x-ads': ['cross', 'bubble', 'bolt'],
  'reddit-ads': ['upvote', 'bubble', 'network'],
  'retail-media': ['shelf', 'bag', 'rupee'],
  'website-development': ['browser', 'cursor', 'phone'],
  'ai-automation': ['chip', 'loop', 'bolt'],
}

export interface Cell {
  x: number
  y: number
  accent: boolean
}

const cache = new Map<string, Cell[]>()
export const COLS = 46
const PX = 400 / COLS
const PY = PX * 0.66

/** Filled cells for a picture, in stage units. */
export function cells(shape: Formation): Cell[] {
  const hit = cache.get(shape)
  if (hit) return hit
  const cv = document.createElement('canvas')
  cv.width = 400
  cv.height = 300
  const c = cv.getContext('2d', { willReadFrequently: true })!
  if (shape.startsWith('text:')) {
    const s = shape.slice(5)
    m(c)
    text(c, s, s.length > 1 ? 560 / s.length : 330, 165)
  } else DRAW[shape](c)
  const d = c.getImageData(0, 0, 400, 300).data
  const out: Cell[] = []
  for (let y = PY / 2; y < 300; y += PY)
    for (let x = PX / 2; x < 400; x += PX) {
      const i = (Math.floor(y) * 400 + Math.floor(x)) * 4
      if (d[i + 3] > 120) out.push({ x, y, accent: d[i + 1] > d[i] })
    }
  cache.set(shape, out)
  return out
}
