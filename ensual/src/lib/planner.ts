import { CURRENCIES, INDUSTRIES, MARKETS, PLATFORM_ASSUMPTIONS, type PlatformAssumption, type Range, type Stage } from './benchmarks'

export const OBJECTIVES = [
  { id: 'awareness', label: 'Awareness', stages: { upper: 1, mid: 0, lower: 0 }, converts: false },
  { id: 'reach', label: 'Reach', stages: { upper: 1, mid: 0, lower: 0 }, converts: false },
  { id: 'traffic', label: 'Website traffic', stages: { upper: 0.2, mid: 0.8, lower: 0 }, converts: false },
  { id: 'leads', label: 'Lead generation', stages: { upper: 0.1, mid: 0.3, lower: 0.6 }, converts: true },
  { id: 'purchases', label: 'E-commerce purchases', stages: { upper: 0.1, mid: 0.25, lower: 0.65 }, converts: true },
  { id: 'installs', label: 'App installs', stages: { upper: 0.1, mid: 0.2, lower: 0.7 }, converts: true },
  { id: 'marketplace', label: 'Marketplace sales', stages: { upper: 0.05, mid: 0.25, lower: 0.7 }, converts: true },
  { id: 'b2b', label: 'B2B demand generation', stages: { upper: 0.3, mid: 0.35, lower: 0.35 }, converts: true },
  { id: 'store', label: 'Store visits', stages: { upper: 0.4, mid: 0.6, lower: 0 }, converts: false },
] as const
export type ObjectiveId = (typeof OBJECTIVES)[number]['id']

export interface PlanInput {
  company: string
  website: string
  industry: string
  businessType: string
  market: string
  geography: string
  product: string
  aov?: number
  monthlyRevenue?: number
  objectives: ObjectiveId[]
  platforms: string[]
  budgetMode: 'monthly' | 'daily'
  monthlyBudget: number // in selected currency
  durationMonths: number
  currency: string
  ageGroup: string
  gender: string
  location: string
  audienceType: string
  existingCustomers: 'yes' | 'no' | 'some'
  newCustomerFocus: number // 0..100 share of effort on acquisition
  retargeting: boolean
  creative: 'ready' | 'partial' | 'none'
  landingPage: 'ready' | 'partial' | 'none'
  brief: string
}

export interface Overrides {
  /** values in plan currency where monetary */
  platforms: Record<string, Partial<{ cpm: Range; ctr: Range; cvr: Range; frequency: number; share: number }>>
  overlap: number // % assumed audience overlap across platforms
  scenario: 'conservative' | 'base' | 'optimistic'
  fx: Record<string, number>
}

export const defaultOverrides = (): Overrides => ({ platforms: {}, overlap: 35, scenario: 'base', fx: {} })

export const defaultInput = (): PlanInput => ({
  company: '',
  website: '',
  industry: 'home',
  businessType: 'D2C brand',
  market: 'IN',
  geography: 'Pan India',
  product: '',
  aov: undefined,
  monthlyRevenue: undefined,
  objectives: ['purchases'],
  platforms: ['meta', 'google', 'amazon'],
  budgetMode: 'monthly',
  monthlyBudget: 500000,
  durationMonths: 3,
  currency: 'INR',
  ageGroup: '25-44',
  gender: 'All',
  location: '',
  audienceType: 'Consumers',
  existingCustomers: 'some',
  newCustomerFocus: 70,
  retargeting: true,
  creative: 'partial',
  landingPage: 'ready',
  brief: '',
})

export const DAYS_PER_MONTH = 30.4

export interface EffectiveAssumption {
  id: string
  name: string
  group: PlatformAssumption['group']
  cpm: Range // plan currency
  ctr: Range
  cvr: Range
  frequency: number
  minMonthly: number // plan currency
  available: boolean
}

