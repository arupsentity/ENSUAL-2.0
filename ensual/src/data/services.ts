import { PHOTOS } from './site'

export type Pillar = 'media' | 'commerce' | 'technology'
export type ServiceModule =
  | 'platform-matrix'
  | 'flywheel'
  | 'shelf'
  | 'campaign-explorer'
  | 'creative-matrix'
  | 'abm'
  | 'objectives'
  | 'communities'
  | 'search-shelf'
  | 'vitals'
  | 'agent-flow'

export type HeroVariant = 'split' | 'fullbleed' | 'type' | 'dark'

export interface Item {
  title: string
  text: string
}

export interface Service {
  slug: string
  name: string
  pillar: Pillar
  kicker: string
  headline: string
  accent: string // word set in the serif accent
  intro: string
  image: string
  heroVariant: HeroVariant
  module: ServiceModule
  moduleTitle: string
  moduleIntro: string
  capabilities: Item[]
  outcomes: Item[]
  kpis: { label: string; definition: string }[]
  measurement: Item[]
  method: Item[]
  platforms?: string[]
  related: string[]
  seo: string
}

export const PILLARS: Record<Pillar, { name: string; text: string }> = {
  media: {
    name: 'Performance Media',
    text: 'Paid acquisition across search, social, video and retail media, planned against commercial targets rather than platform metrics.',
  },
  commerce: {
    name: 'Commerce and Marketplace Growth',
    text: 'Marketplace and quick commerce operations that connect visibility, availability and advertising into sales.',
  },
  technology: {
    name: 'Technology and Automation',
    text: 'Websites, measurement and AI agents that remove friction from how growth is executed.',
  },
}

