import { fmtNum, OBJECTIVES, pct, type Plan } from '../../lib/planner'
import { SYMBOL, SYMBOL_BOX } from '../brand/geometry'
import { SITE } from '../../data/site'

/** Builds a branded, text based PDF of the plan. jsPDF is loaded only when requested. */
export async function downloadPlanPdf(plan: Plan) {
  const { jsPDF } = await import('jspdf')
  const doc = new jsPDF({ unit: 'pt', format: 'a4' })
  const W = doc.internal.pageSize.getWidth()
  const H = doc.internal.pageSize.getHeight()
  const M = 48
  let y = M
  const c = plan.currency
  // jsPDF core fonts do not include ₹ and other symbols; use ISO codes in the PDF
  const money = (n: number) => `${c.code} ${new Intl.NumberFormat(c.locale, { maximumFractionDigits: n < 100 ? 2 : 0 }).format(n)}`

  const ink: [number, number, number] = [26, 18, 13]
  const coffee: [number, number, number] = [112, 81, 61]
  const muted: [number, number, number] = [110, 92, 77]
  const ember: [number, number, number] = [163, 70, 26]

  const header = () => {
    doc.setFillColor(...ink)
    doc.rect(0, 0, W, 64, 'F')
    // symbol from the identity geometry
    const s = 0.6
    SYMBOL.forEach((sh) => {
      if (sh.kind !== 'polygon') return
      const pts = sh.points.map(([px, py]) => [M + (px - SYMBOL_BOX.x) * s, 18 + (py - SYMBOL_BOX.y) * s])
      doc.setFillColor(...(sh.role === 'node' ? coffee : ([245, 236, 221] as [number, number, number])))
      const rel = pts.slice(1).map((p, i) => [p[0] - pts[i][0], p[1] - pts[i][1]])
      doc.lines(rel, pts[0][0], pts[0][1], [1, 1], 'F', true)
    })
    doc.setTextColor(245, 236, 221)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(12)
    doc.text('E N S U A L', M + 34, 37)
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(8)
    doc.text('INDICATIVE MEDIA PLAN', W - M, 37, { align: 'right' })
    y = 96
  }
  const footer = () => {
    doc.setFontSize(7)
    doc.setTextColor(...muted)
    doc.text(`${SITE.email}  ·  ${SITE.phone}  ·  ${SITE.url.replace('https://', '')}`, M, H - 28)
    doc.text('Illustrative estimates from editable assumptions. Not guaranteed results.', W - M, H - 28, { align: 'right' })
  }
  const ensure = (h: number) => {
    if (y + h > H - 60) {
      footer()
      doc.addPage()
      header()
    }
  }
  const h2 = (t: string) => {
    ensure(40)
    y += 10
    doc.setDrawColor(...muted)
    doc.setLineWidth(0.3)
    doc.line(M, y, W - M, y)
    y += 18
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(10)
    doc.setTextColor(...ember)
    doc.text(t.toUpperCase(), M, y)
    y += 16
  }
  const para = (t: string, size = 9.5, color = ink) => {
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(size)
    doc.setTextColor(...color)
    const lines = doc.splitTextToSize(t, W - M * 2)
    ensure(lines.length * size * 1.4)
    doc.text(lines, M, y)
    y += lines.length * size * 1.4 + 4
  }
  const bullets = (arr: string[]) => arr.forEach((b) => para(`·  ${b}`))

  header()
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(22)
  doc.setTextColor(...ink)
  doc.text(plan.input.company || 'Your business', M, y)
  y += 20
  para(`Prepared ${new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}${plan.input.website ? `  ·  ${plan.input.website}` : ''}`, 9, muted)

  h2('Summary')
  const t = plan.totals
  const kv: [string, string][] = [
    ['Objectives', OBJECTIVES.filter((o) => plan.input.objectives.includes(o.id)).map((o) => o.label).join(', ') || 'Not set'],
    ['Monthly investment', money(t.monthly)],
    ['Daily investment', money(t.daily)],
    ['Duration', `${plan.input.durationMonths} months, ${money(t.total)} total`],
    ['Funnel allocation', `Awareness ${pct(plan.funnel.upper)}  ·  Consideration ${pct(plan.funnel.mid)}  ·  Conversion ${pct(plan.funnel.lower)}`],
    ['Est. monthly impressions', fmtNum(t.impressions, false)],
    ['Est. deduplicated reach', fmtNum(t.reachDedup, false)],
    ['Est. monthly clicks', fmtNum(t.clicks, false)],
    ...(t.conversions !== null ? ([['Est. monthly conversions', fmtNum(t.conversions, false)]] as [string, string][]) : []),
  ]
  kv.forEach(([k, v]) => {
    ensure(16)
    doc.setFontSize(9)
    doc.setTextColor(...muted)
    doc.text(k, M, y)
    doc.setTextColor(...ink)
    doc.text(doc.splitTextToSize(v, W - M * 2 - 160), M + 160, y)
    y += 15
  })

  h2('Platform allocation and forecast (monthly)')
  const cols = ['Platform', 'Share', 'Budget', 'CPM', 'CTR', 'CPC', 'Impr.', 'Clicks', 'Conv.']
  const xs = [M, M + 92, M + 130, M + 205, M + 262, M + 298, M + 350, M + 410, M + 460]
  doc.setFontSize(7.5)
  doc.setTextColor(...muted)
  cols.forEach((h, i) => doc.text(h, xs[i], y))
  y += 12
  plan.lines.forEach((l) => {
    ensure(14)
    doc.setTextColor(...ink)
    const row = [
      l.name,
      pct(l.share),
      money(l.monthly),
      money(l.pick.cpm),
      `${l.pick.ctr.toFixed(2)}%`,
      money(l.cpc),
      fmtNum(l.impressions),
      fmtNum(l.clicks),
      l.conversions === null ? 'n/a' : fmtNum(l.conversions),
    ]
    row.forEach((v, i) => doc.text(String(v), xs[i], y))
    y += 13
  })

  h2('Per-platform metrics in full detail (monthly, computed not random)')
  plan.lines.forEach((l) =>
    para(
      `${l.name}: share ${pct(l.share)}, budget ${money(l.monthly)}/mo (${money(l.daily)}/day, ${money(l.total)} total), ` +
        `CPM ${money(l.pick.cpm)}, CPC ${money(l.cpc)}, CTR ${l.pick.ctr.toFixed(2)}%, CVR ${l.pick.cvr.toFixed(2)}%, ` +
        `impressions ${fmtNum(l.impressions)}, reach ${fmtNum(l.reach)}, clicks ${fmtNum(l.clicks)}, conversions ${l.conversions === null ? 'n/a' : fmtNum(l.conversions)}, ` +
        `CPA ${l.cpa === null ? 'n/a' : money(l.cpa)}, ` +
        `funnel awareness ${pct(l.stageSplit.upper)} / consideration ${pct(l.stageSplit.mid)} / conversion ${pct(l.stageSplit.lower)}, ` +
        `range impressions ${fmtNum(l.range.impressions[0])}-${fmtNum(l.range.impressions[1])}, clicks ${fmtNum(l.range.clicks[0])}-${fmtNum(l.range.clicks[1])}, ` +
        `conversions ${l.range.conversions ? `${fmtNum(l.range.conversions[0])}-${fmtNum(l.range.conversions[1])}` : 'n/a'}, ` +
        `CPM assumption ${money(l.cpm[0])}-${money(l.cpm[1])}, CTR ${l.ctr[0]}-${l.ctr[1]}%, CVR ${l.cvr[0]}-${l.cvr[1]}%, frequency ${l.frequency}`,
      8.5,
    ),
  )

  h2('Campaign architecture')
  plan.lines.forEach((l) => {
    para(l.name, 9.5, coffee)
    bullets(l.structure)
  })
  h2('Audience strategy')
  bullets(plan.audience)
  h2('Creative requirements')
  plan.lines.forEach((l) => para(`${l.name}: ${l.creative.join(', ')}`))
  h2('Measurement framework')
  bullets(plan.measurement)
  h2('Testing recommendations')
  bullets(plan.testing)
  h2('Strategic recommendations')
  bullets(plan.recommendations)
  if (plan.warnings.length) {
    h2('Notes')
    bullets(plan.warnings)
  }
  h2('Assumptions and formulas')
  para(`Values are illustrative planning assumptions adjusted for market and industry, not verified benchmarks.`, 8.5, muted)
  plan.lines.forEach((l) =>
    para(`${l.name}: CPM ${money(l.cpm[0])} to ${money(l.cpm[1])}, CTR ${l.ctr[0]} to ${l.ctr[1]}%, CVR ${l.cvr[0]} to ${l.cvr[1]}%, frequency ${l.frequency}`, 8.5),
  )
  bullets(plan.formulas)
  footer()
  doc.save(`Ensual-media-plan${plan.input.company ? '-' + plan.input.company.replace(/[^a-z0-9]+/gi, '-').toLowerCase() : ''}.pdf`)
}
