import { notFound } from 'next/navigation'
import ServicePage from '../../../views/ServicePage'
import { JsonLd, ORG_ID, breadcrumb, faqLd, pageMeta } from '../../../lib/seo'
import { SERVICES, getService } from '../../../data/services'
import { SERVICE_CONTENT } from '../../../data/serviceContent'
import { SITE } from '../../../data/site'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => SERVICES.map((s) => ({ slug: s.slug }))

export async function generateMetadata({ params }: Props) {
  const s = getService((await params).slug)
  if (!s) return {}
  const c = SERVICE_CONTENT[s.slug]
  return pageMeta({ title: c?.metaTitle ?? s.name, description: c?.metaDescription ?? s.seo, path: `/services/${s.slug}` })
}

export default async function Page({ params }: Props) {
  const s = getService((await params).slug)
  if (!s) notFound()
  const c = SERVICE_CONTENT[s.slug]
  return (
    <>
      <JsonLd data={breadcrumb([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }, { name: s.name, path: `/services/${s.slug}` }])} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: s.name,
          serviceType: s.name,
          description: c?.metaDescription ?? s.seo,
          url: `${SITE.url}/services/${s.slug}`,
          provider: { '@id': ORG_ID },
          areaServed: SITE.markets.map((name) => ({ '@type': 'Country', name })),
        }}
      />
      {c && <JsonLd data={faqLd(c.faqs)} />}
      <ServicePage s={s} />
    </>
  )
}
