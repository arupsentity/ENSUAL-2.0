/**
 * Decision-focused content for each service page: the business problem, who
 * the service is for, frequently asked questions and page-specific metadata.
 * Keyed by service slug. Copy rules: no guarantees, no hype, no em dashes.
 */
export interface Faq {
  q: string
  a: string
}

export interface ServiceContent {
  metaTitle: string
  metaDescription: string
  problem: { title: string; body: string[] }
  whoFor: { title: string; text: string }[]
  faqs: Faq[]
}

export const SERVICE_CONTENT: Record<string, ServiceContent> = {
  'performance-marketing': {
    metaTitle: 'Performance Marketing Agency in India and the UAE',
    metaDescription:
      'Paid media across Google, Meta, LinkedIn and retail media, managed against customer acquisition cost, contribution margin and payback. For brands in India, the UAE and the Middle East.',
    problem: {
      title: 'Ad spend keeps rising. Revenue does not keep up.',
      body: [
        'Most brands we speak to can see their platform ROAS. Very few can say what a new customer actually costs once discounts, returns and repeat ad exposure are counted.',
        'Each platform claims credit for the same sale, budgets stay split the way they were last year, and nobody moves money until results are already falling. The result is spend that grows faster than contribution margin.',
        'We plan every channel against one commercial view of spend, new customers and margin, then move budget weekly toward what is producing profitable customers now.',
      ],
    },
    whoFor: [
      { title: 'D2C and e-commerce brands', text: 'Spending across Meta, Google and marketplaces and unsure which spend brings new customers rather than repeat buyers.' },
      { title: 'Lead-led businesses', text: 'Generating plenty of form fills while sales says too few of them are worth calling.' },
      { title: 'Teams preparing to scale', text: 'About to increase budget and wanting to know where returns will flatten before the money is committed.' },
    ],
    faqs: [
      { q: 'What does a performance marketing agency do?', a: 'It plans, buys and optimises paid media such as Google Ads, Meta Ads and LinkedIn Ads against measurable outcomes like sales, qualified leads and customer acquisition cost. A good one also fixes tracking and reports in business terms, not only clicks and impressions.' },
      { q: 'How do you decide budget between Google, Meta and other channels?', a: 'We start from the role each channel plays for your category, current marginal returns and your target acquisition cost. Budget is then reallocated weekly based on reconciled results, not fixed percentage splits.' },
      { q: 'Do you guarantee ROAS or sales?', a: 'No. Results depend on product, price, competition and market conditions. We commit to a clear plan, transparent measurement and disciplined optimisation, and we report honestly on what is and is not working.' },
      { q: 'Which markets do you run campaigns in?', a: 'We work with brands in India, the UAE and the wider Middle East, including campaigns that run across both regions with separate currency, audience and measurement settings.' },
    ],
  },
  'marketplace-management': {
    metaTitle: 'Amazon and Flipkart Marketplace Management Agency',
    metaDescription:
      'Marketplace management for Amazon, Flipkart, Myntra and Meesho. Listings, catalogue, pricing, advertising and SKU profitability managed together as one system.',
    problem: {
      title: 'Marketplace sales are growing. Profit is hard to find.',
      body: [
        'On a marketplace, rank depends on advertising, listing quality, price, reviews and stock at the same time. When different people manage each of these, gains in one area are lost in another.',
        'Brands often push ad spend on products that are low on stock, run promotions without checking contribution after fees, and miss listing errors that quietly suppress visibility.',
        'We manage the full shelf together and report profit by SKU, so you know which products deserve more investment and which are costing you money.',
      ],
    },
    whoFor: [
      { title: 'Brands new to marketplaces', text: 'Launching on Amazon or Flipkart and needing listings, content and advertising set up correctly from the start.' },
      { title: 'Established marketplace sellers', text: 'Selling well but uncertain whether growth is profitable after fees, returns and ad cost.' },
      { title: 'Fashion and lifestyle brands', text: 'Working with Myntra and Meesho, where catalogue standards and event readiness decide visibility.' },
    ],
    faqs: [
      { q: 'How can a brand improve marketplace performance?', a: 'Fix listing quality first, then align advertising to products with healthy stock and margin, and track organic rank on the search terms that matter. Promotions should be planned against contribution, not only top line sales.' },
      { q: 'Do you manage both the account and the advertising?', a: 'Yes. Catalogue, content, pricing inputs and advertising are managed together because each one affects the others on the marketplace algorithm.' },
      { q: 'Which marketplaces do you work with?', a: 'Amazon, Flipkart, Myntra and Meesho in India, with marketplace advertising handled through each platform’s own ad products.' },
    ],
  },
  'quick-commerce': {
    metaTitle: 'Quick Commerce Agency for Blinkit, Zepto and Instamart',
    metaDescription:
      'Quick commerce growth on Blinkit, Zepto and Swiggy Instamart. Assortment, availability, discoverability and sponsored placements managed by city and pin code.',
    problem: {
      title: 'Your products are listed. They are not being found.',
      body: [
        'Quick commerce shoppers decide in seconds on a small screen. If your product is out of stock in a dark store, ranks below the fold or has a weak image, the sale goes to a competitor.',
        'Many brands buy sponsored slots nationally while availability varies city by city. Spend is wasted where stock is missing, and strong cities are under supported.',
        'We connect availability, assortment and advertising by location, so investment goes where products can actually be ordered.',
      ],
    },
    whoFor: [
      { title: 'FMCG and food brands', text: 'Where impulse and top-up purchases now happen on Blinkit, Zepto and Instamart.' },
      { title: 'Emerging D2C brands', text: 'Entering quick commerce for the first time and needing to choose cities, SKUs and pack sizes carefully.' },
      { title: 'Brands with uneven results', text: 'Seeing strong sales in some cities and very little in others without a clear reason.' },
    ],
    faqs: [
      { q: 'How can brands use quick commerce effectively?', a: 'Start with a focused assortment in cities where demand exists, keep availability high, make listings clear on a small screen, and buy sponsored placements only where stock is live. Review results by city and pin code, not only nationally.' },
      { q: 'Which quick commerce platforms do you cover?', a: 'Blinkit, Zepto and Swiggy Instamart. Each platform has different advertising products and reporting, so plans are built per platform.' },
      { q: 'Is quick commerce right for every product?', a: 'No. It suits products bought frequently or urgently, at price points that work with platform fees. We assess fit before recommending investment.' },
    ],
  },
  'google-ads': {
    metaTitle: 'Google Ads Agency for Search, Shopping and Performance Max',
    metaDescription:
      'Google Ads management covering Search, Shopping, Performance Max, YouTube and Demand Gen, built on clean conversion data and query level economics. India and UAE.',
    problem: {
      title: 'Google takes more control every year. Your data decides what it learns.',
      body: [
        'Automated campaigns such as Performance Max optimise toward whatever conversion signal they are given. If that signal is a page view, a duplicate purchase or a low quality lead, the system learns to find more of it.',
        'Brands then see falling search impression share on their own brand terms, rising cost per click and spend drifting into placements that do not convert.',
        'We fix conversion tracking first, structure feeds and campaigns around margin, and keep automation within clear guardrails.',
      ],
    },
    whoFor: [
      { title: 'E-commerce brands', text: 'Relying on Shopping and Performance Max and wanting clarity on which products and queries make money.' },
      { title: 'Lead generation businesses', text: 'Paying for search clicks that turn into enquiries sales cannot use.' },
      { title: 'Brands entering the UAE', text: 'Launching search campaigns in a new market with different competition and cost levels.' },
    ],
    faqs: [
      { q: 'Is Performance Max right for my business?', a: 'It can work well when conversion tracking is accurate and product feeds are well structured. Without those foundations it often spends on low value placements. We assess readiness before recommending it.' },
      { q: 'How long does it take to see results from Google Ads?', a: 'Search campaigns can produce data within days, but automated bidding typically needs several weeks of stable conversion data to optimise. We set expectations based on your volume and market.' },
      { q: 'Do you set up conversion tracking?', a: 'Yes. Enhanced conversions, consent mode and offline conversion imports are part of the setup where relevant, so bidding is based on real outcomes.' },
    ],
  },
  'meta-ads': {
    metaTitle: 'Meta Ads Agency for Facebook and Instagram Advertising',
    metaDescription:
      'Facebook and Instagram advertising with disciplined creative testing, Advantage+ campaigns, catalogue ads and Conversions API set up for reliable measurement.',
    problem: {
      title: 'Your ads stop working faster than you can replace them.',
      body: [
        'Meta now chooses audiences largely on its own. What still decides results is the creative and the quality of the conversion signal it learns from.',
        'Brands that test creative without a plan end up with rising costs, fatigued ads and no clear learning about what message actually sells.',
        'We run structured creative testing with clear decision rules, on top of Conversions API and pixel data that we have validated.',
      ],
    },
    whoFor: [
      { title: 'D2C brands', text: 'Where Meta is the main source of new customers and creative fatigue drives cost up every month.' },
      { title: 'Lead generation businesses', text: 'Using instant forms and needing better lead quality, not just more leads.' },
      { title: 'Catalogue-led retailers', text: 'With large product ranges that need dynamic product ads and retargeting set up properly.' },
    ],
    faqs: [
      { q: 'How can a D2C brand improve customer acquisition on Meta?', a: 'Improve the conversion signal with Conversions API, test distinct creative concepts rather than small variations, and judge results on new customer cost and contribution, not only in-platform ROAS.' },
      { q: 'What is the Conversions API and do I need it?', a: 'It sends conversion events from your server to Meta, which improves match quality when browsers block tracking. For most brands spending meaningfully on Meta it is now essential.' },
      { q: 'How many creatives should we test?', a: 'It depends on budget. The aim is enough spend per concept to reach a decision. We plan test volume against your budget so tests conclude rather than drift.' },
    ],
  },
  'linkedin-ads': {
    metaTitle: 'LinkedIn Ads Agency for B2B Lead Generation',
    metaDescription:
      'LinkedIn advertising for B2B, SaaS and technology companies. Account based campaigns, lead generation and CRM integration measured against pipeline, not form fills.',
    problem: {
      title: 'LinkedIn leads are expensive. Many never become pipeline.',
      body: [
        'B2B purchases involve several decision makers over months. Campaigns optimised for the cheapest form fill attract junior job titles and students, and sales loses trust in marketing.',
        'Without CRM integration, marketing reports leads while sales reports pipeline, and neither team can see which campaigns produce revenue.',
        'We target defined accounts and buying roles, warm them with useful content and measure campaigns against opportunities created in your CRM.',
      ],
    },
    whoFor: [
      { title: 'SaaS and technology companies', text: 'Selling to defined account lists with long sales cycles.' },
      { title: 'Professional services firms', text: 'Needing visibility with senior decision makers in specific industries.' },
      { title: 'Sales teams with poor lead quality', text: 'Where marketing and sales disagree on what a qualified lead is.' },
    ],
    faqs: [
      { q: 'Is LinkedIn advertising worth it for B2B?', a: 'It is often the most precise way to reach decision makers by company, role and seniority. It is expensive per click, so it works best with high value deals, tight targeting and CRM-based measurement.' },
      { q: 'How do you improve lead quality from LinkedIn?', a: 'By narrowing targeting to agreed accounts and roles, qualifying in the form, and optimising toward CRM stages such as sales accepted leads through offline conversion data.' },
      { q: 'Can you connect LinkedIn to our CRM?', a: 'Yes. We set up lead syncing and offline conversion tracking so campaign results can be reported against pipeline.' },
    ],
  },
  'x-ads': {
    metaTitle: 'X Ads Agency for Awareness and Conversion Campaigns',
    metaDescription:
      'X advertising for launches, live moments and conversation-led campaigns, with X Pixel and Conversion API tracking so results can be measured properly.',
    problem: {
      title: 'Timing decides results on X. Most campaigns arrive late.',
      body: [
        'Attention on X moves with news, launches and live events. Campaigns planned weeks in advance with fixed creative often miss the moment they were meant for.',
        'Measurement is another gap. Without the X Pixel and Conversion API, brands cannot see whether engagement translated into visits or sales.',
        'We plan around moments relevant to your category, prepare creative that can move quickly, and set up tracking before spend begins.',
      ],
    },
    whoFor: [
      { title: 'Brands with launches and events', text: 'Where timing and live conversation matter more than always-on reach.' },
      { title: 'Technology and media companies', text: 'Whose audience follows news and industry conversation on X.' },
      { title: 'Brands testing a new channel', text: 'Wanting a contained, well measured test before committing larger budgets.' },
    ],
    faqs: [
      { q: 'When does X advertising make sense?', a: 'When your audience is active in real-time conversation, such as technology, finance, media, sport and launches. It is less suited to categories where purchase research happens elsewhere.' },
      { q: 'Can X Ads drive conversions?', a: 'Yes, with conversion campaigns and proper tracking through the X Pixel and Conversion API. We set clear conversion goals before launch.' },
      { q: 'How do you measure X campaigns?', a: 'Through tracked website actions, brand lift where budgets allow, and comparison with other channels on cost per meaningful outcome.' },
    ],
  },
  'reddit-ads': {
    metaTitle: 'Reddit Ads Agency for Community-Led Advertising',
    metaDescription:
      'Reddit advertising built around communities and genuine interest. Conversation based creative, interest targeting and Reddit Pixel tracking for considered purchases.',
    problem: {
      title: 'Your buyers research on Reddit. Ordinary ads get ignored there.',
      body: [
        'People use Reddit to ask for honest opinions before they buy. Polished advertising that ignores the tone of a community is scrolled past or openly criticised.',
        'Brands either avoid the platform entirely or run generic creative that wastes budget and can harm reputation.',
        'We study the communities where your category is discussed, write creative that respects them and measure results with the Reddit Pixel and Conversions API.',
      ],
    },
    whoFor: [
      { title: 'Technology and SaaS products', text: 'Where users compare tools and ask peers before choosing.' },
      { title: 'Considered consumer purchases', text: 'Such as electronics, fitness, skincare and gaming, where reviews and discussion shape decisions.' },
      { title: 'Brands seeking new audiences', text: 'Looking beyond saturated Meta and Google audiences.' },
    ],
    faqs: [
      { q: 'Does Reddit advertising work in India?', a: 'Reddit’s Indian audience has grown, especially among younger, urban and technology-interested users. It works best for categories discussed actively in relevant communities.' },
      { q: 'What creative works on Reddit?', a: 'Plain, honest and useful creative that matches the style of the community. Overly promotional messaging usually performs poorly.' },
      { q: 'How do you track Reddit campaigns?', a: 'With the Reddit Pixel and Conversions API, plus comment analysis to understand how audiences respond to the message.' },
    ],
  },
  'retail-media': {
    metaTitle: 'Retail Media Agency for Amazon Ads and Flipkart Ads',
    metaDescription:
      'Retail media management for Amazon Ads and Flipkart Ads. Sponsored Products, Sponsored Brands and display measured against total sales, new-to-brand customers and SKU profit.',
    problem: {
      title: 'Retail media reports strong ROAS. Total sales barely move.',
      body: [
        'Much retail media spend goes on your own brand terms and on shoppers who would have bought anyway. The reported return looks healthy while overall sales stay flat.',
        'Bids are often set at campaign level, so high margin and low margin products compete for the same budget.',
        'We segment campaigns by purpose, defend brand terms only where competitors attack them, and judge results by total sales and new-to-brand customers at SKU level.',
      ],
    },
    whoFor: [
      { title: 'Brands selling on Amazon and Flipkart', text: 'Where advertising cost is rising faster than marketplace revenue.' },
      { title: 'Category challengers', text: 'Trying to win generic search terms from established competitors.' },
      { title: 'Brands with wide catalogues', text: 'Needing bids and budgets that reflect the margin of each product.' },
    ],
    faqs: [
      { q: 'What is retail media advertising?', a: 'It is advertising sold by retailers and marketplaces, such as Amazon Ads and Flipkart Ads, shown to shoppers on their platforms close to the point of purchase.' },
      { q: 'How do you measure retail media properly?', a: 'Alongside platform ROAS we track total sales, organic rank, new-to-brand share and profit by SKU. Incrementality matters more than attributed revenue.' },
      { q: 'Should we bid on our own brand terms?', a: 'Sometimes. If competitors are targeting your brand terms, defence can be worthwhile. If not, that spend may be capturing sales you would get anyway. We test before deciding.' },
    ],
  },
  'website-development': {
    metaTitle: 'Conversion-Focused Website Development Agency',
    metaDescription:
      'Fast e-commerce and lead generation websites built on Shopify, WordPress or custom stacks, with conversion tracking, Core Web Vitals and testing built in from the start.',
    problem: {
      title: 'You pay for traffic. Your website loses most of it.',
      body: [
        'Every paid click lands somewhere. Slow mobile pages, unclear product information, long forms and broken tracking quietly lower the return on all of your marketing.',
        'Many websites are designed to look good in a review meeting rather than to help a visitor decide and act.',
        'We build fast, measurable websites and landing pages designed around how your customers actually buy, with analytics events defined before development starts.',
      ],
    },
    whoFor: [
      { title: 'E-commerce brands', text: 'With healthy traffic but weak add-to-cart and checkout rates.' },
      { title: 'Lead generation businesses', text: 'Whose forms are long, slow or disconnected from the CRM.' },
      { title: 'Brands relaunching or replatforming', text: 'Needing to protect search rankings and tracking during the move.' },
    ],
    faqs: [
      { q: 'How can an e-commerce business improve conversion rates?', a: 'Start with mobile speed, clear product information, honest delivery and returns details, and a short checkout. Then test changes with proper measurement rather than guessing.' },
      { q: 'Which platforms do you build on?', a: 'Shopify, WordPress and custom React or Next.js builds, chosen according to your catalogue, integrations, team and budget.' },
      { q: 'Will a new website affect our search rankings?', a: 'It can if URLs, content and redirects are handled poorly. We plan redirects and technical SEO before launch to protect existing visibility.' },
    ],
  },
  'ai-automation': {
    metaTitle: 'AI Agents and Marketing Automation for Growth Teams',
    metaDescription:
      'Custom AI agents and marketing automation for reporting, research, CRM workflows and campaign operations, with human approval at the points that matter.',
    problem: {
      title: 'Your team spends more time preparing work than doing it.',
      body: [
        'Pulling reports from several platforms, checking budgets, updating spreadsheets and passing leads between tools consume a large share of a marketing team’s week.',
        'Manual processes also introduce errors, such as budgets overspent over a weekend or leads that wait days for a reply.',
        'We map these workflows, automate the repetitive parts and build AI agents for research and reporting, with people approving decisions that carry risk.',
      ],
    },
    whoFor: [
      { title: 'Growing marketing teams', text: 'Where reporting and coordination now take more time than strategy.' },
      { title: 'Sales-led businesses', text: 'Needing faster lead routing, follow-up and CRM hygiene.' },
      { title: 'Multi-brand or multi-market operations', text: 'Running similar processes across several accounts or regions.' },
    ],
    faqs: [
      { q: 'What can AI agents do for a marketing team?', a: 'They can gather competitor information, draft reports, monitor campaign anomalies, summarise performance and prepare routine updates. Final decisions on spend and messaging stay with people.' },
      { q: 'Is our data safe with automation?', a: 'We design automations with access limited to what each task needs, keep credentials on secure systems and log agent actions for review.' },
      { q: 'How do you choose what to automate first?', a: 'We measure how long each recurring task takes and how often errors occur, then start with the work that returns the most time with the least risk.' },
    ],
  },
}
