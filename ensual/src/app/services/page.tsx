import Services from '../../views/Services'
import { JsonLd, breadcrumb, pageMeta } from '../../lib/seo'
import { SERVICES } from '../../data/services'
import { SITE } from '../../data/site'

export const metadata = pageMeta({
  title: 'Performance Marketing and E-commerce Growth Services',
  description: 'Explore performance marketing, Google Ads, Meta Ads, marketplace management, quick commerce, retail media, website development and AI automation.',
  path: '/services',
})

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumb([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }])} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          itemListElement: SERVICES.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.name, url: `${SITE.url}/services/${s.slug}` })),
        }}
      />
      <Services />
    </>
  )
}
