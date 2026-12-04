import type { Metadata } from 'next'
import { SITE } from '../data/site'

/** Builds page metadata: unique title, description, canonical URL, Open Graph and Twitter cards. */
export function pageMeta({
  title,
  description,
  path,
  type = 'website',
  noindex = false,
  absoluteTitle = false,
}: {
  title: string
  description: string
  path: string
  type?: 'website' | 'article'
  noindex?: boolean
  absoluteTitle?: boolean
}): Metadata {
  const url = `${SITE.url}${path === '/' ? '' : path}`
  const full = absoluteTitle ? title : `${title} | Ensual`
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    robots: noindex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: { title: full, description, url, type, siteName: 'Ensual', locale: 'en_IN', images: [{ url: `${SITE.url}/brand/og-image.png`, width: 1200, height: 630, alt: 'Ensual' }] },
    twitter: { card: 'summary_large_image', title: full, description, images: [`${SITE.url}/brand/og-image.png`] },
  }
}

export const ORG_ID = `${SITE.url}/#organization`

export const ORG_LD = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': ORG_ID,
  name: 'Ensual',
  alternateName: 'ENSUAL',
  url: SITE.url,
  logo: `${SITE.url}/brand/ensual-social-profile.png`,
  description: SITE.description,
  slogan: SITE.tagline,
  foundingDate: String(SITE.founded),
  founder: { '@type': 'Person', name: SITE.founder, jobTitle: 'Founder and CMO' },
  email: SITE.email,
  telephone: SITE.phone,
  address: {
    '@type': 'PostalAddress',
    addressLocality: SITE.address.locality,
    addressRegion: SITE.address.region,
    postalCode: SITE.address.postalCode,
    addressCountry: SITE.address.country,
  },
  areaServed: SITE.markets.map((name) => ({ '@type': 'Country', name })),
  knowsAbout: ['Growth marketing', 'Performance marketing', 'Search engine optimisation', 'Marketplace management', 'Quick commerce', 'Retail media', 'Conversion rate optimisation', 'Marketing measurement'],
  contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: SITE.email, telephone: SITE.phone, areaServed: ['IN', 'AE'], availableLanguage: ['English', 'Hindi'] },
  sameAs: Object.values(SITE.social).filter(Boolean),
}

export const WEBSITE_LD = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE.url}/#website`,
  name: 'Ensual',
  url: SITE.url,
  publisher: { '@id': ORG_ID },
  inLanguage: 'en-IN',
}

export const breadcrumb = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${SITE.url}${it.path === '/' ? '' : it.path}` })),
})

export const faqLd = (faqs: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
})

/** Server-rendered JSON-LD block. `<` is escaped so content can never close the script tag. */
export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
}