export interface PlatformLine extends EffectiveAssumption {
  share: number // 0..1
  monthly: number
  daily: number
  total: number
  stageSplit: Record<Stage, number>
  pick: { cpm: number; ctr: number; cvr: number }
  impressions: number
  reach: number
  clicks: number
  cpc: number
  conversions: number | null
  cpa: number | null
  range: { conversions: Range | null; clicks: Range; impressions: Range }
  belowMinimum: boolean
  structure: string[]
  creative: string[]
}

export interface Plan {
  input: PlanInput
  currency: (typeof CURRENCIES)[number] & { perUsd: number }
  funnel: Record<Stage, number>
  lines: PlatformLine[]
  totals: {
    monthly: number
    daily: number
    total: number
    impressions: number
    clicks: number
    conversions: number | null
    reachSum: number
    reachDedup: number
    revenue: number | null
    roas: number | null
    blendedCpm: number
    blendedCpc: number
    blendedCtr: number
    blendedCvr: number | null
  }
  converts: boolean
  audience: string[]
  measurement: string[]
  testing: string[]
  recommendations: string[]
  warnings: string[]
  formulas: string[]
}

const mid = (r: Range) => (r[0] + r[1]) / 2
const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n))

export function getCurrency(code: string, ov?: Overrides) {
  const c = CURRENCIES.find((x) => x.code === code) ?? CURRENCIES[0]
  return { ...c, perUsd: ov?.fx[c.code] ?? c.perUsd }
}

export function effectiveAssumptions(input: PlanInput, ov: Overrides): EffectiveAssumption[] {
  const market = MARKETS.find((m) => m.id === input.market) ?? MARKETS[0]
  const ind = INDUSTRIES.find((i) => i.id === input.industry) ?? INDUSTRIES[INDUSTRIES.length - 1]
  const fx = getCurrency(input.currency, ov).perUsd
  return PLATFORM_ASSUMPTIONS.map((p) => {
    const o = ov.platforms[p.id] ?? {}
    const costMult = market.cpmMultiplier * ind.cpmMultiplier * fx
    const cpm: Range = o.cpm ?? [round2(p.cpm[0] * costMult), round2(p.cpm[1] * costMult)]
    const cvrBase: Range = [p.cvr[0] * ind.cvrMultiplier, p.cvr[1] * ind.cvrMultiplier]
    return {
      id: p.id,
      name: p.name,
      group: p.group,
      cpm,
      ctr: o.ctr ?? p.ctr,
      cvr: o.cvr ?? [round2(cvrBase[0]), round2(cvrBase[1])],
      frequency: o.frequency ?? p.frequency,
      minMonthly: p.minMonthlyUsd * market.cpmMultiplier * fx * 1.5,
      available: !p.markets || p.markets.includes(input.market) || input.market === 'GL',
    }
  })
}

const round2 = (n: number) => Math.round(n * 100) / 100

/** Funnel shares from the chosen objectives, adjusted for retargeting and acquisition focus. */
export function funnelFrom(input: PlanInput): Record<Stage, number> {
  const objs = OBJECTIVES.filter((o) => input.objectives.includes(o.id))
  const f = { upper: 0, mid: 0, lower: 0 }
  if (!objs.length) return { upper: 0.34, mid: 0.33, lower: 0.33 }
  for (const o of objs) {
    f.upper += o.stages.upper
    f.mid += o.stages.mid
    f.lower += o.stages.lower
  }
  // acquisition focus shifts weight up the funnel; retargeting needs some lower funnel budget
  const acq = input.newCustomerFocus / 100
  f.upper *= 0.8 + acq * 0.4
  if (input.retargeting) f.lower += 0.1
  if (input.existingCustomers === 'no') f.lower *= 0.85
  const sum = f.upper + f.mid + f.lower
  return { upper: f.upper / sum, mid: f.mid / sum, lower: f.lower / sum }
}