export const SERVICES: Service[] = [
  {
    slug: 'performance-marketing',
    name: 'Performance Marketing',
    pillar: 'media',
    kicker: 'Full funnel acquisition',
    headline: 'Every channel accountable to one number.',
    accent: 'one number',
    intro:
      'We plan, buy and optimise paid media across sixteen platforms, with budgets moving toward whatever produces profitable customers this week, not last quarter.',
    image: PHOTOS.analytics,
    heroVariant: 'type',
    module: 'platform-matrix',
    moduleTitle: 'Platform coverage, organised by role',
    moduleIntro: 'Each platform does a different job in the funnel. Select a role to see where it sits.',
    capabilities: [
      { title: 'Full funnel strategy', text: 'Prospecting, consideration and conversion planned as one system with shared budgets and goals.' },
      { title: 'Customer acquisition', text: 'New customer targets set against margin, payback period and lifetime value.' },
      { title: 'Paid media management', text: 'Daily bid, budget and placement management across every active platform.' },
      { title: 'Conversion optimisation', text: 'Landing page and checkout tests that lift the return on every rupee already spent.' },
      { title: 'Audience strategy', text: 'First party data, lookalikes and contextual signals structured for each platform.' },
      { title: 'Creative testing', text: 'Structured concept, hook and format testing with clear decision rules.' },
      { title: 'Attribution and measurement', text: 'Platform reporting reconciled against analytics, backend sales and incrementality tests.' },
      { title: 'Campaign intelligence', text: 'Automated anomaly alerts, pacing checks and competitive monitoring.' },
      { title: 'Performance reporting', text: 'One commercial view of spend, revenue, contribution and customer quality.' },
    ],
    outcomes: [
      { title: 'Lower blended acquisition cost', text: 'Budget follows marginal return across channels instead of fixed splits.' },
      { title: 'Predictable scale', text: 'Spend increases are modelled against diminishing returns before they happen.' },
      { title: 'Cleaner decisions', text: 'One source of truth replaces conflicting platform dashboards.' },
    ],
    kpis: [
      { label: 'Blended CAC', definition: 'Total media spend divided by new customers acquired.' },
      { label: 'MER', definition: 'Total revenue divided by total marketing spend.' },
      { label: 'Contribution margin', definition: 'Revenue after product, fulfilment and media cost.' },
      { label: 'Payback period', definition: 'Months until a cohort recovers its acquisition cost.' },
      { label: 'New customer share', definition: 'Proportion of conversions from first time buyers.' },
    ],
    measurement: [
      { title: 'Platform layer', text: 'Pixel and server side events validated for deduplication and match quality.' },
      { title: 'Analytics layer', text: 'GA4 or equivalent with consistent UTM governance and channel grouping.' },
      { title: 'Business layer', text: 'Backend orders, refunds and margin joined to spend daily.' },
      { title: 'Incrementality layer', text: 'Geo holdouts and conversion lift studies for major budget decisions.' },
    ],
    method: [
      { title: 'Audit', text: 'Account structure, tracking integrity and unit economics.' },
      { title: 'Model', text: 'Channel roles, budget curves and target CAC by segment.' },
      { title: 'Launch', text: 'Rebuilt structures with test plans and decision rules.' },
      { title: 'Compound', text: 'Weekly reallocation and monthly strategic review.' },
    ],
    platforms: ['google', 'meta', 'youtube', 'microsoft', 'linkedin', 'tiktok', 'pinterest', 'snapchat', 'x', 'reddit', 'amazon', 'flipkart', 'walmart', 'programmatic', 'apple', 'spotify'],
    related: ['aurevia-living', 'morrow-collective', 'veyra-electronics'],
    seo: 'Full funnel performance marketing across Google, Meta, YouTube, LinkedIn, retail media and programmatic, managed against commercial outcomes.',
  },
  {
    slug: 'marketplace-management',
    name: 'Marketplace Management',
    pillar: 'commerce',
    kicker: 'E-commerce marketplaces',
    headline: 'Visibility, conversion and supply, run as one engine.',
    accent: 'one engine',
    intro:
      'On a marketplace, advertising, listing quality, price and stock decide rank together. We manage all four so each one makes the others work harder.',
    image: PHOTOS.warehouse,
    heroVariant: 'split',
    module: 'flywheel',
    moduleTitle: 'The marketplace flywheel',
    moduleIntro: 'Sales velocity improves organic rank, which lowers the cost of the next sale. Explore how each lever feeds the next.',
    capabilities: [
      { title: 'Amazon Seller Central', text: 'Account health, catalogue, A+ content, Brand Registry and advertising.' },
      { title: 'Flipkart Seller Hub', text: 'Listings, pricing, promotions and Flipkart Ads managed together.' },
      { title: 'Myntra', text: 'Fashion catalogue standards, imagery and event readiness.' },
      { title: 'Meesho', text: 'Value focused assortment and price competitiveness at scale.' },
      { title: 'Walmart Marketplace', text: 'Listing quality, content scores and Walmart Connect campaigns.' },
      { title: 'Listing optimisation', text: 'Titles, attributes and imagery written for search relevance and conversion.' },
      { title: 'Catalogue management', text: 'Variation structures, attribute completeness and error resolution.' },
      { title: 'Pricing and promotions', text: 'Deal calendars, coupons and price position against competitors.' },
      { title: 'Marketplace analytics', text: 'Share of search, conversion by ASIN or FSN and contribution by SKU.' },
      { title: 'Inventory coordination', text: 'Stock cover planning so advertising never pushes unavailable products.' },
    ],
    outcomes: [
      { title: 'Higher organic rank', text: 'Advertising is used to build velocity on the terms that matter most.' },
      { title: 'Better conversion', text: 'Content and reviews improve the return on every sponsored click.' },
      { title: 'Protected margin', text: 'Promotions are planned against contribution, not only top line.' },
    ],
    kpis: [
      { label: 'TACoS', definition: 'Ad spend as a share of total marketplace sales.' },
      { label: 'Share of search', definition: 'Visibility on priority keywords versus competitors.' },
      { label: 'Unit session percentage', definition: 'Orders divided by product page sessions.' },
      { label: 'Buy Box share', definition: 'Proportion of views where you hold the Buy Box.' },
      { label: 'In stock rate', definition: 'Days in stock for advertised SKUs.' },
    ],
    measurement: [
      { title: 'SKU economics', text: 'Fees, returns and ad cost mapped to every listing.' },
      { title: 'Search position tracking', text: 'Organic and sponsored rank on priority terms.' },
      { title: 'Advertising attribution', text: 'Sponsored sales versus total sales lift by SKU.' },
      { title: 'Operational health', text: 'Account health, stock cover and listing errors.' },
    ],
    method: [
      { title: 'Catalogue audit', text: 'Listing quality, rank and profit by SKU.' },
      { title: 'Prioritise', text: 'Hero SKUs and terms where rank is winnable.' },
      { title: 'Activate', text: 'Content, pricing and advertising launched together.' },
      { title: 'Scale', text: 'Expand terms and SKUs as organic rank compounds.' },
    ],
    platforms: ['amazon', 'flipkart', 'myntra', 'meesho', 'walmart'],
    related: ['orovia-home', 'forme-studio', 'veyra-electronics'],
    seo: 'E-commerce marketplace management for Amazon, Flipkart, Myntra, Meesho and Walmart. Listings, catalogue, pricing, advertising and analytics.',
  },
  {
    slug: 'quick-commerce',
    name: 'Quick Commerce',
    pillar: 'commerce',
    kicker: 'Ten minute commerce',
    headline: 'Win the shelf that refreshes every minute.',
    accent: 'every minute',
    intro:
      'Quick commerce rewards availability, assortment and placement in the exact pin codes where demand lives. We manage the shelf, the stock signal and the sponsored slots together.',
    image: PHOTOS.grocery,
    heroVariant: 'fullbleed',
    module: 'shelf',
    moduleTitle: 'A dark store shelf, simplified',
    moduleIntro: 'Toggle the levers to see how availability, placement and price change what a shopper sees in the first scroll.',
    capabilities: [
      { title: 'Assortment management', text: 'Right SKUs and pack sizes per city and dark store cluster.' },
      { title: 'Catalogue optimisation', text: 'Images, titles and attributes built for small screen decisions.' },
      { title: 'Product discoverability', text: 'Category, search and widget placement strategy.' },
      { title: 'Sponsored placements', text: 'Search, category and banner ads bought where stock is live.' },
      { title: 'Retail media advertising', text: 'Platform ad products planned against incremental sales.' },
      { title: 'Promotional planning', text: 'Event and price calendars aligned to platform sale moments.' },
      { title: 'Availability coordination', text: 'Stock signals from distribution partners fed into ad pacing.' },
      { title: 'Sales and visibility analytics', text: 'Pin code level share of shelf, availability and sales.' },
    ],
    outcomes: [
      { title: 'More first scroll visibility', text: 'Products appear where shoppers decide in seconds.' },
      { title: 'Less wasted spend', text: 'Ads pause automatically where stock is out.' },
      { title: 'City level clarity', text: 'Growth decisions made by pin code, not national averages.' },
    ],
    kpis: [
      { label: 'Availability', definition: 'Share of dark stores where the SKU is orderable.' },
      { label: 'Share of shelf', definition: 'Visibility in category and search results.' },
      { label: 'ROAS by city', definition: 'Attributed sales per unit of ad spend, per city.' },
      { label: 'Repeat rate', definition: 'Customers who reorder within 30 days.' },
    ],
    measurement: [
      { title: 'Pin code coverage', text: 'Availability and visibility tracked by location.' },
      { title: 'Ad to stock linkage', text: 'Spend correlated with orderable inventory.' },
      { title: 'Promotion analysis', text: 'Incremental units versus baseline for each event.' },
    ],
    method: [
      { title: 'Map', text: 'Cities, dark stores and category demand.' },
      { title: 'Stock', text: 'Assortment and replenishment cadence.' },
      { title: 'Place', text: 'Sponsored slots where availability is high.' },
      { title: 'Tune', text: 'Weekly city level reallocation.' },
    ],
    platforms: ['blinkit', 'zepto', 'instamart', 'bigbasket', 'tataneu', 'zomato'],
    related: ['morrow-collective', 'nuvora-wellness'],
    seo: 'Quick commerce management for Blinkit, Zepto, Swiggy Instamart, BigBasket and Tata Neu. Assortment, discoverability, sponsored placements and analytics.',
  },
  {
    slug: 'google-ads',
    name: 'Google Ads',
    pillar: 'media',
    kicker: 'Search, Shopping and YouTube',
    headline: 'Intent, captured at the moment it forms.',
    accent: 'the moment',
    intro:
      'From exact match search to Performance Max, we structure Google Ads around clean conversion data, product feeds and query level economics.',
    image: PHOTOS.code,
    heroVariant: 'dark',
    module: 'campaign-explorer',
    moduleTitle: 'Campaign type explorer',
    moduleIntro: 'Select a campaign type to see its role, inventory and an illustrative KPI profile. Figures are illustrative ranges, not benchmarks.',
    capabilities: [
      { title: 'Search campaigns', text: 'Query mining, match type strategy and ad copy testing.' },
      { title: 'Performance Max', text: 'Asset groups, audience signals and feed segmentation with guardrails.' },
      { title: 'Shopping campaigns', text: 'Feed optimisation and margin based product grouping.' },
      { title: 'YouTube campaigns', text: 'Video reach and action campaigns built around creative sequences.' },
      { title: 'Demand Gen', text: 'Visual prospecting across YouTube, Discover and Gmail.' },
      { title: 'Display campaigns', text: 'Remarketing and contextual reach with placement control.' },
      { title: 'App campaigns', text: 'Install and in app event optimisation.' },
      { title: 'Conversion tracking', text: 'Enhanced conversions, consent mode and offline imports.' },
      { title: 'Merchant Center', text: 'Feed health, policy compliance and supplemental feeds.' },
    ],
    outcomes: [
      { title: 'Efficient demand capture', text: 'Spend concentrated on queries that convert profitably.' },
      { title: 'Healthier automation', text: 'Smart bidding fed with accurate, value based signals.' },
      { title: 'Feed led growth', text: 'Product data becomes a performance lever.' },
    ],
    kpis: [
      { label: 'Impression share', definition: 'Share of eligible auctions won on priority terms.' },
      { label: 'Conversion value per cost', definition: 'Tracked conversion value divided by spend.' },
      { label: 'Search term coverage', definition: 'Spend on relevant versus irrelevant queries.' },
      { label: 'Feed approval rate', definition: 'Products eligible to serve in Shopping and PMax.' },
    ],
    measurement: [
      { title: 'Enhanced conversions', text: 'Hashed first party data improves match rates.' },
      { title: 'Consent mode', text: 'Modelled conversions where consent is declined.' },
      { title: 'Offline imports', text: 'Qualified leads and revenue pushed back to bidding.' },
    ],
    method: [
      { title: 'Account audit', text: 'Structure, tracking, feed and query waste.' },
      { title: 'Rebuild', text: 'Campaign architecture aligned to margin tiers.' },
      { title: 'Signal', text: 'Value based bidding with clean conversion data.' },
      { title: 'Expand', text: 'New inventory once the core is efficient.' },
    ],
    platforms: ['google', 'youtube'],
    related: ['veyra-electronics', 'aurevia-living'],
    seo: 'Google Ads management: Search, Performance Max, Shopping, YouTube, Demand Gen, Display, App campaigns and Merchant Center.',
  },
  {
    slug: 'meta-ads',
    name: 'Meta Ads',
    pillar: 'media',
    kicker: 'Facebook and Instagram',
    headline: 'Creative is the new targeting.',
    accent: 'targeting',
    intro:
      'Meta now finds audiences for you. What it cannot do is decide what to say. We run disciplined creative testing on clean signal so the algorithm learns from the right outcomes.',
    image: PHOTOS.fashionEditorial,
    heroVariant: 'split',
    module: 'creative-matrix',
    moduleTitle: 'Creative testing matrix',
    moduleIntro: 'Concepts are tested across formats with fixed budgets and clear decision rules. Click any cell to see what it tests.',
    capabilities: [
      { title: 'Facebook advertising', text: 'Feed, Reels and Marketplace placements.' },
      { title: 'Instagram advertising', text: 'Feed, Stories, Reels and Explore.' },
      { title: 'Advantage+ campaigns', text: 'Sales and app campaigns with sensible guardrails.' },
      { title: 'Sales campaigns', text: 'Purchase and value optimisation.' },
      { title: 'Lead generation', text: 'Instant forms with qualification and CRM sync.' },
      { title: 'Catalogue campaigns', text: 'Dynamic product ads for prospecting and retargeting.' },
      { title: 'Retargeting', text: 'Recency based sequences with frequency control.' },
      { title: 'Creative testing', text: 'Concept, hook and format tests with fixed rules.' },
      { title: 'Conversions API', text: 'Server side events with deduplication.' },
      { title: 'Pixel implementation', text: 'Standard events and parameters validated end to end.' },
      { title: 'Measurement', text: 'Lift studies and reconciliation with backend data.' },
    ],
    outcomes: [
      { title: 'Faster learning', text: 'Winning concepts identified in days, not months.' },
      { title: 'Stronger signal', text: 'Higher event match quality improves delivery.' },
      { title: 'Less fatigue', text: 'A steady creative pipeline keeps CPMs stable.' },
    ],
    kpis: [
      { label: 'Thumb stop rate', definition: 'Three second video views divided by impressions.' },
      { label: 'Hold rate', definition: 'ThruPlays divided by three second views.' },
      { label: 'Event match quality', definition: 'Meta score for customer data in server events.' },
      { label: 'Cost per purchase', definition: 'Spend divided by attributed purchases.' },
    ],
    measurement: [
      { title: 'Signal quality', text: 'Pixel and Conversions API with deduplication.' },
      { title: 'Creative analytics', text: 'Performance broken down by concept and hook.' },
      { title: 'Lift testing', text: 'Conversion lift for large budget changes.' },
    ],
    method: [
      { title: 'Signal', text: 'Fix events and match quality first.' },
      { title: 'Concepts', text: 'Distinct angles, not variations of one idea.' },
      { title: 'Test', text: 'Fixed budgets and stop rules.' },
      { title: 'Scale', text: 'Winners graduated into evergreen campaigns.' },
    ],
    platforms: ['meta', 'facebook', 'instagram'],
    related: ['forme-studio', 'nuvora-wellness'],
    seo: 'Meta Ads management for Facebook and Instagram: Advantage+, catalogue, lead generation, creative testing and Conversions API.',
  },
  {
    slug: 'linkedin-ads',
    name: 'LinkedIn Ads',
    pillar: 'media',
    kicker: 'B2B demand generation',
    headline: 'Reach the buying committee, not just the buyer.',
    accent: 'buying committee',
    intro:
      'B2B purchases involve many people over many months. We use LinkedIn to warm entire accounts before sales ever calls.',
    image: PHOTOS.towersDark,
    heroVariant: 'dark',
    module: 'abm',
    moduleTitle: 'Account based programme',
    moduleIntro: 'Accounts move through tiers as engagement grows. Each tier gets different formats and budget weight.',
    capabilities: [
      { title: 'Lead generation', text: 'Lead Gen Forms with qualification and CRM routing.' },
      { title: 'Sponsored content', text: 'Single image, video and carousel in the feed.' },
      { title: 'Conversation Ads', text: 'Guided messaging journeys with multiple paths.' },
      { title: 'Document Ads', text: 'Gated or open reports previewed in feed.' },
      { title: 'Thought leadership', text: 'Promoting executive posts to target accounts.' },
      { title: 'Account based marketing', text: 'Matched account lists in engagement tiers.' },
      { title: 'B2B demand generation', text: 'Pipeline focused programmes measured in revenue.' },
    ],
    outcomes: [
      { title: 'Warmer pipeline', text: 'Sales talks to accounts that already know you.' },
      { title: 'Better lead quality', text: 'Qualification at the form, not after.' },
      { title: 'Revenue visibility', text: 'Spend tied to opportunities and closed revenue.' },
    ],
    kpis: [
      { label: 'Account penetration', definition: 'Target accounts with engaged members.' },
      { label: 'Cost per qualified lead', definition: 'Spend divided by sales accepted leads.' },
      { label: 'Pipeline influenced', definition: 'Opportunity value with prior ad engagement.' },
      { label: 'Engagement rate', definition: 'Clicks, reactions and shares over impressions.' },
    ],
    measurement: [
      { title: 'CRM integration', text: 'Leads and stages synced with HubSpot or Salesforce.' },
      { title: 'Company engagement', text: 'Account level engagement scores.' },
      { title: 'Offline conversions', text: 'Opportunities sent back to campaign optimisation.' },
    ],
    method: [
      { title: 'Define', text: 'ICP, account lists and buying roles.' },
      { title: 'Warm', text: 'Thought leadership to the whole committee.' },
      { title: 'Convert', text: 'Offers to engaged accounts.' },
      { title: 'Prove', text: 'Pipeline and revenue reporting.' },
    ],
    platforms: ['linkedin', 'hubspot'],
    related: ['veyra-electronics'],
    seo: 'LinkedIn Ads for B2B: lead generation, sponsored content, Conversation Ads, Document Ads, thought leadership and account based marketing.',
  },
  {
    slug: 'x-ads',
    name: 'X Ads',
    pillar: 'media',
    kicker: 'Real time attention',
    headline: 'Join the conversation while it is happening.',
    accent: 'happening',
    intro: 'X is where news, launches and live moments move fastest. We plan campaigns around timing and relevance, with conversion tracking that holds up.',
    image: PHOTOS.towers,
    heroVariant: 'type',
    module: 'objectives',
    moduleTitle: 'Objective planner',
    moduleIntro: 'Each objective changes the bidding, format and success metric. Select one to see the plan.',
    capabilities: [
      { title: 'Awareness', text: 'Reach and video views around launches and live events.' },
      { title: 'Engagement', text: 'Promoted posts that join relevant conversations.' },
      { title: 'Website traffic', text: 'Link clicks to content and product pages.' },
      { title: 'Conversions', text: 'Pixel and API tracked purchases and sign ups.' },
    ],
    outcomes: [
      { title: 'Moment relevance', text: 'Presence when your category is being discussed.' },
      { title: 'Efficient reach', text: 'Targeting by keyword, interest and follower lookalike.' },
    ],
    kpis: [
      { label: 'Cost per engagement', definition: 'Spend divided by engagements.' },
      { label: 'Video completion rate', definition: 'Completed views over starts.' },
      { label: 'Cost per site visit', definition: 'Spend divided by landing page views.' },
    ],
    measurement: [
      { title: 'X Pixel and Conversion API', text: 'Site events tracked server and browser side.' },
      { title: 'Brand lift', text: 'Survey based lift where budgets allow.' },
    ],
    method: [
      { title: 'Listen', text: 'Map category conversations and timings.' },
      { title: 'Plan', text: 'Objective, audience and moment calendar.' },
      { title: 'Activate', text: 'Launch with fast creative iteration.' },
      { title: 'Review', text: 'Keep what drives site outcomes.' },
    ],
    platforms: ['x'],
    related: ['morrow-collective'],
    seo: 'X Ads planning for awareness, engagement, website traffic and conversion campaigns.',
  },
  {
    slug: 'reddit-ads',
    name: 'Reddit Ads',
    pillar: 'media',
    kicker: 'Community led growth',
    headline: 'Earn attention where people go to decide.',
    accent: 'to decide',
    intro: 'Reddit users research before they buy. We plan creative that respects each community and targeting that follows genuine interest.',
    image: PHOTOS.studio,
    heroVariant: 'split',
    module: 'communities',
    moduleTitle: 'Community map',
    moduleIntro: 'Illustrative example for a consumer electronics brand. Communities are grouped by intent. Hover to see the creative angle for each.',
    capabilities: [
      { title: 'Community led targeting', text: 'Subreddit selection by relevance and intent.' },
      { title: 'Conversation based creative', text: 'Native, text forward ads that read like useful posts.' },
      { title: 'Interest targeting', text: 'Interest and keyword audiences for scale.' },
      { title: 'Conversion campaigns', text: 'Reddit Pixel and Conversions API for purchase optimisation.' },
    ],
    outcomes: [
      { title: 'High intent reach', text: 'Audiences actively comparing options.' },
      { title: 'Trust', text: 'Creative that adds to the conversation.' },
    ],
    kpis: [
      { label: 'Upvote ratio', definition: 'Community sentiment toward promoted posts.' },
      { label: 'Cost per click', definition: 'Spend divided by clicks.' },
      { label: 'Conversion rate', definition: 'Tracked conversions over clicks.' },
    ],
    measurement: [
      { title: 'Reddit Pixel and CAPI', text: 'Server and browser events with deduplication.' },
      { title: 'Comment analysis', text: 'Qualitative feedback mined from ad threads.' },
    ],
    method: [
      { title: 'Research', text: 'Read the communities first.' },
      { title: 'Write', text: 'Native, useful creative.' },
      { title: 'Test', text: 'Community versus interest targeting.' },
      { title: 'Scale', text: 'Expand what earns positive engagement.' },
    ],
    platforms: ['reddit'],
    related: ['veyra-electronics'],
    seo: 'Reddit Ads strategy: community targeting, conversation based creative, interest targeting and conversion campaigns.',
  },
  {
    slug: 'retail-media',
    name: 'Retail Media Advertising',
    pillar: 'commerce',
    kicker: 'Marketplace advertising',
    headline: 'Advertise where the checkout is one tap away.',
    accent: 'one tap',
    intro: 'Retail media sits closest to purchase. We manage Sponsored Products, Sponsored Brands and display across Amazon, Flipkart and Walmart against total sales impact.',
    image: PHOTOS.shoppingBags,
    heroVariant: 'fullbleed',
    module: 'search-shelf',
    moduleTitle: 'Anatomy of a marketplace search page',
    moduleIntro: 'Select an ad type to see where it appears in a typical results page and what it is built to do.',
    capabilities: [
      { title: 'Amazon Ads', text: 'Sponsored Products, Brands, Display and DSP.' },
      { title: 'Flipkart Ads', text: 'Product listing ads, brand ads and display.' },
      { title: 'Walmart Connect', text: 'Sponsored Search and onsite display.' },
      { title: 'Sponsored Product campaigns', text: 'Keyword and product targeting by SKU economics.' },
      { title: 'Sponsored Brand campaigns', text: 'Headline, video and store spotlight placements.' },
      { title: 'Retail media measurement', text: 'New to brand, halo sales and TACoS reporting.' },
    ],
    outcomes: [
      { title: 'Profitable sales', text: 'Bids set from SKU margin, not average ACoS.' },
      { title: 'Defended terms', text: 'Branded search protected from conquesting.' },
      { title: 'Category growth', text: 'Generic terms won with rank building campaigns.' },
    ],
    kpis: [
      { label: 'ACoS', definition: 'Ad spend divided by attributed ad sales.' },
      { label: 'TACoS', definition: 'Ad spend divided by total sales.' },
      { label: 'New to brand share', definition: 'Ad orders from first time brand buyers.' },
      { label: 'Top of search share', definition: 'Impression share in the first row.' },
    ],
    measurement: [
      { title: 'SKU level profitability', text: 'Bids linked to contribution margin.' },
      { title: 'Halo and new to brand', text: 'Sales beyond the advertised SKU.' },
      { title: 'Marketing cloud analysis', text: 'Path to purchase where access is available.' },
    ],
    method: [
      { title: 'Segment', text: 'Brand, category and competitor terms.' },
      { title: 'Bid', text: 'Targets per SKU margin.' },
      { title: 'Harvest', text: 'Search terms moved to exact campaigns.' },
      { title: 'Expand', text: 'Display and video once search is efficient.' },
    ],
    platforms: ['amazon', 'flipkart', 'walmart'],
    related: ['orovia-home', 'veyra-electronics'],
    seo: 'Retail media advertising on Amazon Ads, Flipkart Ads and Walmart Connect. Sponsored Products, Sponsored Brands and retail media measurement.',
  },
  {
    slug: 'website-development',
    name: 'Website Development',
    pillar: 'technology',
    kicker: 'Digital experience',
    headline: 'Sites engineered to convert, not just to impress.',
    accent: 'to convert',
    intro: 'Every acquisition rupee lands somewhere. We build fast commerce and lead generation experiences with measurement built in from the first line of code.',
    image: PHOTOS.codeScreen,
    heroVariant: 'type',
    module: 'vitals',
    moduleTitle: 'Speed is a conversion lever',
    moduleIntro: 'Adjust load time to see how an illustrative conversion model responds. The curve is an assumption for discussion, not a guarantee.',
    capabilities: [
      { title: 'E-commerce websites', text: 'Catalogue, search, checkout and post purchase flows.' },
      { title: 'Conversion focused websites', text: 'Lead generation sites with qualification built in.' },
      { title: 'Headless commerce', text: 'Composable stacks for speed and flexibility.' },
      { title: 'Landing pages', text: 'Campaign specific pages built and tested quickly.' },
      { title: 'WordPress', text: 'Performant, secure builds with custom blocks.' },
      { title: 'Shopify', text: 'Themes, apps and Shopify Plus extensions.' },
      { title: 'Custom development', text: 'React and Next.js applications and integrations.' },
      { title: 'Website performance', text: 'Core Web Vitals, image delivery and caching.' },
      { title: 'CRO implementation', text: 'A/B tests, personalisation and analytics.' },
    ],
    outcomes: [
      { title: 'Higher conversion rate', text: 'Speed, clarity and trust improve every channel.' },
      { title: 'Lower acquisition cost', text: 'Better landing pages raise ad quality scores.' },
      { title: 'Faster iteration', text: 'Marketing teams ship pages without engineering queues.' },
    ],
    kpis: [
      { label: 'LCP', definition: 'Largest Contentful Paint, target under 2.5 seconds.' },
      { label: 'INP', definition: 'Interaction to Next Paint, target under 200 ms.' },
      { label: 'CLS', definition: 'Cumulative Layout Shift, target under 0.1.' },
      { label: 'Conversion rate', definition: 'Sessions that complete the primary goal.' },
    ],
    measurement: [
      { title: 'Field data', text: 'Real user Core Web Vitals from CrUX and RUM.' },
      { title: 'Event schema', text: 'Analytics and ad platform events designed upfront.' },
      { title: 'Experimentation', text: 'Server side or client side test frameworks.' },
    ],
    method: [
      { title: 'Discover', text: 'Users, funnels and technical constraints.' },
      { title: 'Design', text: 'Wireframes and design systems.' },
      { title: 'Build', text: 'Performance budgets enforced in CI.' },
      { title: 'Optimise', text: 'Testing roadmap after launch.' },
    ],
    platforms: ['shopify', 'wordpress', 'ga4'],
    related: ['aurevia-living', 'morrow-collective'],
    seo: 'Website development for e-commerce and lead generation: Shopify, WordPress, headless commerce, landing pages, performance and CRO.',
  },
  {
    slug: 'ai-automation',
    name: 'AI Agents and Automation',
    pillar: 'technology',
    kicker: 'AI workforce',
    headline: 'Agents that do the work between the work.',
    accent: 'between the work',
    intro:
      'Research, reporting, checks and hand offs consume most of a marketing team’s week. We design AI agents and automations that take that load, with people approving what matters.',
    image: PHOTOS.techLab,
    heroVariant: 'dark',
    module: 'agent-flow',
    moduleTitle: 'A connected agent workflow',
    moduleIntro: 'An illustrative weekly performance cycle. Data flows from sources, through agents, to a human decision. Press run to trace it.',
    capabilities: [
      { title: 'Custom AI agents', text: 'Purpose built agents with defined tools and approvals.' },
      { title: 'Marketing automation', text: 'Lifecycle journeys across email, WhatsApp and CRM.' },
      { title: 'Research agents', text: 'Market, keyword and audience research on demand.' },
      { title: 'Competitor intelligence', text: 'Ad libraries, pricing and positioning tracked weekly.' },
      { title: 'Reporting automation', text: 'Cross platform reports assembled and annotated.' },
      { title: 'CRM automation', text: 'Lead scoring, routing and follow up sequences.' },
      { title: 'Workflow orchestration', text: 'Multi step processes with human checkpoints.' },
      { title: 'AI assisted campaign operations', text: 'Pacing checks, anomaly alerts and naming hygiene.' },
      { title: 'Data integrations', text: 'Ad platforms, analytics, commerce and CRM connected.' },
    ],
    outcomes: [
      { title: 'Hours returned', text: 'Analysts spend time on decisions, not data wrangling.' },
      { title: 'Fewer errors', text: 'Automated checks catch budget and tracking issues early.' },
      { title: 'Faster response', text: 'Leads and anomalies handled in minutes.' },
    ],
    kpis: [
      { label: 'Hours automated', definition: 'Manual hours replaced per week, measured before and after.' },
      { label: 'Time to insight', definition: 'Time from data availability to decision ready report.' },
      { label: 'Lead response time', definition: 'Minutes from enquiry to first contact.' },
      { label: 'Error rate', definition: 'Issues caught by automated checks versus missed.' },
    ],
    measurement: [
      { title: 'Process baseline', text: 'Time and error rates measured before automation.' },
      { title: 'Agent logs', text: 'Every action recorded and reviewable.' },
      { title: 'Human approval points', text: 'Spend, publishing and messaging always need approval.' },
    ],
    method: [
      { title: 'Map', text: 'Processes, owners and time spent.' },
      { title: 'Prioritise', text: 'Repetitive, high volume, low risk work first.' },
      { title: 'Build', text: 'Agents with tools, guardrails and logs.' },
      { title: 'Govern', text: 'Monitoring, review and continuous improvement.' },
    ],
    platforms: ['hubspot', 'sheets', 'whatsapp', 'zapier', 'ga4'],
    related: ['nuvora-wellness', 'aurevia-living'],
    seo: 'AI agents and marketing automation: research agents, competitor intelligence, reporting automation, CRM automation and workflow orchestration.',
  },
]

export const getService = (slug?: string) => SERVICES.find((s) => s.slug === slug)
