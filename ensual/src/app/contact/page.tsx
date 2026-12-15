import type { Metadata } from 'next'
import Contact from '../../views/Contact'
import { JsonLd, breadcrumb, pageMeta } from '../../lib/seo'
import { SITE } from '../../data/site'

type Props = { searchParams: Promise<{ service?: string | string[] }> }

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const params = await searchParams
  const service = Array.isArray(params.service) ? params.service[0] : params.service
  const canonicalPath = service
    ? `/contact?service=${encodeURIComponent(service)}`
    : '/contact'

  const baseMetadata = pageMeta({
    title: 'Contact: Discuss Your Growth Challenges',
    description: `Talk to Ensual about growth, paid media, marketplaces and quick commerce in India and the UAE. Call ${SITE.phone} or email ${SITE.email}.`,
    path: '/contact',
  })

  return {
    ...baseMetadata,
    alternates: {
      ...baseMetadata.alternates,
      canonical: canonicalPath,
    },
  }
}

export default async function Page({ searchParams }: Props) {
  const params = await searchParams
  const service = Array.isArray(params.service) ? params.service[0] : params.service

  return (
    <>
      <JsonLd data={breadcrumb([{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }])} />
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'ContactPage', name: 'Contact Ensual', url: `${SITE.url}/contact` }} />
      <Contact initialService={service} />
    </>
  )
}
