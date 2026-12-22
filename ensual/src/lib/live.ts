import 'server-only'
import { SITE } from '../data/site'

/** Live data for the homepage. Every call is cached and returns an empty value on failure, so the page never breaks. */

const CURRENCIES = ['AED', 'SAR', 'QAR', 'OMR', 'BHD', 'KWD'] as const

export interface Rates {
  /** Indian rupees for one unit of each currency */
  per: Record<string, number>
  /** Date the provider published the rates */
  updated: string
}

export interface Post {
  id: number
  title: string
  excerpt: string
  link: string
  date: string
  image: string | null
}

const getJson = async (url: string, revalidate: number): Promise<unknown> => {
  try {
    const res = await fetch(url, { next: { revalidate }, signal: AbortSignal.timeout(6000) })
    return res.ok ? await res.json() : null
  } catch {
    return null
  }
}

/** Daily reference rates. The free endpoint needs no key and asks for the attribution link shown on the page. */
export async function getRates(): Promise<Rates | null> {
  const d = (await getJson('https://open.er-api.com/v6/latest/INR', 21600)) as { rates?: Record<string, number>; time_last_update_unix?: number } | null
  const r = d?.rates
  if (!d?.time_last_update_unix || !r || CURRENCIES.some((c) => !(r[c] > 0))) return null
  return {
    per: Object.fromEntries(CURRENCIES.map((c) => [c, 1 / r[c]])),
    updated: new Date(d.time_last_update_unix * 1000).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', timeZone: 'Asia/Kolkata' }),
  }
}

const NAMED: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', hellip: '…' }

/** WordPress returns rendered HTML. This gives plain text, which React then escapes. */
const plain = (html: string) =>
  html
    .replace(/<[^>]*>/g, '')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&([a-z]+);/gi, (m, n) => NAMED[n.toLowerCase()] ?? m)
    .trim()

interface WpPost {
  id: number
  date: string
  link: string
  title: { rendered: string }
  excerpt: { rendered: string }
  _embedded?: { 'wp:featuredmedia'?: { source_url?: string; media_details?: { sizes?: Record<string, { source_url: string }> } }[] }
}

/** Latest articles from the Ensual blog through the WordPress REST API. */
export async function getPosts(count = 3): Promise<Post[]> {
  const d = await getJson(`${SITE.blog}wp-json/wp/v2/posts?per_page=${count}&_embed=wp:featuredmedia`, 1800)
  if (!Array.isArray(d)) return []
  return (d as WpPost[])
    .filter((p) => p?.title?.rendered && p.link?.startsWith(SITE.blog))
    .map((p) => {
      const media = p._embedded?.['wp:featuredmedia']?.[0]
      const image = media?.media_details?.sizes?.large?.source_url ?? media?.source_url ?? null
      return {
        id: p.id,
        title: plain(p.title.rendered),
        excerpt: plain(p.excerpt?.rendered ?? ''),
        link: p.link,
        date: new Date(p.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }),
        image: image?.startsWith(SITE.blog) ? image : null,
      }
    })
}
