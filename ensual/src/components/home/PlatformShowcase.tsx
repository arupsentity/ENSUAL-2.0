
/** Platforms by group, named in text. Naming them does not imply partnership or endorsement. */
type Mark = { id: string; name: string; use: string }

const GROUPS: { title: string; text: string; items: Mark[] }[] = [
  {
    title: 'Performance marketing',
    text: 'Search, social and community platforms where demand is created and captured.',
    items: [
      { id: 'google-ads', name: 'Google Ads', use: 'Search, Shopping, Performance Max and YouTube' },
      { id: 'meta-ads', name: 'Meta Ads', use: 'Facebook and Instagram acquisition' },
      { id: 'linkedin-ads', name: 'LinkedIn Ads', use: 'B2B accounts and buying committees' },
      { id: 'snapchat-ads', name: 'Snapchat Ads', use: 'Mobile-first younger audiences' },
      { id: 'reddit-ads', name: 'Reddit Ads', use: 'Communities researching before they buy' },
      { id: 'x-ads', name: 'X Ads', use: 'Launches and live conversation' },
    ],
  },
  {
    title: 'Marketplaces',
    text: 'Where shoppers compare, read reviews and buy.',
    items: [
      { id: 'amazon', name: 'Amazon', use: 'Catalogue, Brand Registry and Amazon Ads' },
      { id: 'flipkart', name: 'Flipkart', use: 'Listings, promotions and Flipkart Ads' },
      { id: 'meesho', name: 'Meesho', use: 'Value-led assortment at scale' },
      { id: 'myntra', name: 'Myntra', use: 'Fashion catalogue and events' },
      { id: 'etsy', name: 'Etsy', use: 'Handmade and design-led products for global buyers' },
    ],
  },
  {
    title: 'Quick commerce',
    text: 'Shelves that refresh every minute, city by city.',
    items: [
      { id: 'blinkit', name: 'Blinkit', use: 'Availability, placement and in-app ads' },
      { id: 'zepto', name: 'Zepto', use: 'Assortment and sponsored listings' },
      { id: 'swiggy-instamart', name: 'Swiggy Instamart', use: 'City-level visibility and promotions' },
    ],
  },
]

export function PlatformShowcase() {
  return (
    <div className="space-y-16">
      {GROUPS.map((g) => (
        <div key={g.title} className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <h3 className="font-heading text-[1.75rem] leading-tight">{g.title}</h3>
            <p className="mt-3 text-ink/70">{g.text}</p>
          </div>
          <ul className="platform-list lg:col-span-9">
            {g.items.map((m, i) => (
              <li key={m.id} data-reveal-css style={{ transitionDelay: `${i * 60}ms` }}>
                <p className="font-heading text-[1.7rem] leading-tight">{m.name}</p>
                <p className="text-ink/75">{m.use}</p>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <p className="text-[0.8rem] text-muted">Platform names and logos are trademarks of their owners and are shown to identify the platforms we work on. They do not imply partnership or endorsement.</p>
    </div>
  )
}
