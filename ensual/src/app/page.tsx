import Home from '../views/Home'
import { JsonLd, ORG_LD, WEBSITE_LD, faqLd, pageMeta } from '../lib/seo'
import { HOME_FAQS } from '../data/home'

export const metadata = pageMeta({
  title: 'Ensual | A Top 1% Growth Agency in India and the UAE',
  absoluteTitle: true,
  description:
    'Ensual helps brands grow through performance marketing, marketplaces and quick commerce in India and the UAE.',
  path: '/',
})

export default function Page() {
  return (
    <>
      <JsonLd data={ORG_LD} />
      <JsonLd data={WEBSITE_LD} />
      <JsonLd data={faqLd(HOME_FAQS)} />
      <Home />
    </>
  )
}
