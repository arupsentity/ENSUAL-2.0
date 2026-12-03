import CaseStudies from '../../views/CaseStudies'
import { JsonLd, breadcrumb, pageMeta } from '../../lib/seo'

export const metadata = pageMeta({
  title: 'Independent Growth Analyses of Indian and UAE Brands',
  description: 'Sourced growth breakdowns of brands such as Mamaearth, Nykaa, boAt, Lenskart, talabat and LuLu. Market context, channels, measurement and limitations.',
  path: '/case-studies',
})

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumb([{ name: 'Home', path: '/' }, { name: 'Case Studies', path: '/case-studies' }])} />
      <CaseStudies />
    </>
  )
}
