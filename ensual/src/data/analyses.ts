// Independent Growth Analyses.
// Independent public breakdowns of well-documented consumer brands. Not client work.
// Every figure in `kpis` links to the source it was taken from. Scenarios are illustrative and use assumptions only.

export interface Kpi { name: string; value: string; period: string; sourceUrl: string }
export interface Source { title: string; publisher: string; date: string; url: string }
export interface Analysis {
  slug: string
  brand: string
  owner?: string
  market: 'India' | 'UAE' | 'Middle East'
  sector: string
  label: 'Independent Growth Analysis'
  headline: string
  summary: string
  background: string
  marketContext: string
  challenges: string[]
  customer: string
  website: string
  search: string
  paidMedia: string
  marketplaces: string
  quickCommerce: string
  measurement: string
  kpis: Kpi[]
  scenario?: { title: string; formula: string; assumptions: string[]; result: string }
  recommendations: string[]
  limitations: string[]
  sources: Source[]
  updated: string
}

const SRC = {
  honasaQ4: 'https://inc42.com/buzz/honasa-q4-profit-surges-178-to-%e2%82%b969-cr-declares-%e2%82%b93-share-dividend',
  honasaAdSpend: 'https://www.storyboard18.com/brand-makers/-80137.htm',
  honasaReset: 'https://inc42.com/?p=528019',
  honasaQ3: 'https://quartr.com/events/honasa-consumer-limited-honasa-q3-25-26_FPke7WUW',
  mamaearthSite: 'https://mamaearth.in/',
  nykaaQ4: 'https://inc42.com/buzz/nykaa-q4-profit-zooms-4x-to-%E2%82%B979-cr-revenue-up-28/',
  nykaaFy26: 'https://india.entrepreneur.com/business-news/nykaa-crosses-1-billion-revenue-mark-in-fy26',
  nykaaSite: 'https://www.nykaa.com/',
  boatDrhp: 'https://www.outlookbusiness.com/start-up/news/boat-parent-imagine-marketing-files-updated-drhp-for-1500-cr-ipo',
  boatFy25: 'https://entrackr.com/fintrackr/boat-makes-turnaround-in-fy25-with-rs-60-cr-profit-9986751',
  boatTurnaround: 'https://www.kotakneo.com/news/market-news/boat-turnaround-fy25-profit/',
  boatSite: 'https://www.boat-lifestyle.com/',
  lenskartQ4: 'https://inc42.com/buzz/lenskart-q4-pat-slips-8-yoy-to-%e2%82%b9204-cr-despite-46-revenue-jump/',
  lenskartFy26: 'https://www.goodreturns.in/news/lenskart-q4-results-net-profit-slips-9-to-rs-200-crore-as-revenue-jumps-46-adds-603-stores-in-fy-1509727.html',
  lenskartSite: 'https://www.lenskart.com/',
  talabatFy25: 'https://www.zawya.com/en/press-release/companies-news/talabat-reports-resilient-results-for-q4-2025-announces-disciplined-investment-cycle-to-drive-long-term-growth-mue1ykjm',
  luluZawya: 'https://www.zawya.com/en/business/retail-and-consumer/lulu-retail-reports-record-79bln-revenue-for-fy-2025-g03vohhu',
  luluGulfNews: 'https://gulfnews.com/amp/story/business%2Fretail%2Fuaes-lulu-retail-hits-record-79b-revenue-in-2025-to-open-50-gcc-stores-1.500442801',
} as const

