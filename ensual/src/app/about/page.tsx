import About from '../../views/About'
import { JsonLd, breadcrumb, pageMeta } from '../../lib/seo'
import { SITE } from '../../data/site'

export const metadata = pageMeta({
  title: 'About Ensual and Founder Arup Mukherjee',
  description: 'How Ensual approaches commercial growth, and the experience of founder and CMO Arup Mukherjee across performance marketing, SaaS, D2C and e-commerce.',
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
