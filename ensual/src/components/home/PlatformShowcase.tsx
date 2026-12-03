import { existsSync } from 'node:fs'
import path from 'node:path'
import { siEtsy, siGoogleads, siMeta, siReddit, siSnapchat, siSwiggy, siX } from 'simple-icons'

/**
 * Platform logo wall. Marks come in this order of preference:
 *  1. An official file placed in /public/platforms/<id>.svg (from the brand's own press or brand resource page)
 *  2. The Simple Icons mark (CC0, brand colour and proportions preserved)
 * Logos keep their original colours on a neutral white tile. They identify
 * the platforms Ensual plans for and do not imply partnership or endorsement.
 */
type Mark = { id: string; name: string; icon?: { path: string; hex: string }; tileBg?: string; iconColor?: string; use: string }

const GROUPS: { title: string; text: string; items: Mark[] }[] = [
  {
    title: 'Performance marketing',
    text: 'Search, social and community platforms where demand is created and captured.',
    items: [
      { id: 'google-ads', name: 'Google Ads', icon: siGoogleads, use: 'Search, Shopping, Performance Max and YouTube' },
      { id: 'meta-ads', name: 'Meta Ads', icon: siMeta, use: 'Facebook and Instagram acquisition' },
      { id: 'linkedin-ads', name: 'LinkedIn Ads', use: 'B2B accounts and buying committees' },
      { id: 'snapchat-ads', name: 'Snapchat Ads', icon: siSnapchat, tileBg: '#FFFC00', iconColor: '#000000', use: 'Mobile-first younger audiences' },
      { id: 'reddit-ads', name: 'Reddit Ads', icon: siReddit, use: 'Communities researching before they buy' },
      { id: 'x-ads', name: 'X Ads', icon: siX, use: 'Launches and live conversation' },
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
      { id: 'etsy', name: 'Etsy', icon: siEtsy, use: 'Handmade and design-led products for global buyers' },
    ],
  },
  {
    title: 'Quick commerce',
    text: 'Shelves that refresh every minute, city by city.',
    items: [
      { id: 'blinkit', name: 'Blinkit', use: 'Availability, placement and in-app ads' },
      { id: 'zepto', name: 'Zepto', use: 'Assortment and sponsored listings' },
      { id: 'swiggy-instamart', name: 'Swiggy Instamart', icon: siSwiggy, use: 'City-level visibility and promotions' },
    ],
  },
]

const hasOfficialFile = (id: string) => existsSync(path.join(process.cwd(), 'public', 'platforms', `${id}.svg`))

function Logo({ m }: { m: Mark }) {
  if (hasOfficialFile(m.id)) return <img src={`/platforms/${m.id}.svg`} alt="" loading="lazy" decoding="async" />
  if (m.icon)
    return (
      <svg viewBox="0 0 24 24" role="presentation" aria-hidden="true" style={{ color: m.iconColor ?? `#${m.icon.hex}` }}>
        <path d={m.icon.path} fill="currentColor" />
      </svg>
    )
  return null
}

export function PlatformShowcase() {
  return (
    <div className="space-y-16">
      {GROUPS.map((g) => (
        <div key={g.title} className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <h3 className="font-heading text-[1.75rem] leading-tight">{g.title}</h3>
            <p className="mt-3 text-ink/70">{g.text}</p>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-9">
            {g.items.map((m, i) => (
              <li key={m.id} data-reveal-css style={{ transitionDelay: `${i * 70}ms` }}>
                <div className="platform-tile group h-full" style={m.tileBg ? { background: m.tileBg } : undefined}>
                  <Logo m={m} />
                  <p className="text-center font-mono text-[0.95rem] text-ink">{m.name}</p>
                  <p className="text-center text-[0.8rem] leading-snug text-ink/60">{m.use}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <p className="text-[0.8rem] text-muted">Platform names and logos are trademarks of their owners and are shown to identify the platforms we work on. They do not imply partnership or endorsement.</p>
    </div>
  )
}