export const ANALYSES: Analysis[] = [
  {
    slug: 'mamaearth',
    brand: 'Mamaearth',
    owner: 'Honasa Consumer Ltd',
    market: 'India',
    sector: 'Beauty and personal care',
    label: 'Independent Growth Analysis',
    headline: "Can Mamaearth's parent keep growth profitable as spend shifts towards offline and quick commerce?",
    summary: "Honasa Consumer, the listed parent of Mamaearth, grew FY26 operating revenue 15.7% and lifted profit sharply after a reset year in FY25. The open question is how far marketing intensity can fall while younger brands and new channels keep scaling.",
    background: "Mamaearth began as a digital-first personal care brand built on toxin-free positioning and heavy influencer marketing. Its parent, Honasa Consumer, is listed in India and runs a house of brands that includes The Derma Co, Aqualogica, Dr Sheth's, BBlunt and Staze. FY25 was a difficult year marked by a distribution reset, with revenue growth of 7.66%. In FY26 operating revenue rose 15.7% to INR 2,391.9 crore and profit after tax reached INR 200.2 crore. Management says its younger brands grew more than 40% in FY26.",
    marketContext: "Indian beauty and personal care is crowded at every price point. Global FMCG majors compete for shelf space offline, while hundreds of digital-native brands buy the same Meta, Google and marketplace inventory. Active-ingredient skincare is a contested segment, and this is where The Derma Co competes. Distribution has also fragmented. Marketplaces, own sites, general trade, modern trade and quick commerce apps each carry different margin structures and discount expectations. Category share figures for Honasa are not publicly available in the sources reviewed.",
    challenges: [
      'Marketing intensity. Advertising and marketing spend was about 36% of revenue in FY25, which limits margin expansion if growth slows.',
      'Core brand maturity. Management expects double-digit growth from Mamaearth over five years, well below the 40% plus reported for younger brands, so portfolio mix matters more each year.',
      'Offline execution. Building direct distribution after the FY25 reset needs working capital, sales coverage and retailer trust.',
      'Channel conflict. Deep online offers such as buy one get one free can undercut offline pricing and retailer margins.',
    ],
    customer: "The core Mamaearth buyer is a value-conscious, digitally active shopper buying face wash, hair oil and baby care at mass-premium prices. On the brand site, purchase cues lean on offers, ratings and claims such as dermatologically tested. Younger brands like The Derma Co target a more ingredient-literate buyer who compares actives and concentrations. Replenishment items such as shampoo and face wash suit repeat purchase, but repeat rates and cohort retention are not publicly available.",
    website: "A visit to mamaearth.in in December 2026 showed stacked promotions. These included buy one get one free codes, a multi-buy offer of up to 35% off and an extra prepaid discount capped at INR 50. A cart message showed a free delivery threshold and cash on delivery was offered. Product cards carried star ratings, review counts and best seller tags. App download prompts appeared several times. No subscription or loyalty scheme beyond refer and earn was visible. The offer density suggests conversion depends heavily on price incentives.",
    search: "No third-party ranking or traffic tool was used for this review, so organic share of search is not publicly available here. The site carries a blog and ingredient-led ranges such as the onion hair range, which match how Indian shoppers search for hair and skin concerns. The larger organic opportunity is likely at sub-brand level, where The Derma Co and Aqualogica compete on ingredient queries. A full audit would compare branded and non-branded traffic and review marketplace search rank alongside Google.",
    paidMedia: "Live creatives were not reviewed in the Meta Ad Library or Google Ads Transparency Center for this analysis, so specific campaign activity is not publicly observable here. What is public is scale. Reported advertising and marketing spend was INR 743.65 crore in FY25, up from INR 661.28 crore in FY24. That level implies a large always-on presence across social, video, marketplace ads and influencer content. For Honasa the question is efficiency and incrementality, not reach.",
    marketplaces: "Mamaearth is widely listed on major Indian e-commerce marketplaces as well as its own site. A Q3 FY26 results summary notes a revenue recognition change linked to the Flipkart Group that reduced reported revenue by about INR 28 crore without affecting profit. That shows how marketplace terms can move the reported top line. Revenue by marketplace is not publicly available. The commercial task is to protect price parity and retail media returns across platforms while the offline business grows.",
    quickCommerce: "Management has said that in its focus categories quick commerce now delivers higher shares than conventional e-commerce, while also describing the channel as cost-intensive. A precise quick commerce share of revenue was not confirmed in a primary source reviewed here, so it is treated as not publicly available. Replenishment products such as face wash, shampoo and baby care suit fast delivery. The risk is that platform fees and visibility costs rise as more brands compete for limited dark store shelf space.",
    measurement: "A sound approach would separate brand and performance spend and track contribution margin after marketing by channel, not only return on ad spend. Useful measures include new and repeat buyer revenue on the own site, marketplace advertising cost of sales, quick commerce availability and sell-through by city, offline outlet coverage and throughput, and review velocity by product. Periodic geo-holdout tests would estimate the incremental effect of social and video spend, which last-click reporting will overstate for a brand with strong offline presence.",
    kpis: [
      { name: 'Revenue from operations (consolidated)', value: 'INR 2,391.9 crore, up 15.7% year on year', period: 'FY26 (year to March 2026)', sourceUrl: SRC.honasaQ4 },
      { name: 'Profit after tax (consolidated)', value: 'INR 200.2 crore, up from INR 72.7 crore', period: 'FY26 (year to March 2026)', sourceUrl: SRC.honasaQ4 },
      { name: 'EBITDA', value: 'INR 231 crore, up from INR 69 crore', period: 'FY26 (year to March 2026)', sourceUrl: SRC.honasaQ4 },
      { name: 'Advertising and marketing spend', value: 'INR 743.65 crore, about 36% of revenue', period: 'FY25 (year to March 2025)', sourceUrl: SRC.honasaAdSpend },
      { name: 'Retail footprint (FMCG outlets)', value: '2.4 lakh outlets, up 20% year on year', period: 'As of June 2025 (Nielsen Q1 FY26 data, as reported)', sourceUrl: SRC.honasaReset },
    ],
    scenario: {
      title: 'Illustrative: how marketing intensity changes contribution',
      formula: 'Contribution after marketing = Revenue x (Gross margin % minus Fulfilment and channel cost % minus Marketing %)',
      assumptions: [
        'Revenue indexed at INR 100',
        'Gross margin of 70% (assumption, not company data)',
        'Fulfilment, payment and channel costs of 15% of revenue (assumption)',
        'Case A: marketing at 36% of revenue. Case B: marketing at 30% of revenue',
      ],
      result: 'Case A leaves INR 19 per INR 100 of revenue. Case B leaves INR 25. A six point cut in marketing intensity lifts contribution by roughly a third, provided revenue holds. Illustrative only, not Honasa data.',
    },
    recommendations: [
      'Set marketing intensity targets by brand, so mature Mamaearth lines carry lower spend ratios than younger brands in build mode.',
      'Reduce reliance on stacked site-wide offers on the own site and test bundles and subscriptions for replenishment products.',
      'Build quick commerce plans by city, covering availability, assortment and in-app ad spend, and judge them on contribution rather than GMV.',
      'Run regular incrementality tests on social and video spend to separate demand creation from demand capture.',
    ],
    limitations: [
      'Brand-level revenue for Mamaearth is not disclosed separately in the sources reviewed, so KPIs are group figures.',
      'Revenue splits for marketplaces, own site and quick commerce are not publicly available.',
      'Advertising spend covers all brands and media, so channel efficiency cannot be inferred from it.',
      'Website observations reflect one visit and promotions change often.',
    ],
    sources: [
      { title: 'Honasa Q4: Profit Surges 178% To INR 69 Cr, Declares INR 3/Share Dividend', publisher: 'Inc42', date: '2026-05-21', url: SRC.honasaQ4 },
      { title: 'Mamaearth parent ups marketing spend to Rs 744 crore in FY25', publisher: 'Storyboard18', date: '2025-09-02', url: SRC.honasaAdSpend },
      { title: "Inside Mamaearth's Reset", publisher: 'Inc42', date: '2025-08-21', url: SRC.honasaReset },
      { title: 'Honasa Consumer Q3 25/26 earnings summary', publisher: 'Quartr', date: '2026-02', url: SRC.honasaQ3 },
      { title: 'Mamaearth official website (site visit)', publisher: 'Honasa Consumer Ltd', date: '2026-12-03', url: SRC.mamaearthSite },
    ],
    updated: '2026-12',
  },
  {
    slug: 'nykaa',
    brand: 'Nykaa',
    owner: 'FSN E-Commerce Ventures Ltd',
    market: 'India',
    sector: 'Beauty and fashion e-commerce and retail',
    label: 'Independent Growth Analysis',
    headline: 'Can Nykaa grow owned brands and stores without diluting marketplace economics?',
    summary: 'Nykaa crossed INR 10,000 crore of operating revenue in FY26 and nearly tripled profit. Growth now rests on owned brands, physical stores and fashion, each with different economics from the core beauty platform.',
    background: "Nykaa is run by FSN E-Commerce Ventures, a listed Indian company that began as an online beauty retailer. It has since added fashion, physical stores, a B2B distribution arm called Superstore and owned brands under House of Nykaa. FY26 operating revenue rose 26% to INR 10,022.4 crore and consolidated net profit reached INR 203.9 crore. Beauty remains the core, with FY26 beauty GMV of INR 14,954 crore. Fashion was EBITDA positive in Q4 FY26 for the first time, according to results coverage.",
    marketContext: "Indian online beauty has become far more competitive. Brands sell directly through their own sites, horizontal marketplaces have widened beauty ranges and quick commerce apps now stock fast-moving beauty items. Prestige and luxury beauty favour specialist retailers because shoppers worry about authenticity and want curated ranges. Physical retail still matters because shade matching and trial influence purchase. Market share data for Nykaa in Indian beauty retail is not publicly available in the sources reviewed.",
    challenges: [
      'Protecting platform economics as many beauty brands build their own direct channels.',
      'Balancing promotion of House of Nykaa brands against fair treatment of third-party brands that sell on the platform.',
      'Store economics. Nykaa added 76 stores in FY26 and each must reach payback, often in newer cities.',
      'Fashion profitability. The vertical only reached positive EBITDA in Q4 FY26, so sustaining it is unproven.',
      'Sale-led demand. Large events such as the Hot Pink Sale can train shoppers to wait for discounts.',
    ],
    customer: "Nykaa's core buyer is an urban, beauty-engaged shopper who values authenticity, range and access to prestige brands. Many browse reviews and content before they buy. The Luxe tab and Only At Nykaa exclusives target higher-value baskets, while sale events attract price-sensitive shoppers. House of Nykaa reported more than 17 million customers across owned brands in FY26. Total annual transacting customers and repeat rates were not found in the sources opened for this review.",
    website: "A visit to nykaa.com in December 2026 landed on a Hot Pink Sale page with a countdown timer and brand-level offers. These included up to 60% off Lakme, buy one get one free on Nykaa Cosmetics and free gifts above order values of INR 799 and INR 999. Navigation splits into Categories, Brands, Luxe, Only At Nykaa and New Launches, which supports both brand-led and need-led browsing. Free shipping thresholds and loyalty details were not visible on the captured page. The sale framing helps conversion but leans on discount depth.",
    search: "No third-party ranking tool was used, so organic visibility figures are not publicly available here. The site links to a Beauty Advice section from its main navigation, which signals a content-led approach to search. Brand and product queries are where Nykaa competes most directly with brand-owned sites and general marketplaces. A focused audit would check how product pages rank for high-intent queries such as shade names and ingredients, and whether advice content passes authority to category pages.",
    paidMedia: "Live creatives were not reviewed in the Meta Ad Library or Google Ads Transparency Center for this analysis, so campaign specifics are not publicly observable here. Marketing spend was not disclosed in the FY26 results coverage reviewed. As a multi-brand platform, Nykaa can also earn from brand-funded promotion on its own site and app. That dual role makes it important to separate brand-funded offers from Nykaa's own customer acquisition costs when judging efficiency.",
    marketplaces: "Nykaa is itself a marketplace and inventory-led retailer rather than a seller on other platforms. Its owned brands are now material. Dot & Key reported FY26 GMV of INR 1,790 crore and Kay Beauty more than INR 380 crore, according to results coverage. The B2B Superstore arm adds a third route to market, with INR 1,187 crore of GMV in FY26 and 4.93 lakh onboarded retailers. Each route carries a different margin and working capital profile.",
    quickCommerce: "Quick commerce matters to Nykaa in two ways. It is a competing channel for fast-moving beauty items such as cleansers, lip products and sunscreen, and it is a fulfilment model Nykaa can use itself. No figures for Nykaa's own rapid delivery offer were found in the FY26 results coverage reviewed, so its scale is not publicly available. The strategic question is whether fast delivery from stores and warehouses can protect purchase frequency for replenishment items.",
    measurement: "A sound approach would track contribution by vertical and by fulfilment route, not only GMV. Key measures include acquisition cost and payback by customer cohort, repeat rate for beauty buyers, owned brand share of revenue, sale and non-sale revenue mix, store contribution, and uplift in online orders within each store catchment. New store openings should be tested for halo effects on online demand in the same postcodes, using comparable areas without new stores as controls.",
    kpis: [
      { name: 'Revenue from operations (consolidated)', value: 'INR 10,022.4 crore, up 26% year on year', period: 'FY26 (year to March 2026)', sourceUrl: SRC.nykaaQ4 },
      { name: 'Consolidated net profit', value: 'INR 203.9 crore, up 182%', period: 'FY26 (year to March 2026)', sourceUrl: SRC.nykaaQ4 },
      { name: 'Beauty GMV', value: 'INR 14,954 crore, up 27%', period: 'FY26 (year to March 2026)', sourceUrl: SRC.nykaaFy26 },
      { name: 'Fashion GMV', value: 'INR 4,954 crore, up 30%', period: 'FY26 (year to March 2026)', sourceUrl: SRC.nykaaFy26 },
      { name: 'Physical stores', value: '313 stores in 99 cities, 76 added in the year', period: 'End of FY26 (March 2026)', sourceUrl: SRC.nykaaQ4 },
      { name: 'House of Nykaa GMV run rate', value: 'INR 3,176 crore, up 49%', period: 'FY26 (year to March 2026)', sourceUrl: SRC.nykaaQ4 },
    ],
    scenario: {
      title: 'Illustrative: store payback with and without an online halo',
      formula: 'Payback months = Store set-up cost / (Monthly store contribution + Monthly online halo contribution)',
      assumptions: [
        'Store set-up cost of INR 60 lakh (assumption)',
        'Monthly store contribution of INR 3 lakh (assumption)',
        '500 extra online orders a month in the catchment at an average order value of INR 1,500 (assumption)',
        'Online contribution margin of 10% on those orders, giving INR 0.75 lakh a month (assumption)',
      ],
      result: 'Without the halo, payback is 20 months. With it, payback falls to 16 months. Illustrative only, not Nykaa data.',
    },
    recommendations: [
      'Report store performance including online demand in each catchment, so opening decisions reflect total contribution.',
      'Publish clear visibility rules for House of Nykaa on the platform to keep the trust of third-party brands.',
      'Shift some sale-event dependence into member pricing for frequent replenishment shoppers.',
      'Use first-party purchase data to suppress paid media for customers who would buy anyway.',
    ],
    limitations: [
      'Marketing spend and customer acquisition cost were not in the FY26 results coverage reviewed.',
      'Customer counts vary by source and definition, so overall customer figures were excluded.',
      'GMV is a company-defined metric and is not directly comparable with other retailers.',
      'Website observations were taken during a sale period and may not reflect normal trading.',
    ],
    sources: [
      { title: 'Nykaa Q4: Profit Zooms 4X To INR 79 Cr, Revenue Up 28%', publisher: 'Inc42', date: '2026-05-21', url: SRC.nykaaQ4 },
      { title: 'Nykaa Crosses USD 1 Billion Revenue In FY26', publisher: 'Entrepreneur India', date: '2026-05-22', url: SRC.nykaaFy26 },
      { title: 'Nykaa official website (site visit)', publisher: 'FSN E-Commerce Ventures Ltd', date: '2026-12-03', url: SRC.nykaaSite },
    ],
    updated: '2026-12',
  },
  {
    slug: 'boat',
    brand: 'boAt',
    owner: 'Imagine Marketing Ltd',
    market: 'India',
    sector: 'Consumer electronics (audio and wearables)',
    label: 'Independent Growth Analysis',
    headline: 'Can boAt rebuild revenue growth while protecting its newly restored profitability?',
    summary: "boAt's parent Imagine Marketing returned to profit in FY25 on broadly flat revenue. Its updated draft prospectus shows a business still led by online audio sales, while wearables revenue fell sharply.",
    background: "boAt is a consumer electronics brand owned by Imagine Marketing, known for earbuds, neckbands, headphones and speakers sold at accessible prices. The company filed an updated draft red herring prospectus for an IPO of up to INR 1,500 crore. In FY25 revenue from operations was INR 3,070.38 crore and profit was INR 61.08 crore, a turnaround from a loss in the prior year. Audio made up 84.23% of product revenue. The company sold more than 34 million units in India in FY25.",
    marketContext: "Indian personal audio and wearables are crowded, price-led categories. Global electronics brands compete at the premium end, while many domestic and imported labels compete on price online. Wearables have weakened for boAt, with FY25 revenue in the segment down about 40%. Local manufacturing is reshaping cost structures, and boAt reported 75.83% of units made in India in Q1 FY26. Market share claims in the prospectus are company-commissioned estimates and should be read with that in mind.",
    challenges: [
      'Flat revenue. FY25 revenue was slightly below FY24, so growth needs new categories or higher price points.',
      'Wearables decline. Wearables revenue fell about 40% in FY25 to INR 330.4 crore.',
      'Discount dependence. Sale prices far below list prices weaken price credibility.',
      'Online concentration. 70.55% of FY25 sales came from online channels, where fees and advertising costs are high.',
      'Advertising load. Spend of about INR 390 crore in FY25 is large against a 4.64% EBITDA margin.',
    ],
    customer: "boAt's core buyer is a young, price-sensitive shopper who treats audio and wearables as lifestyle accessories. Purchase is driven by price, features for the money, celebrity and sports associations, and reviews. Many buyers compare prices across marketplaces before buying, which keeps pressure on discount depth. The Nirvana range is an attempt to move some buyers into higher price tiers. Repeat purchase frequency and customer lifetime value are not publicly available.",
    website: "A visit to boat-lifestyle.com in December 2026 showed product cards with sale prices far below struck-through list prices, for example earbuds at INR 899 against INR 3,990, marked 77% off. Extra prepaid discounts, payday sale banners and free Spotify offers sat on top. The site promotes a 12 plus 3 month warranty, with the extra three months available only on purchases from boAt's own site or app. That is a useful reason to buy direct. Ratings appeared on cards, though some products had very few reviews.",
    search: "No third-party ranking tool was used, so organic visibility data is not publicly available here. The site navigation spans a wide catalogue, from earbuds and neckbands to dashcams, projectors and trimmers. That breadth creates many category pages that could rank for generic queries such as best earbuds under a set price. Marketplace listings and review publishers are likely to compete strongly for the same queries. A full audit would compare boAt category page rankings with marketplace listings for identical terms.",
    paidMedia: "Live creatives were not reviewed in the Meta Ad Library or Google Ads Transparency Center for this analysis, so specific campaigns are not publicly observable here. Reported advertising spend was about INR 390 crore in FY25, up roughly 7%. The draft prospectus earmarks INR 150 crore of fresh issue proceeds for brand and marketing. Coverage also cites partnerships with Netflix and Royal Challengers Bengaluru, which points to a mix of sponsorship and performance media.",
    marketplaces: "Online channels contributed INR 2,166.07 crore, or 70.55% of FY25 sales, according to the updated draft prospectus. The split between marketplaces and boAt's own site is not publicly available in the coverage reviewed. Marketplace sale events shape price expectations in this category, so the own site needs reasons to buy beyond price, such as the extended warranty. Offline sales of INR 904.32 crore came through more than 12,000 retailers and 112 distributors.",
    quickCommerce: "Quick commerce is relevant for impulse and gifting electronics such as earbuds, chargers and power banks, especially in large metros. No boAt quick commerce revenue figures were found in the sources reviewed, so the channel's scale is not publicly available. The likely fit is a narrow, fast-moving range at fixed price points rather than the full catalogue. Returns, warranty handling and price parity with marketplaces would need clear rules before the channel scales.",
    measurement: "A sound approach would measure contribution by product and channel after discounts, returns, warranty cost and advertising. Key measures include marketplace advertising cost of sales, own-site share of revenue, realised price against list price, return and replacement rates by product line, warranty claims per thousand units, and rating trends after launch. Sponsorship value should be tested through branded search volume and regional sales lift rather than reported impressions.",
    kpis: [
      { name: 'Revenue from operations', value: 'INR 3,070.38 crore', period: 'FY25 (year to March 2025)', sourceUrl: SRC.boatDrhp },
      { name: 'Profit', value: 'INR 61.08 crore, a turnaround from a prior-year loss', period: 'FY25 (year to March 2025)', sourceUrl: SRC.boatDrhp },
      { name: 'Online share of sales', value: '70.55% (INR 2,166.07 crore)', period: 'FY25 (year to March 2025)', sourceUrl: SRC.boatDrhp },
      { name: 'Audio share of product revenue', value: '84.23% (INR 2,586.04 crore)', period: 'FY25 (year to March 2025)', sourceUrl: SRC.boatDrhp },
      { name: 'Advertising spend', value: 'About INR 390 crore, up about 7%', period: 'FY25 (year to March 2025)', sourceUrl: SRC.boatFy25 },
      { name: 'Wearables revenue', value: 'INR 330.4 crore, down 40%', period: 'FY25 (year to March 2025)', sourceUrl: SRC.boatFy25 },
    ],
    scenario: {
      title: 'Illustrative: what an extra INR 100 discount does to unit contribution',
      formula: 'Contribution per unit = Selling price minus Landed cost minus Marketplace fee minus Advertising per unit minus Returns and warranty provision',
      assumptions: [
        'Selling price of INR 1,000 (assumption)',
        'Landed cost of INR 600 (assumption)',
        'Marketplace fee of 15% of selling price (assumption)',
        'Advertising cost of INR 120 per unit sold (assumption)',
        'Returns and warranty provision of 5% of selling price (assumption)',
      ],
      result: 'At INR 1,000 the unit contributes INR 80. At INR 900 the fee and provision fall slightly, but contribution drops to zero. A modest extra discount can remove all unit profit. Illustrative only, not boAt data.',
    },
    recommendations: [
      'Build the own-site proposition on service rather than price, using the extended warranty, faster replacement and personalisation.',
      'Narrow the gap between list and selling prices to restore credible reference pricing.',
      'Concentrate launches on fewer, stronger premium audio lines with higher realised prices.',
      'Cap advertising by product against contribution, not revenue targets.',
    ],
    limitations: [
      'Revenue figures differ slightly between consolidated, standalone and prospectus bases.',
      'Marketplace-level sales and the own-site share were not disclosed in the coverage reviewed.',
      'Market share figures in the prospectus are company-commissioned estimates.',
      'Several figures come from news coverage of filings rather than the filings themselves.',
    ],
    sources: [
      { title: 'boAt Parent Imagine Marketing files Updated DRHP for INR 1,500 Cr IPO', publisher: 'Outlook Business', date: '2025-10-29', url: SRC.boatDrhp },
      { title: 'boAt makes turnaround in FY25 with Rs 60 Cr profit', publisher: 'Entrackr', date: '2025-09-05', url: SRC.boatFy25 },
      { title: "boAt's Bounce: How the Audio Brand Tuned Back to Profit Before Listing", publisher: 'Kotak Neo', date: '2026-05-22', url: SRC.boatTurnaround },
      { title: 'boAt official website (site visit)', publisher: 'Imagine Marketing Ltd', date: '2026-12-03', url: SRC.boatSite },
    ],
    updated: '2026-12',
  },
  {
    slug: 'lenskart',
    brand: 'Lenskart',
    owner: 'Lenskart Solutions Ltd',
    market: 'India',
    sector: 'Eyewear (omnichannel retail)',
    label: 'Independent Growth Analysis',
    headline: 'Can Lenskart keep store-led growth efficient as it expands into smaller cities?',
    summary: 'Lenskart grew Q4 FY26 revenue 46% and added 603 net new stores in FY26. The growth question is whether rapid store expansion and international scale can keep improving returns.',
    background: "Lenskart Solutions is an Indian eyewear company that combines online sales, a large company-run store network and eye testing. It is listed in India. In FY26 it reported operating revenue of INR 8,814 crore and profit after tax of INR 500.9 crore. Q4 FY26 operating revenue reached INR 2,515.7 crore. The network stood at 3,327 stores globally at the end of FY26, after 603 net additions in the year. International revenue grew about 30% in FY26.",
    marketContext: "Indian eyewear has long been fragmented, with local opticians serving many towns. Organised players compete on price transparency, testing standards and frame range. Purchase still depends on an eye test and fitting, which gives physical stores a structural role even for digital-first brands. Lenskart reported 23.8 million eye tests in FY26, which shows how central testing is to its funnel. Precise market share for Lenskart is not publicly available in the sources reviewed.",
    challenges: [
      'Store productivity. Adding 603 stores in a year raises the risk that new stores in smaller cities ramp slowly.',
      'Reported profit volatility. Q4 FY26 profit after tax fell 7.5% year on year despite 46% revenue growth.',
      'Premiumisation. Moving buyers to higher-priced frames and lenses depends on trust in quality and testing.',
      'International complexity. Several overseas markets add currency, sourcing and brand consistency risk.',
    ],
    customer: "Lenskart serves a broad base, from first-time spectacle buyers in smaller cities to urban shoppers who own several frames and sunglasses. Purchase usually starts with a need such as a new prescription, and the eye test is the trigger. The Gold membership supports repeat buying, with 8.8 million members reported in Q4 FY26 coverage. Orders above INR 10,000 made up 20.5% of domestic revenue in FY26, which shows a meaningful premium segment.",
    website: "A visit to lenskart.com in December 2026 showed navigation built around Eyeglasses, Sunglasses, Contact Lenses, Stores and Try at Home. The site promotes a free eye test and home trial, and a Buy Online, Pick Anytime option that links online browsing with stores. Shape and material filters help narrow choice. App download badges, a store locator, frame size and buying guides, and card EMI terms reduce friction. Gold membership and virtual try-on were not visible on the captured homepage, though they may sit deeper in the site or app.",
    search: "No third-party ranking tool was used, so organic visibility figures are not publicly available here. Eyewear search demand splits into local intent, such as searches for an eye test nearby, and product intent, such as frame shapes and lens types. A large store network gives Lenskart scope to win local search through store pages and map listings. Buying and frame size guides on the site support informational queries. A full audit would review listing accuracy and reviews across all 3,327 stores.",
    paidMedia: "Live creatives were not reviewed in the Meta Ad Library or Google Ads Transparency Center for this analysis, so campaign specifics are not publicly observable here. Marketing spend was not stated in the results coverage reviewed. A store-led eyewear business needs paid media to drive both store visits and online orders, so measurement has to capture offline conversions. Influencer collections featured on the homepage suggest creator partnerships form part of the mix.",
    marketplaces: "Lenskart's model centres on its own site, app and stores rather than third-party marketplaces. That gives it control over pricing, prescription data and the customer relationship. Any marketplace presence and its share of revenue are not publicly available in the sources reviewed. The trade-off is that Lenskart has to fund its own demand generation rather than borrow marketplace traffic, which makes store footfall and owned channels more important.",
    quickCommerce: "Quick commerce has limited relevance to prescription eyewear, which needs testing and fitting. It could matter for contact lens solutions, repeat contact lens orders and basic sunglasses. No quick commerce figures were found in the sources reviewed, so its role is not publicly available. A more relevant speed lever is the store network itself, with Buy Online, Pick Anytime offering fast collection close to home.",
    measurement: "A sound approach would join online, store and eye test data at customer level. Key measures include eye test to purchase conversion, same-store sales growth by store age, new store ramp curves, Gold member repeat rate, average selling price by city tier, and online sessions that end in store purchases. Paid media should be judged on blended outcomes, including store visits and pickups, not online orders alone. Same-pincode growth, which Lenskart already reports, is a useful catchment measure.",
    kpis: [
      { name: 'Revenue from operations', value: 'INR 8,814 crore, up 33%', period: 'FY26 (year to March 2026)', sourceUrl: SRC.lenskartQ4 },
      { name: 'Profit after tax', value: 'INR 500.9 crore, up 69%', period: 'FY26 (year to March 2026)', sourceUrl: SRC.lenskartQ4 },
      { name: 'Revenue from operations (quarter)', value: 'INR 2,515.7 crore, up 46% year on year', period: 'Q4 FY26 (January to March 2026)', sourceUrl: SRC.lenskartQ4 },
      { name: 'Total stores (global)', value: '3,327', period: 'End of FY26 (March 2026)', sourceUrl: SRC.lenskartQ4 },
      { name: 'Eye tests conducted', value: '23.8 million, up 48%', period: 'FY26 (year to March 2026)', sourceUrl: SRC.lenskartFy26 },
      { name: 'India same-store sales growth', value: '20.8%', period: 'FY26 (year to March 2026)', sourceUrl: SRC.lenskartFy26 },
    ],
    scenario: {
      title: 'Illustrative: how new stores dilute average network productivity',
      formula: 'Average revenue per store = ((Mature stores x Mature revenue index) + (New stores x Mature revenue index x Ramp factor)) / Total stores',
      assumptions: [
        '1,000 mature stores at a revenue index of 100 (assumption)',
        '200 new stores in their first year (assumption)',
        'New stores trade at 50% of mature levels in year one (assumption)',
      ],
      result: 'Average revenue per store falls to about 91.7, roughly 8% below mature levels, even though no existing store declines. Cohort reporting avoids misreading this as weakness. Illustrative only, not Lenskart data.',
    },
    recommendations: [
      'Report new store cohorts separately so expansion does not mask underlying productivity.',
      'Use eye test records, with consent, to time reminders for prescription renewal and contact lens replenishment.',
      'Invest in local search and accurate store pages for every location, with active review management.',
      'Judge paid media on store visits and pickups as well as online orders.',
    ],
    limitations: [
      'FY26 revenue differs between sources, with INR 8,814 crore of operating revenue in one report and INR 9,002 crore in another, likely on a different basis.',
      'The online and offline revenue split was not found in the coverage reviewed.',
      'Marketing spend was not disclosed in the sources opened.',
      'Homepage observations do not cover app-only features.',
    ],
    sources: [
      { title: 'Lenskart Q4: PAT Slips 8% YoY To INR 204 Cr Despite 46% Revenue Jump', publisher: 'Inc42', date: '2026-05-20', url: SRC.lenskartQ4 },
      { title: 'Lenskart Q4 Results: Net Profit Slips 9% to Rs 200 Crore as Revenue Jumps 46%, Adds 603 Stores in FY26', publisher: 'Goodreturns', date: '2026-05-20', url: SRC.lenskartFy26 },
      { title: 'Lenskart official website (site visit)', publisher: 'Lenskart Solutions Ltd', date: '2026-12-03', url: SRC.lenskartSite },
    ],
    updated: '2026-12',
  },
  {
    slug: 'talabat',
    brand: 'talabat',
    owner: 'Talabat Holding plc',
    market: 'UAE',
    sector: 'Food and grocery delivery (quick commerce)',
    label: 'Independent Growth Analysis',
    headline: 'Can talabat scale grocery and subscriptions without eroding its delivery margins?',
    summary: 'talabat grew GMV 28% to USD 9.5 billion in 2025 across eight markets. It now plans more than USD 100 million of 2026 investment in talabat mart and talabat pro, and expects lower near-term margins as a result.',
    background: "talabat is a food and grocery delivery platform operating in eight markets: the UAE, Kuwait, Qatar, Egypt, Bahrain, Oman, Jordan and Iraq. In 2025 it reported GMV of USD 9.5 billion and revenue of USD 3.9 billion, with growth stated at constant currency. Net income reached USD 464 million. The business combines restaurant delivery, its own grocery format called talabat mart and the talabat pro subscription programme. Grocery and retail is now the faster growing part of the business.",
    marketContext: "Gulf delivery markets are mature in food and still developing in grocery. Several well-funded platforms compete for the same riders, restaurants and customers, so delivery fees and promotions are tested constantly. For talabat, Q4 2025 grocery and retail GMV grew 45% against 12% for food. Growth is also shifting toward non-GCC markets, which reached 20% of Q4 2025 GMV. Market share by country is not publicly available in the release reviewed.",
    challenges: [
      'Margin trade-off. 2026 guidance points to adjusted EBITDA of USD 510 to 540 million, below the USD 615 million reported for 2025.',
      'Grocery economics. Scaling talabat mart needs investment in store density, supply chain and affordability.',
      'Slower food growth. Q4 2025 food GMV grew 12%, against 45% for grocery and retail.',
      'Competitive intensity across the GCC keeps pressure on fees, promotions and rider costs.',
      'Market mix. Faster non-GCC growth brings more currency and macroeconomic exposure.',
    ],
    customer: "talabat serves households ordering groceries and busy professionals ordering meals, in markets with high smartphone use and an expectation of fast delivery. The company attributes 2025 growth to customer acquisition and higher order frequency. talabat pro now runs in all eight markets and rewards frequent ordering with delivery benefits. The latest active customer figure in the release dates from December 2024. Current customer counts, order frequency and subscriber numbers are not publicly available.",
    website: "Automated access to talabat.com was blocked during this review, so website and conversion observations from a site visit are not available. talabat operates mainly through its mobile app, where most ordering is likely to happen. A manual review would assess location capture, how talabat mart sits alongside restaurants, how subscription benefits appear at checkout, and how delivery fees and minimum order values are shown. These are the main conversion and basket size levers on a delivery platform.",
    search: "No third-party ranking tool was used, so organic visibility figures are not publicly available here. For a delivery platform, organic search matters mainly through restaurant and area landing pages that capture queries such as a cuisine plus a neighbourhood. These pages bring in new users and push them toward the app. A full audit would review indexation of restaurant pages by city, coverage in both Arabic and English, and how app install prompts affect the search landing experience.",
    paidMedia: "Live creatives were not reviewed in the Meta Ad Library or Google Ads Transparency Center for this analysis, so campaign specifics are not publicly observable here. Marketing spend was not disclosed in the release reviewed. App install and reactivation campaigns are typical for this model. With growth now led by grocery and subscriptions, paid media is likely to shift toward talabat mart and talabat pro, which the company has named as its 2026 investment priorities.",
    marketplaces: "talabat is itself a marketplace, connecting customers with restaurants and retailers, while also running its own grocery operation. That creates a dual role similar to a retailer that also sells its own lines. Partner restaurants and grocers depend on its traffic, and commission terms shape their margins. Revenue conversion rose to 42% of GMV in Q4 2025 from 40%, helped by talabat mart and subscription revenue, which reflects the shift toward first-party sales.",
    quickCommerce: "Quick commerce is central to talabat's strategy. Grocery and retail GMV reached USD 788 million in Q4 2025, 32% of total GMV, up 45% year on year. The company plans more than USD 100 million of investment in 2026 across talabat mart and talabat pro, focused on affordability, store density and supply chain. The commercial test is whether higher order frequency and first-party margin can offset the cost of building a denser store network.",
    measurement: "A sound approach would track contribution per order by vertical and market, after rider cost, discounts and store costs. Key measures include order frequency by customer cohort, subscriber and non-subscriber frequency and margin, grocery basket size and fill rate, delivery time against promise, and how many food customers also buy groceries. Holdout tests on promotions would show whether discounts create new orders or subsidise existing ones. GMV growth alone can mislead when revenue conversion is changing.",
    kpis: [
      { name: 'Gross merchandise value', value: 'USD 9.5 billion, up 28% at constant currency', period: 'FY 2025 (year to December 2025)', sourceUrl: SRC.talabatFy25 },
      { name: 'Revenue', value: 'USD 3.9 billion, up 33% at constant currency', period: 'FY 2025 (year to December 2025)', sourceUrl: SRC.talabatFy25 },
      { name: 'Adjusted EBITDA', value: 'USD 615 million, 6.5% of GMV', period: 'FY 2025 (year to December 2025)', sourceUrl: SRC.talabatFy25 },
      { name: 'Net income (reported)', value: 'USD 464 million, 4.9% of GMV', period: 'FY 2025 (year to December 2025)', sourceUrl: SRC.talabatFy25 },
      { name: 'Grocery and retail GMV', value: 'USD 788 million, 32% of GMV, up 45%', period: 'Q4 2025 (October to December 2025)', sourceUrl: SRC.talabatFy25 },
      { name: 'Planned investment in talabat mart and talabat pro', value: 'More than USD 100 million', period: '2026 (company plan)', sourceUrl: SRC.talabatFy25 },
    ],
    scenario: {
      title: 'Illustrative: does a delivery subscription pay for itself?',
      formula: 'Monthly contribution per customer = Orders x Contribution per order before delivery fee + Delivery fees collected + Subscription fee',
      assumptions: [
        'Non-subscriber places 4 orders a month and pays a USD 1.50 delivery fee on each (assumption)',
        'Subscriber places 6 orders a month and pays no delivery fee (assumption)',
        'Contribution per order before delivery fee of USD 2.00 (assumption)',
        'Subscription fee of USD 5.00 a month (assumption)',
      ],
      result: 'Non-subscriber contribution is USD 14.00 a month. Subscriber contribution is USD 17.00. The subscription only pays if it lifts frequency enough to replace lost delivery fees. With 5 orders instead of 6, it falls to USD 15.00. Illustrative only, not talabat data.',
    },
    recommendations: [
      'Report contribution per order separately for food and talabat mart so grocery investment is judged on its own returns.',
      'Tie talabat pro benefits to cross-vertical use, encouraging food customers to try grocery.',
      'Test promotion depth against holdout groups in each market before scaling offers.',
      'Add store density where order frequency already supports it, rather than spreading coverage thinly.',
    ],
    limitations: [
      'The release does not break out UAE-specific GMV, revenue or customer figures.',
      'GMV and revenue growth rates are stated at constant currency.',
      'Current active customer and subscriber counts were not disclosed.',
      'The website could not be reviewed because automated access was blocked.',
    ],
    sources: [
      { title: 'talabat reports resilient results for Q4 2025, announces disciplined investment cycle to drive long term growth', publisher: 'Zawya (company press release)', date: 'Not stated (results for year to December 2025)', url: SRC.talabatFy25 },
    ],
    updated: '2026-12',
  },
  {
    slug: 'lulu',
    brand: 'LuLu',
    owner: 'Lulu Retail Holdings PLC',
    market: 'Middle East',
    sector: 'Grocery retail and online grocery',
    label: 'Independent Growth Analysis',
    headline: 'Can LuLu turn store and loyalty scale into a profitable online grocery business?',
    summary: 'Lulu Retail grew 2025 revenue 4.1% to USD 7.9 billion while online sales rose 38.6%. E-commerce reached 7.3% of retail sales in Q4 2025, so digital is now a meaningful growth lever.',
    background: "Lulu Retail Holdings operates the LuLu grocery and general merchandise chain across the GCC, including the UAE, Saudi Arabia, Kuwait and Bahrain. It reported 2025 revenue of USD 7.9 billion and net profit of about USD 205 million. The network reached 267 stores after 20 openings in 2025, with 50 more planned between 2026 and 2028. Private label made up 29.8% of sales and the Happiness loyalty programme had 8.4 million members.",
    marketContext: "GCC grocery retail is shaped by a large expatriate population, high smartphone use and strong competition between hypermarket chains, supermarkets and delivery apps. Rapid delivery platforms, including talabat mart, now compete for top-up grocery missions. Large-format grocers hold advantages in range, price and fresh food, but must adapt to customers who expect delivery within hours. Online sales remain a minority of Lulu's revenue, which leaves room to grow.",
    challenges: [
      'Low headline growth. Revenue grew 4.1% in 2025, so online and private label must carry more of the growth.',
      'Online margin. Picking and delivery costs can make small online baskets unprofitable compared with store sales.',
      'Rapid delivery competition. Delivery apps target the same top-up shopping missions.',
      'Store expansion. Fifty planned openings need to complement online demand rather than cannibalise it.',
    ],
    customer: "Lulu serves a broad, value-conscious household base across many nationalities, reflecting the GCC population mix. Weekly stock-up trips to large stores remain important, while online ordering grows for convenience. More than two thirds of sales are linked to loyalty customers, according to 2025 results coverage, which gives Lulu unusually rich purchase data. Online order frequency, basket size and online customer counts are not publicly available.",
    website: "Automated access to the LuLu online store was blocked during this review, so website and conversion observations from a site visit are not available. A manual review would focus on delivery slot availability and speed options, minimum order values, how Happiness loyalty benefits appear at checkout, how out-of-stock substitutions are handled, and whether private label products are surfaced in search results. These factors largely decide online grocery conversion and repeat ordering.",
    search: "No third-party ranking tool was used, so organic visibility figures are not publicly available here. Grocery search demand in the GCC includes branded store queries, offer and promotion searches, and product searches in both English and Arabic. Store pages for 267 locations offer scope for local search visibility. A full audit would check bilingual category coverage, indexation of weekly offer pages and the accuracy of store location listings.",
    paidMedia: "Live creatives were not reviewed in the Meta Ad Library or Google Ads Transparency Center for this analysis, so campaign specifics are not publicly observable here. Marketing spend was not disclosed in the 2025 results coverage reviewed. For a grocer of this scale, paid media usually supports weekly promotions, seasonal events and app acquisition. Loyalty data with 8.4 million members could support far more targeted audiences than broad promotional reach.",
    marketplaces: "Lulu sells online through its own website and app. Grocery retailers in the region also often list on third-party delivery platforms. Whether Lulu does so, and what share of online sales comes through such platforms, is not publicly available in the sources reviewed. The split matters because aggregator sales carry commission costs and give the platform, not the retailer, ownership of the customer relationship and its data.",
    quickCommerce: "Online sales grew 38.6% in 2025 and 51.8% in Q4, reaching 7.3% of total retail sales in Q4. The mix of express delivery and scheduled slots within that is not publicly available. Lulu's 267 stores can act as fulfilment points for fast delivery, which gives a wider range than small dark stores. The risk is in-store congestion and rising picking cost as online volumes grow.",
    measurement: "A sound approach would track online contribution per order after picking, delivery and substitution costs, compared with store contribution. Key measures include online penetration by store and market, basket size by delivery option, substitution and cancellation rates, online adoption among loyalty members, private label share online against in store, and cannibalisation of nearby store sales. Promotions should be tested with matched store groups to measure incremental sales.",
    kpis: [
      { name: 'Revenue', value: 'USD 7.9 billion (AED 29.1 billion), up 4.1%', period: 'FY 2025 (year to December 2025)', sourceUrl: SRC.luluZawya },
      { name: 'Net profit', value: 'About USD 205 million (AED 753 million)', period: 'FY 2025 (year to December 2025)', sourceUrl: SRC.luluZawya },
      { name: 'E-commerce sales growth', value: '38.6% for the year, 51.8% in Q4', period: 'FY 2025 and Q4 2025', sourceUrl: SRC.luluGulfNews },
      { name: 'E-commerce share of retail sales', value: '7.3%', period: 'Q4 2025 (October to December 2025)', sourceUrl: SRC.luluZawya },
      { name: 'Private label share of sales', value: '29.8%', period: 'FY 2025 (year to December 2025)', sourceUrl: SRC.luluGulfNews },
      { name: 'Happiness loyalty members', value: '8.4 million', period: 'As reported with FY 2025 results (February 2026)', sourceUrl: SRC.luluGulfNews },
    ],
    scenario: {
      title: 'Illustrative: why basket size decides online grocery profit',
      formula: 'Online contribution per order = Basket value x Gross margin minus Picking cost minus Delivery cost plus Delivery fee',
      assumptions: [
        'Gross margin of 22% (assumption)',
        'Picking cost of AED 15 per order (assumption)',
        'Delivery cost of AED 20 per order (assumption)',
        'Delivery fee charged of AED 10 (assumption)',
        'Basket values of AED 200 and AED 100 compared',
      ],
      result: 'An AED 200 basket contributes AED 19. An AED 100 basket loses AED 3. Minimum order values and fee design matter as much as traffic. Illustrative only, not Lulu data.',
    },
    recommendations: [
      'Use Happiness loyalty data to move heavy store shoppers online for bulky stock-up items.',
      'Set minimum order values and delivery fees by basket size to protect contribution.',
      'Feature private label prominently online to lift online gross margin.',
      'Track cannibalisation at store catchment level as online penetration rises.',
    ],
    limitations: [
      'Country-level revenue and online splits were not disclosed in the coverage reviewed.',
      'The 7.3% online share refers to Q4 2025, not the full year.',
      'Online order economics are not disclosed, so the scenario uses assumptions only.',
      'The website could not be reviewed because automated access was blocked.',
    ],
    sources: [
      { title: 'Lulu Retail reports record USD 7.9bln revenue for FY 2025', publisher: 'Zawya', date: '2026-02', url: SRC.luluZawya },
      { title: "UAE's Lulu Retail hits record USD 7.9b revenue in 2025, to open 50 GCC stores", publisher: 'Gulf News', date: '2026-02-13', url: SRC.luluGulfNews },
    ],
    updated: '2026-12',
  },
]
