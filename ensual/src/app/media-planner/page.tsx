import MediaPlanner from '../../views/MediaPlanner'
import { JsonLd, ORG_ID, breadcrumb, pageMeta } from '../../lib/seo'
import { SITE } from '../../data/site'

export const metadata = pageMeta({
  title: 'Smart Media Planner: Build a Media Plan and Download a PDF',
  description: 'Plan your advertising budget across Google, Meta, LinkedIn, marketplaces and quick commerce. Get an indicative allocation, funnel and campaign structure as a PDF.',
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
