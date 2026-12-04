import About from '../../views/About'
import { JsonLd, breadcrumb, pageMeta } from '../../lib/seo'
import { SITE } from '../../data/site'

export const metadata = pageMeta({
  title: 'About Ensual | Growth and Performance Marketing Agency',
  description: 'Learn how Ensual helps businesses grow through performance marketing, paid media, SEO, marketplaces and commercial growth strategies across India and the UAE.',
  path: '/about',
})

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumb([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }])} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: SITE.founder,
          jobTitle: 'Founder and Chief Marketing Officer',
          worksFor: { '@id': `${SITE.url}/#organization` },
          url: `${SITE.url}/about#founder`,
          knowsAbout: ['Marketing strategy', 'Performance marketing', 'SaaS marketing', 'D2C growth', 'E-commerce', 'Commercial growth'],
        }}
      />
      <About />
    </>
  )
}
