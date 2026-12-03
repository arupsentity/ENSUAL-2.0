/**
 * Hero illustration: many scattered spend lines on the left converge into one
 * clear line on the right. It shows what Ensual does, turning fragmented
 * marketing activity into one measurable route to revenue. Pure SVG and CSS,
 * so it renders on the server and costs no JavaScript.
 */
const LINES = 11

export function HeroSignal() {
  const W = 1200
  const H = 560
  const cy = 300
  const paths = Array.from({ length: LINES }, (_, i) => {
    const t = i / (LINES - 1)
    const y0 = 40 + t * (H - 80)
    const wobble = (i % 2 ? 1 : -1) * (30 + (i * 17) % 50)
    return `M -20 ${y0} C 260 ${y0 + wobble}, 470 ${y0 - wobble * 0.6}, 700 ${cy + (y0 - cy) * 0.18} S 900 ${cy}, 1240 ${cy}`
  })
  return (
    <svg className="hero-signal" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="sig-fade" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#f5ecdd" stopOpacity="0" />
          <stop offset="0.35" stopColor="#f5ecdd" stopOpacity="0.22" />
          <stop offset="0.75" stopColor="#f5ecdd" stopOpacity="0.35" />
          <stop offset="1" stopColor="#f5ecdd" stopOpacity="0.1" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#sig-fade)" strokeWidth="1">
        {paths.map((d, i) => (
          <path key={i} d={d} pathLength={1} className="sig-line" style={{ animationDelay: `${0.25 + i * 0.07}s` }} />
        ))}
      </g>
      <path d={`M 700 ${cy} S 900 ${cy}, 1240 ${cy}`} pathLength={1} fill="none" stroke="#e07a3a" strokeWidth="2" className="sig-line sig-main" />
      <circle cx="700" cy={cy} r="5" fill="#e07a3a" className="sig-node" />
      <circle cx="700" cy={cy} r="5" fill="none" stroke="#e07a3a" className="sig-pulse" />
    </svg>
  )
}