export function buildPlan(input: PlanInput, ov: Overrides): Plan {
  const currency = getCurrency(input.currency, ov)
  const funnel = funnelFrom(input)
  const all = effectiveAssumptions(input, ov)
  const selected = all.filter((a) => input.platforms.includes(a.id))
  const objs = OBJECTIVES.filter((o) => input.objectives.includes(o.id))
  const converts = objs.some((o) => o.converts)
  const warnings: string[] = []

  // 1. allocation: platform weight = sum over stages of funnel share x platform fit
  const fitOf = (id: string) => PLATFORM_ASSUMPTIONS.find((p) => p.id === id)!.fit
  const raw = selected.map((a) => {
    const fit = fitOf(a.id)
    return (['upper', 'mid', 'lower'] as Stage[]).reduce((s, st) => s + funnel[st] * fit[st], 0) * (a.available ? 1 : 0)
  })
  const rawSum = raw.reduce((a, b) => a + b, 0) || 1
  let shares = raw.map((r) => r / rawSum)
  // manual share overrides (percent). Remaining share is spread proportionally over the rest.
  const fixed = selected.map((a) => ov.platforms[a.id]?.share)
  const fixedSum = fixed.reduce<number>((s, v) => s + (v ?? 0), 0) / 100
  if (fixed.some((v) => v !== undefined)) {
    const freeRaw = shares.reduce((s, v, i) => s + (fixed[i] === undefined ? v : 0), 0) || 1
    const remaining = Math.max(0, 1 - fixedSum)
    shares = shares.map((v, i) => (fixed[i] !== undefined ? fixed[i]! / 100 : (v / freeRaw) * remaining))
    if (fixedSum > 1.0001) warnings.push('Manual allocations exceed 100 percent. Shares have been normalised.')
    const s = shares.reduce((a, b) => a + b, 0) || 1
    shares = shares.map((v) => v / s)
  }

  const monthly = Math.max(0, input.monthlyBudget)
  const total = monthly * input.durationMonths

  const pickIdx = ov.scenario === 'conservative' ? 0 : ov.scenario === 'optimistic' ? 1 : -1
  const pickCost = (r: Range) => (pickIdx === -1 ? mid(r) : pickIdx === 0 ? r[1] : r[0]) // conservative = higher cost
  const pickRate = (r: Range) => (pickIdx === -1 ? mid(r) : r[pickIdx]) // conservative = lower rates

  const lines: PlatformLine[] = selected.map((a, i) => {
    const share = shares[i]
    const m = monthly * share
    const fit = fitOf(a.id)
    const st = (['upper', 'mid', 'lower'] as Stage[]).map((s) => funnel[s] * fit[s])
    const sts = st.reduce((x, y) => x + y, 0) || 1
    const stageSplit = { upper: st[0] / sts, mid: st[1] / sts, lower: st[2] / sts }
    const pick = { cpm: pickCost(a.cpm), ctr: pickRate(a.ctr), cvr: pickRate(a.cvr) }
    const impressions = (m / pick.cpm) * 1000
    const clicks = impressions * (pick.ctr / 100)
    // conversions only from the share of budget working toward conversion objectives
    const convWeight = converts ? stageSplit.lower + stageSplit.mid * 0.5 : 0
    const conversions = converts ? clicks * (pick.cvr / 100) * clamp(convWeight * 1.4, 0.2, 1) : null
    const reach = impressions / Math.max(1, a.frequency)
    const impLo = (m / a.cpm[1]) * 1000
    const impHi = (m / a.cpm[0]) * 1000
    const clkLo = impLo * (a.ctr[0] / 100)
    const clkHi = impHi * (a.ctr[1] / 100)
    const cw = clamp(convWeight * 1.4, 0.2, 1)
    const belowMinimum = m > 0 && m < a.minMonthly
    if (belowMinimum)
      warnings.push(`${a.name} receives less than the suggested learning budget of about ${fmtMoney(a.minMonthly, currency)} per month. Consider fewer platforms.`)
    return {
      ...a,
      share,
      monthly: m,
      daily: m / DAYS_PER_MONTH,
      total: m * input.durationMonths,
      stageSplit,
      pick,
      impressions,
      reach,
      clicks,
      cpc: clicks ? m / clicks : 0,
      conversions,
      cpa: conversions ? m / conversions : null,
      range: {
        impressions: [impLo, impHi],
        clicks: [clkLo, clkHi],
        conversions: converts ? [clkLo * (a.cvr[0] / 100) * cw, clkHi * (a.cvr[1] / 100) * cw] : null,
      },
      belowMinimum,
      structure: structureFor(a.id, input),
      creative: creativeFor(a.id),
    }
  })

  const unavailable = selected.filter((a) => !a.available)
  for (const u of unavailable) warnings.push(`${u.name} is not typically available in the selected market and has been allocated no budget.`)
  if (!selected.length) warnings.push('Select at least one platform to build a plan.')
  if (!objs.length) warnings.push('Select at least one objective. A balanced funnel has been assumed.')
  if (input.landingPage === 'none' && converts) warnings.push('Conversion objectives need a landing page or marketplace listing. Budget efficiency will be limited until one exists.')

  const impressions = sum(lines.map((l) => l.impressions))
  const clicks = sum(lines.map((l) => l.clicks))
  const conversions = converts ? sum(lines.map((l) => l.conversions ?? 0)) : null
  const reachSum = sum(lines.map((l) => l.reach))
  const maxReach = Math.max(0, ...lines.map((l) => l.reach))
  const reachDedup = Math.max(maxReach, reachSum * (1 - ov.overlap / 100))
  const purchaseLike = input.objectives.some((o) => o === 'purchases' || o === 'marketplace')
  const revenue = purchaseLike && input.aov && conversions ? conversions * input.aov : null

  return {
    input,
    currency,
    funnel,
    lines,
    converts,
    totals: {
      monthly,
      daily: monthly / DAYS_PER_MONTH,
      total,
      impressions,
      clicks,
      conversions,
      reachSum,
      reachDedup,
      revenue,
      roas: revenue && monthly ? revenue / monthly : null,
      blendedCpm: impressions ? (monthly / impressions) * 1000 : 0,
      blendedCpc: clicks ? monthly / clicks : 0,
      blendedCtr: impressions ? (clicks / impressions) * 100 : 0,
      blendedCvr: conversions !== null && clicks ? (conversions / clicks) * 100 : null,
    },
    audience: audienceFor(input),
    measurement: measurementFor(input, converts),
    testing: testingFor(input),
    recommendations: recommendationsFor(input, lines, funnel),
    warnings,
    formulas: [
      'Monthly platform budget = Monthly budget × Platform share',
      'Impressions = Budget ÷ CPM × 1,000',
      'Clicks = Impressions × CTR',
      'Conversions = Clicks × Conversion rate × Conversion weighted share of budget',
      'Platform reach = Impressions ÷ Frequency assumption',
      `Deduplicated reach = max(largest platform reach, Σ platform reach × (1 − ${ov.overlap}% overlap))`,
      'Daily budget = Monthly budget ÷ 30.4',
    ],
  }
}

