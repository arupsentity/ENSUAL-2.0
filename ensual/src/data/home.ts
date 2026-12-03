/**
 * Homepage content. Every problem follows the same reasoning:
 * what the business sees, why it happens, what it costs, what needs to change,
 * how Ensual helps and what the engagement involves.
 */
import type { Faq } from './serviceContent'

export interface Problem {
  id: string
  tab: string
  symptom: string
  why: string
  cost: string
  change: string
  help: string
  engagement: string[]
  services: { label: string; to: string }[]
}

export const PROBLEMS: Problem[] = [
  {
    id: 'spend-vs-revenue',
    tab: 'Spend is up. Revenue is not.',
    symptom: 'Your marketing budget has grown every quarter. Revenue has grown more slowly, and nobody can explain the gap.',
    why: 'Budgets are usually split by habit, not by marginal return. Each platform claims credit for the same customer, so reported results look better than the business actually feels.',
    cost: 'Every extra rupee or dirham buys less than the last one. Contribution margin shrinks while dashboards still look healthy.',
    change: 'Spend needs to be judged on new customers and margin across all channels together, then moved toward what is working now.',
    help: 'We reconcile platform data with your actual orders and leads, find where returns have flattened and rebuild the budget split around profitable growth.',
    engagement: ['Account and tracking audit', 'Unit economics and target acquisition cost', 'Rebuilt channel mix and budget plan', 'Weekly reallocation with monthly review'],
    services: [
      { label: 'Performance Marketing', to: '/services/performance-marketing' },
      { label: 'Google Ads', to: '/services/google-ads' },
      { label: 'Meta Ads', to: '/services/meta-ads' },
    ],
  },
  {
    id: 'traffic-no-sales',
    tab: 'Traffic arrives. Buyers do not.',
    symptom: 'Campaigns bring plenty of visitors and clicks. Very few of them buy or send an enquiry worth following up.',
    why: 'Often the ads are not the problem. Slow mobile pages, unclear product pages, long forms and broken tracking lose people you have already paid for.',
    cost: 'You pay full price for every visit, so a weak website quietly raises the cost of every sale across every channel.',
    change: 'The landing experience has to match what the ad promised and make the next step obvious and fast.',
    help: 'We review the journey from ad to checkout or form, fix the biggest leaks first and build fast, measurable pages where needed.',
    engagement: ['Journey and conversion review', 'Speed and tracking fixes', 'Landing page or website rebuild where justified', 'Testing plan with clear decision rules'],
    services: [
      { label: 'Website Development', to: '/services/website-development' },
      { label: 'Performance Marketing', to: '/services/performance-marketing' },
    ],
  },
  {
    id: 'rising-cac',
    tab: 'Acquisition costs keep rising.',
    symptom: 'Each new customer costs more than last year, and the same ads stop working within weeks.',
    why: 'Competition on Meta and Google has increased, creative fatigue sets in faster, and weak conversion signals teach the algorithms to find cheaper but lower value customers.',
    cost: 'When acquisition cost rises faster than order value or repeat purchase, growth becomes more expensive each month until it stalls.',
    change: 'Clean conversion data, a steady pipeline of genuinely different creative and targets based on payback rather than first-order ROAS.',
    help: 'We fix the conversion signal, run structured creative testing and set acquisition targets against margin and repeat purchase.',
    engagement: ['Conversions API and pixel validation', 'Creative testing framework', 'Payback-based acquisition targets', 'Cohort reporting'],
    services: [
      { label: 'Meta Ads', to: '/services/meta-ads' },
      { label: 'Google Ads', to: '/services/google-ads' },
    ],
  },
  {
    id: 'marketplace-profit',
    tab: 'Marketplace sales grow. Profit is unclear.',
    symptom: 'Sales on Amazon, Flipkart or Myntra keep climbing, yet after fees, returns, discounts and ad cost, nobody is sure the channel makes money.',
    why: 'Advertising, pricing, listings and stock are often managed by different people. Ads push products with thin margins or low stock, and promotions are planned on sales, not contribution.',
    cost: 'You can grow marketplace revenue and lose money at the same time, while discounts train customers to wait for the next sale.',
    change: 'Every SKU needs a profit view that includes fees and ad cost, and advertising has to follow margin and availability.',
    help: 'We manage listings, pricing inputs and marketplace advertising together and report profit by SKU.',
    engagement: ['Catalogue and listing audit', 'SKU economics model', 'Advertising restructured by margin', 'Promotion planning on contribution'],
    services: [
      { label: 'Marketplace Management', to: '/services/marketplace-management' },
      { label: 'Retail Media', to: '/services/retail-media' },
    ],
  },
  {
    id: 'quick-commerce',
    tab: 'Quick commerce is not delivering.',
    symptom: 'You are listed on Blinkit, Zepto and Instamart, but sales are uneven and sponsored placements do not seem to pay back.',
    why: 'Availability varies by dark store and city. Ads run nationally while stock does not, and listings are not built for decisions made in seconds on a phone.',
    cost: 'Spend is wasted where products cannot be ordered, and competitors take the first scroll in your best cities.',
    change: 'Assortment, availability and advertising have to be planned city by city and checked weekly.',
    help: 'We map demand and availability by location, tighten the assortment and buy placements only where stock is live.',
    engagement: ['City and pin code coverage review', 'Assortment and pack size plan', 'Sponsored placements linked to stock', 'Weekly city-level reporting'],
    services: [{ label: 'Quick Commerce', to: '/services/quick-commerce' }],
  },
  {
    id: 'lead-quality',
    tab: 'Sales says the leads are poor.',
    symptom: 'Marketing reports a healthy number of leads. Sales says most of them are not worth calling.',
    why: 'Campaigns are optimised for the cheapest form fill, and marketing and sales do not share a definition of a qualified lead or a view of the pipeline.',
    cost: 'Sales time is wasted, good leads wait too long and trust between the two teams breaks down.',
    change: 'Both teams need one definition of a qualified lead, and campaigns have to learn from CRM outcomes, not form fills.',
    help: 'We agree qualification with sales, connect campaigns to your CRM and optimise toward pipeline stages.',
    engagement: ['Lead qualification workshop with sales', 'CRM and offline conversion setup', 'Campaigns rebuilt around qualified pipeline', 'Shared marketing and sales reporting'],
    services: [
      { label: 'LinkedIn Ads', to: '/services/linkedin-ads' },
      { label: 'AI Agents and Automation', to: '/services/ai-automation' },
    ],
  },
  {
    id: 'no-measurement',
    tab: 'Nobody trusts the numbers.',
    symptom: 'Every platform, agency and spreadsheet shows a different result. Decisions are made on instinct because nobody trusts the data.',
    why: 'Tracking was set up piece by piece, events are duplicated or missing, and reports are pulled by hand from several tools.',
    cost: 'Budget goes to the channel with the most persuasive report rather than the one that grows the business.',
    change: 'One measurement framework that joins spend, orders or leads and margin, with reporting that updates without manual work.',
    help: 'We rebuild tracking, agree the metrics that matter and automate the reports your team actually uses.',
    engagement: ['Tracking and data audit', 'Agreed KPI definitions', 'Server-side and analytics fixes', 'Automated reporting'],
    services: [
      { label: 'Performance Marketing', to: '/services/performance-marketing' },
      { label: 'AI Agents and Automation', to: '/services/ai-automation' },
    ],
  },
]

