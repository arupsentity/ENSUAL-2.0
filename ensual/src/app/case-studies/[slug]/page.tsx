import { notFound } from 'next/navigation'
import AnalysisPage from '../../../views/AnalysisPage'
import { JsonLd, ORG_ID, breadcrumb, pageMeta } from '../../../lib/seo'
import { ANALYSES } from '../../../data/analyses'
import { SITE } from '../../../data/site'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => ANALYSES.map((a) => ({ slug: a.slug }))

const find = (slug: string) => ANALYSES.find((a) => a.slug === slug)

export async function generateMetadata({ params }: Props) {
  const a = find((await params).slug)
  if (!a) return {}
  return pageMeta({ title: `${a.brand} Growth Analysis`, description: a.summary.slice(0, 158), path: `/case-studies/${a.slug}`, type: 'article' })
}

export default async function Page({ params }: Props) {
  const a = find((await params).slug)
  if (!a) notFound()
  return (
    <>
      <JsonLd data={breadcrumb([{ name: 'Home', path: '/' }, { name: 'Case Studies', path: '/case-studies' }, { name: a.brand, path: `/case-studies/${a.slug}` }])} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: `${a.brand}: ${a.headline}`,
          description: a.summary,
          about: { '@type': 'Organization', name: a.owner ?? a.brand },
          author: { '@id': ORG_ID },
          publisher: { '@id': ORG_ID },
          mainEntityOfPage: `${SITE.url}/case-studies/${a.slug}`,
          citation: a.sources.map((s) => s.url),
        }}
      />
      <AnalysisPage a={a} />
    </>
  )
}