const sum = (a: number[]) => a.reduce((x, y) => x + y, 0)

export function fmtMoney(n: number, c: { code: string; symbol: string; locale: string }, compact = false) {
  if (!isFinite(n)) return 'N/A'
  return new Intl.NumberFormat(c.locale, {
    style: 'currency',
    currency: c.code,
    maximumFractionDigits: n < 100 ? 2 : 0,
    notation: compact && n >= 100000 ? 'compact' : 'standard',
  }).format(n)
}
export function fmtNum(n: number | null, compact = true) {
  if (n === null || !isFinite(n)) return 'N/A'
  return new Intl.NumberFormat('en-IN', { maximumFractionDigits: n < 10 ? 1 : 0, notation: compact && n >= 10000 ? 'compact' : 'standard' }).format(n)
}

function structureFor(id: string, input: PlanInput): string[] {
  const conv = input.objectives.some((o) => ['purchases', 'leads', 'installs', 'marketplace', 'b2b'].includes(o))
  const map: Record<string, string[]> = {
    meta: [
      conv ? 'Advantage+ sales or leads campaign for prospecting with broad targeting' : 'Reach and awareness campaign with frequency cap',
      'Manual campaign for structured creative testing with fixed budgets',
      input.retargeting ? 'Retargeting campaign: 7, 30 and 90 day site and engagement audiences' : 'Engagement audiences built for later retargeting',
    ],
    google: [
      'Brand search campaign with exact and phrase match',
      'Non brand search split by intent theme and margin tier',
      input.objectives.includes('purchases') ? 'Performance Max or Shopping by product margin group' : 'Demand Gen for visual prospecting',
    ],
    microsoft: ['Imported Google search structure with Microsoft specific bid adjustments', 'LinkedIn profile targeting for B2B terms where relevant'],
    apple: ['Brand and competitor keyword campaigns', 'Discovery campaign with search match for keyword mining'],
    linkedin: ['Thought leadership and Document Ads to target account list', 'Lead Gen Form campaign to engaged audiences', 'Conversation Ads for high intent retargeting'],
    x: ['Reach campaign around launch and category moments', 'Website traffic or conversion campaign on keyword audiences'],
    reddit: ['Community targeting by priority subreddits', 'Interest and keyword audiences for scale', 'Conversion campaign once pixel data accrues'],
    tiktok: ['Spark Ads with creator content for prospecting', 'Conversion campaign optimised to purchase or lead'],
    pinterest: ['Consideration campaign on idea and shopping pins', 'Catalogue shopping ads with retargeting'],
    snapchat: ['Story and collection ads for younger audiences', 'Pixel based conversion campaign'],
    youtube: ['Video reach campaign with 6 and 15 second assets', 'Video view campaign for remarketing audience building', 'Demand Gen for action'],
    metavideo: ['Reels first video campaign with ThruPlay optimisation', 'Video viewer retargeting into sales campaign'],
    amazon: ['Sponsored Products: auto, broad and exact keyword harvesting', 'Sponsored Brands for category and branded terms', 'Sponsored Display retargeting'],
    flipkart: ['Product listing ads by category and hero SKU', 'Brand ads on high volume category terms'],
    myntra: ['Sponsored listings for hero styles', 'Event readiness campaigns around sale calendars'],
    walmart: ['Sponsored Search auto and manual campaigns', 'Onsite display for category conquest'],
    blinkit: ['Search ads on category keywords in priority cities', 'Category listing placements where availability is high'],
    zepto: ['Sponsored search ads by city cluster', 'Banner placements during peak ordering windows'],
    instamart: ['Search and category ads for hero SKUs', 'Promotion aligned to Swiggy sale events'],
    programmatic: ['Contextual open market prospecting with brand safety lists', 'Private marketplace deals for premium publishers', 'Site retargeting with frequency caps'],
  }
  return map[id] ?? ['Campaign structure to be defined during planning']
}

