// Planner calculation tests. Run with `npm test`.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createJiti } from 'jiti'

const jiti = createJiti(import.meta.url)
const { buildPlan, defaultInput, defaultOverrides } = await jiti.import('../src/lib/planner.ts')

const close = (a, b, eps = 1e-6) => Math.abs(a - b) <= eps * Math.max(1, Math.abs(b))

test('allocation shares sum to 100% and spend matches the budget', () => {
  const plan = buildPlan(defaultInput(), defaultOverrides())
  assert.equal(plan.lines.length, 3)
  assert.ok(close(plan.lines.reduce((s, l) => s + l.share, 0), 1))
  assert.ok(close(plan.totals.monthly, 500000))
  assert.ok(close(plan.lines.reduce((s, l) => s + l.monthly, 0), plan.totals.monthly))
  assert.ok(close(plan.totals.total, 500000 * 3))
})

test('funnel stages sum to 100%', () => {
  const { funnel } = buildPlan(defaultInput(), defaultOverrides())
  assert.ok(close(funnel.upper + funnel.mid + funnel.lower, 1))
})

test('every figure is finite and non-negative', () => {
  const plan = buildPlan(defaultInput(), defaultOverrides())
  for (const l of plan.lines) {
    for (const k of ['monthly', 'impressions', 'clicks', 'cpc']) {
      assert.ok(Number.isFinite(l[k]) && l[k] >= 0, `${l.id}.${k} = ${l[k]}`)
    }
  }
  assert.ok(plan.totals.clicks <= plan.totals.impressions)
  assert.ok(plan.totals.reachDedup <= plan.totals.reachSum)
})

test('scenarios are ordered: conservative <= base <= optimistic clicks', () => {
  const run = (scenario) => buildPlan(defaultInput(), { ...defaultOverrides(), scenario }).totals.clicks
  assert.ok(run('conservative') <= run('base'))
  assert.ok(run('base') <= run('optimistic'))
})

test('a manual share override is respected and the rest is redistributed', () => {
  const ov = defaultOverrides()
  ov.platforms.meta = { share: 50 }
  const plan = buildPlan(defaultInput(), ov)
  const meta = plan.lines.find((l) => l.id === 'meta')
  assert.ok(close(meta.share, 0.5, 1e-3), `meta share ${meta.share}`)
  assert.ok(close(plan.lines.reduce((s, l) => s + l.share, 0), 1))
})

test('no platforms selected gives an empty plan without NaN', () => {
  const plan = buildPlan({ ...defaultInput(), platforms: [] }, defaultOverrides())
  assert.equal(plan.lines.length, 0)
  assert.ok(!Number.isNaN(plan.totals.blendedCpm))
})