export interface Audience {
  name: string
  challenge: string
  focus: string
}

export const AUDIENCES: Audience[] = [
  { name: 'D2C brands', challenge: 'Rising Meta and Google costs, heavy reliance on discounts and weak repeat purchase.', focus: 'Acquisition cost against margin, creative testing and retention-aware targets.' },
  { name: 'E-commerce businesses', challenge: 'Traffic that does not convert, wide catalogues and marketplace channel conflict.', focus: 'Conversion, feed and catalogue quality, and SKU-level profit across channels.' },
  { name: 'SaaS companies', challenge: 'Expensive demos, long sales cycles and trials that never convert to paid.', focus: 'Pipeline-based measurement, account targeting and CRM-connected campaigns.' },
  { name: 'Technology companies', challenge: 'Complex products, several decision makers and difficulty proving marketing’s role in revenue.', focus: 'Buying-committee reach, clear positioning in search and pipeline reporting.' },
  { name: 'Product-based businesses', challenge: 'Selling through distributors, retail and online at once with little visibility of what drives demand.', focus: 'Channel roles, retail media and marketplace growth alongside direct sales.' },
  { name: 'SMEs', challenge: 'Limited budgets that cannot afford wasted spend or a large in-house team.', focus: 'Fewer channels done properly, simple reporting and quick fixes to conversion.' },
  { name: 'Emerging brands', challenge: 'No historical data, unclear channel fit and pressure to show traction quickly.', focus: 'Controlled tests, the right first channels and measurement from day one.' },
  { name: 'Established growing companies', challenge: 'A growth plateau, several agencies and no single view of what to change next.', focus: 'A full-funnel diagnosis, a unified plan and one accountable growth partner.' },
  { name: 'Enterprise businesses', challenge: 'Large budgets spread across markets and teams with inconsistent measurement.', focus: 'Governance, shared KPIs across regions and automation that removes manual reporting.' },
]

export const HOME_FAQS: Faq[] = [
  { q: 'What does a growth agency do?', a: 'A growth agency looks at the whole path from first visit to repeat customer and works on whatever is limiting revenue. That can include paid media, website conversion, marketplaces, quick commerce, measurement and automation. The aim is commercial growth, not only more traffic.' },
  { q: 'How is a growth agency different from a digital marketing agency?', a: 'A digital marketing agency usually delivers specific activities such as ads or social media. A growth agency starts with the business problem, such as rising acquisition cost or weak conversion, and chooses the channels and fixes that address it. Success is measured in customers, margin and revenue.' },
  { q: 'How should a business allocate its advertising budget?', a: 'Start with the role each channel plays for your category and customer, then allocate against marginal return rather than fixed percentages. Keep a small share for testing and review the split regularly using reconciled data. The Ensual Media Planner gives an indicative starting split.' },
  { q: 'When should a business engage a growth agency?', a: 'Common signs are spend growing faster than revenue, a plateau the team cannot explain, unreliable reporting, poor lead quality or plans to scale into new channels or markets such as the UAE.' },
  { q: 'Which markets does Ensual work in?', a: 'Ensual works with businesses in India, the United Arab Emirates and the wider Middle East, including brands that sell across both regions.' },
  { q: 'Does Ensual guarantee results?', a: 'No. Results depend on product, pricing, competition and market conditions. We commit to a clear plan, honest measurement and disciplined execution, and we report what is working and what is not.' },
]