function creativeFor(id: string): string[] {
  const map: Record<string, string[]> = {
    meta: ['9:16 Reels video, 6 to 20 seconds', '1:1 and 4:5 static', 'Carousel for range'],
    google: ['Responsive search ads, 15 headlines', 'Image and logo assets for PMax', 'Clean product feed'],
    microsoft: ['Imported search ads', 'Image extensions'],
    apple: ['Optimised App Store product page', 'Custom product pages per theme'],
    linkedin: ['1:1 image or video', 'PDF document for Document Ads', 'Executive post copy'],
    x: ['Short video under 15 seconds', 'Single image with concise copy'],
    reddit: ['Text forward native creative', 'Image with clear headline'],
    tiktok: ['Native 9:16 creator content', 'Hook in first 2 seconds'],
    pinterest: ['2:3 vertical pins', 'Idea pins with steps'],
    snapchat: ['9:16 full screen video', 'Collection ad product tiles'],
    youtube: ['6 second bumper', '15 to 30 second skippable', 'Vertical Shorts cut'],
    metavideo: ['9:16 Reels cut', 'Captions for sound off viewing'],
    amazon: ['A+ content', 'Sponsored Brands video', 'Store with category pages'],
    flipkart: ['High resolution listing imagery', 'Brand banners'],
    myntra: ['Model shot imagery', 'Style story banners'],
    walmart: ['Rich media listing content', 'Display banners'],
    blinkit: ['Square pack shot on white', 'Banner with offer'],
    zepto: ['Pack shot', 'Offer banner'],
    instamart: ['Pack shot', 'Offer banner'],
    programmatic: ['IAB display sizes', 'HTML5 rich media', 'Video for open web'],
  }
  return map[id] ?? []
}

