/**
 * ILLUSTRATIVE planning assumptions.
 *
 * These ranges are starting points for discussion, chosen to be broadly
 * plausible for planning conversations. They are NOT verified industry
 * benchmarks and NOT guarantees. Every value is editable in the Media Planner
 * assumptions panel, and should be replaced with account history or
 * platform forecasts (Google Keyword Planner, Meta Reach and Frequency,
 * LinkedIn Campaign Manager forecasting) before a plan is committed.
 *
 * Base values are expressed in USD for a high cost market and adjusted by
 * market and industry multipliers below.
 */
export type Stage = 'upper' | 'mid' | 'lower'
export type Range = [number, number]

export interface PlatformAssumption {
  id: string
  name: string
  group: 'Social' | 'Search' | 'Video' | 'Marketplace' | 'Quick commerce' | 'Programmatic'
  cpm: Range // USD per 1,000 impressions
  ctr: Range // percent
  cvr: Range // percent of clicks
  frequency: number // average impressions per reached person over a month
  fit: Record<Stage, number> // 0..1 suitability by funnel stage
  minMonthlyUsd: number // below this, learning is unlikely to stabilise
  markets?: string[] // restrict availability
}

export const PLATFORM_ASSUMPTIONS: PlatformAssumption[] = [
  { id: 'meta', name: 'Meta', group: 'Social', cpm: [8, 16], ctr: [0.8, 1.6], cvr: [1.5, 3.5], frequency: 2.8, fit: { upper: 0.8, mid: 0.9, lower: 0.9 }, minMonthlyUsd: 300 },
  { id: 'linkedin', name: 'LinkedIn', group: 'Social', cpm: [30, 60], ctr: [0.4, 0.8], cvr: [4, 10], frequency: 3.5, fit: { upper: 0.6, mid: 0.8, lower: 0.7 }, minMonthlyUsd: 1000 },
  { id: 'x', name: 'X', group: 'Social', cpm: [4, 9], ctr: [0.6, 1.4], cvr: [0.6, 1.5], frequency: 3, fit: { upper: 0.8, mid: 0.6, lower: 0.3 }, minMonthlyUsd: 300 },
  { id: 'reddit', name: 'Reddit', group: 'Social', cpm: [3, 8], ctr: [0.3, 0.8], cvr: [1, 2.5], frequency: 3, fit: { upper: 0.6, mid: 0.8, lower: 0.4 }, minMonthlyUsd: 300 },
  { id: 'tiktok', name: 'TikTok', group: 'Social', cpm: [5, 12], ctr: [0.6, 1.4], cvr: [0.8, 2], frequency: 3, fit: { upper: 0.9, mid: 0.7, lower: 0.5 }, minMonthlyUsd: 500 },
  { id: 'pinterest', name: 'Pinterest', group: 'Social', cpm: [3, 7], ctr: [0.3, 0.8], cvr: [0.8, 2], frequency: 2.5, fit: { upper: 0.7, mid: 0.8, lower: 0.4 }, minMonthlyUsd: 300 },
  { id: 'snapchat', name: 'Snapchat', group: 'Social', cpm: [3, 8], ctr: [0.4, 0.9], cvr: [0.6, 1.5], frequency: 3, fit: { upper: 0.8, mid: 0.6, lower: 0.4 }, minMonthlyUsd: 300 },
  { id: 'google', name: 'Google', group: 'Search', cpm: [30, 60], ctr: [3, 6], cvr: [3, 6], frequency: 1.6, fit: { upper: 0.2, mid: 0.7, lower: 1 }, minMonthlyUsd: 300 },
  { id: 'microsoft', name: 'Microsoft', group: 'Search', cpm: [20, 40], ctr: [2.5, 5], cvr: [2.5, 5], frequency: 1.6, fit: { upper: 0.1, mid: 0.6, lower: 0.9 }, minMonthlyUsd: 200 },
  { id: 'apple', name: 'Apple Search Ads', group: 'Search', cpm: [15, 35], ctr: [5, 9], cvr: [35, 55], frequency: 1.5, fit: { upper: 0.1, mid: 0.4, lower: 1 }, minMonthlyUsd: 300 },
  { id: 'youtube', name: 'YouTube', group: 'Video', cpm: [6, 14], ctr: [0.3, 0.8], cvr: [0.6, 1.5], frequency: 3, fit: { upper: 1, mid: 0.6, lower: 0.3 }, minMonthlyUsd: 500 },
  { id: 'metavideo', name: 'Meta Video', group: 'Video', cpm: [6, 12], ctr: [0.4, 0.9], cvr: [1, 2.5], frequency: 3, fit: { upper: 0.9, mid: 0.6, lower: 0.3 }, minMonthlyUsd: 300 },
  { id: 'amazon', name: 'Amazon', group: 'Marketplace', cpm: [6, 14], ctr: [0.3, 0.6], cvr: [8, 14], frequency: 2, fit: { upper: 0.2, mid: 0.5, lower: 1 }, minMonthlyUsd: 300 },
  { id: 'flipkart', name: 'Flipkart', group: 'Marketplace', cpm: [5, 12], ctr: [0.3, 0.6], cvr: [7, 12], frequency: 2, fit: { upper: 0.2, mid: 0.5, lower: 1 }, minMonthlyUsd: 300, markets: ['IN'] },
  { id: 'myntra', name: 'Myntra', group: 'Marketplace', cpm: [5, 12], ctr: [0.4, 0.9], cvr: [3, 7], frequency: 2, fit: { upper: 0.3, mid: 0.6, lower: 0.9 }, minMonthlyUsd: 300, markets: ['IN'] },
  { id: 'walmart', name: 'Walmart', group: 'Marketplace', cpm: [6, 14], ctr: [0.3, 0.6], cvr: [6, 12], frequency: 2, fit: { upper: 0.2, mid: 0.5, lower: 1 }, minMonthlyUsd: 500, markets: ['US'] },
  { id: 'blinkit', name: 'Blinkit', group: 'Quick commerce', cpm: [4, 10], ctr: [0.8, 2], cvr: [8, 15], frequency: 2.5, fit: { upper: 0.3, mid: 0.6, lower: 1 }, minMonthlyUsd: 300, markets: ['IN'] },
  { id: 'zepto', name: 'Zepto', group: 'Quick commerce', cpm: [4, 10], ctr: [0.8, 2], cvr: [8, 15], frequency: 2.5, fit: { upper: 0.3, mid: 0.6, lower: 1 }, minMonthlyUsd: 300, markets: ['IN'] },
  { id: 'instamart', name: 'Swiggy Instamart', group: 'Quick commerce', cpm: [4, 10], ctr: [0.8, 2], cvr: [8, 15], frequency: 2.5, fit: { upper: 0.3, mid: 0.6, lower: 1 }, minMonthlyUsd: 300, markets: ['IN'] },
  { id: 'programmatic', name: 'Programmatic', group: 'Programmatic', cpm: [2, 6], ctr: [0.08, 0.2], cvr: [0.3, 1], frequency: 4, fit: { upper: 0.9, mid: 0.5, lower: 0.3 }, minMonthlyUsd: 1000 },
]

