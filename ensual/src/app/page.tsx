import Home from '../views/Home'
import { JsonLd, ORG_LD, WEBSITE_LD, faqLd, pageMeta } from '../lib/seo'
import { HOME_FAQS } from '../data/home'

export const metadata = pageMeta({
  title: 'Ensual | A Top 1% Growth Agency in India and the UAE',
  absoluteTitle: true,
  description:
    'Ensual is a growth agency for brands in India, the UAE and the Middle East. We find where marketing spend underperforms and build a measurable route to revenue across paid media, marketplaces and quick commerce.',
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