function audienceFor(i: PlanInput): string[] {
  const out = [
    `Core audience: ${i.audienceType || 'defined in discovery'}, age ${i.ageGroup}${i.gender && i.gender !== 'All' ? `, ${i.gender.toLowerCase()}` : ''}, in ${i.location || i.geography || 'the selected market'}.`,
    `Acquisition focus of ${i.newCustomerFocus} percent: prospecting uses broad and lookalike audiences with existing customers excluded.`,
  ]
  if (i.existingCustomers !== 'no') out.push('Existing customer lists used for exclusion, lookalike seeding and cross sell.')
  else out.push('No customer base yet: start broad, let platforms learn, then seed lookalikes from first converters.')
  if (i.retargeting) out.push('Retargeting by recency: site visitors 7, 30 and 90 days, video viewers and engaged users.')
  if (i.objectives.includes('b2b')) out.push('B2B: target account list matched on LinkedIn, layered with job function and seniority.')
  return out
}

function measurementFor(i: PlanInput, converts: boolean): string[] {
  const out = ['Unified UTM taxonomy and channel grouping in analytics.']
  if (converts) out.push('Server side conversion tracking: Meta Conversions API, Google enhanced conversions and offline imports where relevant.')
  if (i.objectives.includes('leads') || i.objectives.includes('b2b')) out.push('CRM integration so qualified leads and revenue feed back into bidding.')
  if (i.objectives.includes('marketplace')) out.push('Marketplace reporting: TACoS, share of search and new to brand.')
  if (i.objectives.includes('awareness') || i.objectives.includes('reach')) out.push('Brand lift study or search volume tracking for upper funnel investment.')
  out.push('Weekly business review against contribution margin, not platform ROAS alone.')
  if (i.monthlyBudget > 0 && i.platforms.length > 2) out.push('Quarterly incrementality test, for example a geo holdout, before scaling any single channel.')
  return out
}

function testingFor(i: PlanInput): string[] {
  const out = ['Creative: three distinct concepts per platform, each with two hooks, judged on cost per result after a fixed spend.']
  if (i.landingPage !== 'none') out.push('Landing page: one A/B test per month on the highest traffic page.')
  if (i.platforms.includes('google')) out.push('Bidding: compare value based bidding with target CPA on a split campaign.')
  if (i.platforms.length >= 3) out.push('Channel mix: reallocate 10 to 15 percent of budget every two weeks toward the lowest marginal CPA.')
  out.push('Audience: broad versus lookalike versus interest stacks in prospecting.')
  return out
}