export const PLANNER_GROUPS: { label: string; ids: string[] }[] = [
  { label: 'Social', ids: ['meta', 'linkedin', 'x', 'reddit', 'tiktok', 'pinterest', 'snapchat'] },
  { label: 'Search', ids: ['google', 'microsoft', 'apple'] },
  { label: 'Video', ids: ['youtube', 'tiktok', 'metavideo'] },
  { label: 'Marketplace', ids: ['amazon', 'flipkart', 'myntra', 'walmart'] },
  { label: 'Quick commerce', ids: ['blinkit', 'zepto', 'instamart'] },
  { label: 'Programmatic', ids: ['programmatic'] },
]

/** Market adjustments to cost. Illustrative and editable. */
export const MARKETS: { id: string; name: string; cpmMultiplier: number }[] = [
  { id: 'IN', name: 'India', cpmMultiplier: 0.25 },
  { id: 'US', name: 'United States', cpmMultiplier: 1 },
  { id: 'UK', name: 'United Kingdom', cpmMultiplier: 0.85 },
  { id: 'AE', name: 'United Arab Emirates', cpmMultiplier: 0.7 },
  { id: 'EU', name: 'European Union', cpmMultiplier: 0.75 },
  { id: 'SEA', name: 'Southeast Asia', cpmMultiplier: 0.35 },
  { id: 'AU', name: 'Australia', cpmMultiplier: 0.9 },
  { id: 'GL', name: 'Multiple markets', cpmMultiplier: 0.6 },
]

/** Industry adjustments to conversion rate and cost. Illustrative and editable. */
export const INDUSTRIES: { id: string; name: string; cvrMultiplier: number; cpmMultiplier: number }[] = [
  { id: 'fashion', name: 'Fashion and apparel', cvrMultiplier: 0.9, cpmMultiplier: 1 },
  { id: 'home', name: 'Home and furniture', cvrMultiplier: 0.6, cpmMultiplier: 1 },
  { id: 'electronics', name: 'Consumer electronics', cvrMultiplier: 0.7, cpmMultiplier: 1.1 },
  { id: 'beauty', name: 'Beauty and wellness', cvrMultiplier: 1, cpmMultiplier: 1 },
  { id: 'food', name: 'Food and beverage', cvrMultiplier: 1.1, cpmMultiplier: 0.9 },
  { id: 'b2b', name: 'B2B and SaaS', cvrMultiplier: 0.7, cpmMultiplier: 1.3 },
  { id: 'education', name: 'Education', cvrMultiplier: 0.9, cpmMultiplier: 1 },
  { id: 'finance', name: 'Financial services', cvrMultiplier: 0.6, cpmMultiplier: 1.4 },
  { id: 'realestate', name: 'Real estate', cvrMultiplier: 0.4, cpmMultiplier: 1.2 },
  { id: 'travel', name: 'Travel and hospitality', cvrMultiplier: 0.8, cpmMultiplier: 1 },
  { id: 'other', name: 'Other', cvrMultiplier: 0.8, cpmMultiplier: 1 },
]

/** Exchange rates per 1 USD. Illustrative; update before use. */
export const CURRENCIES: { code: string; symbol: string; perUsd: number; locale: string }[] = [
  { code: 'INR', symbol: '₹', perUsd: 84, locale: 'en-IN' },
  { code: 'USD', symbol: '$', perUsd: 1, locale: 'en-US' },
  { code: 'GBP', symbol: '£', perUsd: 0.79, locale: 'en-GB' },
  { code: 'EUR', symbol: '€', perUsd: 0.92, locale: 'en-IE' },
  { code: 'AED', symbol: 'AED ', perUsd: 3.67, locale: 'en-AE' },
  { code: 'SGD', symbol: 'S$', perUsd: 1.34, locale: 'en-SG' },
  { code: 'AUD', symbol: 'A$', perUsd: 1.53, locale: 'en-AU' },
]
