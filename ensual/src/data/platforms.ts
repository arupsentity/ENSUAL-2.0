/**
 * Platform marks. Where an official mark is available through Simple Icons
 * (CC0 collection of brand marks sourced from each brand's own resources),
 * it is rendered in a single colour to sit within the ENSUAL palette.
 * Where no permitted asset is bundled, a neutral typographic label is shown
 * instead. To use an official asset downloaded from a brand resource centre,
 * place it in public/platforms/<id>.svg and set `asset` below.
 *
 * Platform marks identify the channels ENSUAL plans for. They do not imply
 * partnership, certification or endorsement.
 */
export type PlatformCategory = 'Search' | 'Social' | 'Video' | 'Retail media' | 'Marketplace' | 'Quick commerce' | 'Programmatic' | 'Audio'

export interface Platform {
  id: string
  name: string
  asset?: string // optional official file in /public/platforms
  categories: PlatformCategory[]
}

const p = (id: string, name: string, categories: PlatformCategory[]): Platform => ({ id, name, categories })

export const PLATFORMS: Record<string, Platform> = {
  google: p('google', 'Google Ads', ['Search']),
  microsoft: p('microsoft', 'Microsoft Advertising', ['Search']),
  apple: p('apple', 'Apple Search Ads', ['Search']),
  meta: p('meta', 'Meta Ads', ['Social']),
  linkedin: p('linkedin', 'LinkedIn Ads', ['Social']),
  tiktok: p('tiktok', 'TikTok Ads', ['Social', 'Video']),
  pinterest: p('pinterest', 'Pinterest Ads', ['Social']),
  snapchat: p('snapchat', 'Snapchat Ads', ['Social']),
  x: p('x', 'X Ads', ['Social']),
  reddit: p('reddit', 'Reddit Ads', ['Social']),
  youtube: p('youtube', 'YouTube Ads', ['Video']),
  metavideo: p('metavideo', 'Meta Video', ['Video']),
  'youtube-shorts': p('youtube-shorts', 'YouTube Shorts', ['Video']),
  reels: p('reels', 'Reels', ['Video', 'Social']),
  ai: p('ai', 'AI', []),
  amazon: p('amazon', 'Amazon Ads', ['Retail media', 'Marketplace']),
  flipkart: p('flipkart', 'Flipkart Ads', ['Retail media', 'Marketplace']),
  walmart: p('walmart', 'Walmart Connect', ['Retail media', 'Marketplace']),
  myntra: p('myntra', 'Myntra', ['Marketplace']),
  meesho: p('meesho', 'Meesho', ['Marketplace']),
  blinkit: p('blinkit', 'Blinkit', ['Quick commerce']),
  zepto: p('zepto', 'Zepto', ['Quick commerce']),
  instamart: p('instamart', 'Swiggy Instamart', ['Quick commerce']),
  bigbasket: p('bigbasket', 'BigBasket', ['Quick commerce']),
  tataneu: p('tataneu', 'Tata Neu', ['Quick commerce']),
  zomato: p('zomato', 'Zomato', ['Quick commerce']),
  programmatic: p('programmatic', 'Programmatic', ['Programmatic']),
  spotify: p('spotify', 'Spotify Ads', ['Audio']),
  // tools referenced on technology pages
  googlebrand: p('googlebrand', 'Google', ['Search']),
  facebook: p('facebook', 'Facebook', ['Social']),
  instagram: p('instagram', 'Instagram', ['Social']),
  shopify: p('shopify', 'Shopify', []),
  wordpress: p('wordpress', 'WordPress', []),
  ga4: p('ga4', 'Google Analytics', []),
  hubspot: p('hubspot', 'HubSpot', []),
  zapier: p('zapier', 'Zapier', []),
  sheets: p('sheets', 'Google Sheets', []),
  whatsapp: p('whatsapp', 'WhatsApp', []),
}

/** Groupings used on the Performance Marketing page. */
export const PLATFORM_GROUPS: { label: string; ids: string[]; note: string }[] = [
  { label: 'Search', ids: ['google', 'microsoft', 'apple'], note: 'Capture intent at the moment of need.' },
  { label: 'Social', ids: ['meta', 'linkedin', 'tiktok', 'pinterest', 'snapchat', 'x', 'reddit'], note: 'Create demand with audience and creative precision.' },
  { label: 'Video and audio', ids: ['youtube', 'tiktok', 'spotify'], note: 'Build memory structures at efficient reach.' },
  { label: 'Retail media', ids: ['amazon', 'flipkart', 'walmart'], note: 'Win the digital shelf where purchase happens.' },
  { label: 'Programmatic', ids: ['programmatic'], note: 'Scale reach across premium open web inventory.' },
]
