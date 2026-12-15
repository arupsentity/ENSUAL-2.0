import MediaPlanner from '../../views/MediaPlanner'
import { JsonLd, ORG_ID, breadcrumb, pageMeta } from '../../lib/seo'
import { SITE } from '../../data/site'

export const metadata = pageMeta({
  title: 'Media Planner: Build a Paid Media Plan',
  description: 'Plan budgets across Google, Meta, LinkedIn, marketplaces and quick commerce. Build an indicative media plan with channel allocation and campaign structure.',
  path: '/media-planner',
})

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumb([{ name: 'Home', path: '/' }, { name: 'Media Planner', path: '/media-planner' }])} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'Ensual Smart Media Planner',
          url: `${SITE.url}/media-planner`,
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Any',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
          publisher: { '@id': ORG_ID },
        }}
      />
      <MediaPlanner />
    </>
  )
}