function recommendationsFor(i: PlanInput, lines: PlatformLine[], funnel: Record<Stage, number>): string[] {
  const out: string[] = []
  if (lines.length > 4) out.push('Many platforms on one budget dilutes learning. Consider a core of two or three and a test budget for the rest.')
  if (funnel.upper > 0.5 && i.objectives.some((o) => ['purchases', 'leads'].includes(o)))
    out.push('Upper funnel weight is high for a conversion goal. Confirm the time horizon allows demand to mature.')
  if (i.creative === 'none') out.push('Creative production is the first dependency. Plan two weeks for an initial asset set before launch.')
  if (i.creative === 'partial') out.push('Supplement existing assets with platform native formats, especially vertical video.')
  if (i.durationMonths < 2) out.push('A campaign under two months leaves little time for optimisation. Treat the first month as learning.')
  if (!out.length) out.push('The mix is balanced for the objectives selected. Begin with the core structure and expand after four weeks of data.')
  return out
}

/** CSV export with assumptions included for transparency. */
export function planToCsv(plan: Plan): string {
  const c = plan.currency.code
  const rows: (string | number)[][] = [
    ['Ensual indicative media plan', plan.input.company || 'Unnamed business'],
    ['All estimates are illustrative and based on editable assumptions. They are not guaranteed results.'],
    [],
    ['Platform', 'Share %', `Monthly (${c})`, `Daily (${c})`, `Total (${c})`, `CPM (${c})`, 'CTR %', 'CVR %', `CPC (${c})`, 'Impressions', 'Est. reach', 'Clicks', 'Conversions', 'Frequency'],
    ...plan.lines.map((l) => [
      l.name,
      (l.share * 100).toFixed(1),
      l.monthly.toFixed(0),
      l.daily.toFixed(0),
      l.total.toFixed(0),
      l.pick.cpm.toFixed(2),
      l.pick.ctr.toFixed(2),
      l.pick.cvr.toFixed(2),
      l.cpc.toFixed(2),
      l.impressions.toFixed(0),
      l.reach.toFixed(0),
      l.clicks.toFixed(0),
      l.conversions === null ? 'n/a' : l.conversions.toFixed(0),
      l.frequency,
    ]),
    [],
    ['Total monthly', '', plan.totals.monthly.toFixed(0)],
    ['Total campaign', '', plan.totals.total.toFixed(0)],
    ['Deduplicated reach (est.)', '', plan.totals.reachDedup.toFixed(0)],
    [],
    ['Formulas'],
    ...plan.formulas.map((f) => [f]),
  ]
  return rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n')
}

export function planSummary(plan: Plan): string {
  const c = plan.currency
  const t = plan.totals
  const lines = [
    `Ensual indicative media plan${plan.input.company ? ` for ${plan.input.company}` : ''}`,
    `Objectives: ${OBJECTIVES.filter((o) => plan.input.objectives.includes(o.id)).map((o) => o.label).join(', ') || 'Not set'}`,
    `Budget: ${fmtMoney(t.monthly, c)} per month (${fmtMoney(t.daily, c)} per day) for ${plan.input.durationMonths} months, ${fmtMoney(t.total, c)} total`,
    `Funnel: upper ${pct(plan.funnel.upper)}, mid ${pct(plan.funnel.mid)}, lower ${pct(plan.funnel.lower)}`,
    '',
    ...plan.lines.map(
      (l) =>
        `${l.name}: ${pct(l.share)} | ${fmtMoney(l.monthly, c)}/mo | ~${fmtNum(l.impressions)} impressions | ~${fmtNum(l.clicks)} clicks${l.conversions !== null ? ` | ~${fmtNum(l.conversions)} conversions` : ''}`,
    ),
    '',
    `Monthly estimate: ~${fmtNum(t.impressions)} impressions, ~${fmtNum(t.reachDedup)} deduplicated reach, ~${fmtNum(t.clicks)} clicks${t.conversions !== null ? `, ~${fmtNum(t.conversions)} conversions` : ''}`,
    '',
    'Illustrative estimates from editable assumptions. Not guaranteed results.',
  ]
  return lines.join('\n')
}
export const pct = (n: number) => `${Math.round(n * 100)}%`
