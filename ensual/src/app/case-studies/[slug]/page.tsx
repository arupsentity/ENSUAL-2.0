import { notFound } from 'next/navigation'
import AnalysisPage from '../../../views/AnalysisPage'
import { JsonLd, ORG_ID, breadcrumb, pageMeta } from '../../../lib/seo'
import { ANALYSES } from '../../../data/analyses'
import { SITE } from '../../../data/site'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => ANALYSES.map((a) => ({ slug: a.slug }))

const find = (slug: string) => ANALYSES.find((a) => a.slug === slug)

const CASE_STUDY_METADATA: Record<string, { title: string; description: string }> = {
  mamaearth: {
    title: 'Mamaearth Revenue and Profit: Honasa FY26',
    description: 'Mamaearth parent Honasa Consumer reported FY26 revenue of INR 2,391.9 crore and profit after tax of INR 200.2 crore. Review revenue growth, marketing spend and channel strategy.',
  },
  nykaa: {
    title: 'Nykaa Revenue and Profit Analysis FY26',
    description: 'Nykaa crossed INR 10,000 crore in FY26 operating revenue and nearly tripled profit. Explore its growth across beauty, fashion, stores and digital commerce.',
  },
  lenskart: {
    title: 'Lenskart Revenue and Growth Analysis FY26',
    description: 'Lenskart revenue rose 46% in Q4 FY26 and the company added 603 net new stores in FY26. Explore its growth strategy, retail expansion and digital channels.',
  },
  boat: {
    title: 'boAt Revenue and Profit Analysis FY25',
    description: 'boAt parent Imagine Marketing returned to profit in FY25 on broadly flat revenue. Review its financial performance, brand strategy and channel mix.',
  },
  lulu: {
    title: 'LuLu Group Revenue and Retail Growth 2025',
    description: 'LuLu Retail reported USD 7.9 billion revenue in 2025, with online sales rising 38.6%. Explore store expansion, e-commerce and retail growth.',
  },
  talabat: {
    title: 'talabat Revenue and GMV Growth Analysis 2025',
    description: 'talabat reported GMV of USD 9.5 billion in 2025 across eight markets. Explore marketplace growth, quick commerce investment and regional expansion.',
  },
}

export async function generateMetadata({ params }: Props) {
  const a = find((await params).slug)
  if (!a) return {}
  const metadata = CASE_STUDY_METADATA[a.slug]
  return pageMeta({
    title: metadata?.title ?? `${a.brand} Growth Analysis`,
    description: metadata?.description ?? a.summary.slice(0, 158),
    path: `/case-studies/${a.slug}`,
    type: 'article',
  })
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
          '@type': 'Report',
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
