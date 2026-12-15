import Home from '../views/Home'
import { JsonLd, ORG_LD, WEBSITE_LD, faqLd, pageMeta } from '../lib/seo'
import { HOME_FAQS } from '../data/home'

export const metadata = pageMeta({
  title: 'Performance Marketing & Growth Agency in India | Ensual',
  absoluteTitle: true,
  description:
    'Ensual helps brands grow with performance marketing, Google and Meta Ads, marketplace management and quick commerce across India and the UAE.',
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
