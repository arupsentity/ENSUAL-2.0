import About from '../../views/About'
import { JsonLd, breadcrumb, pageMeta } from '../../lib/seo'

export const metadata = pageMeta({
  title: 'About Ensual | Growth and Performance Marketing Agency',
  description: 'Learn how Ensual helps businesses grow through performance marketing, paid media, SEO, marketplaces and commercial growth strategies across India and the UAE.',
  path: '/about',
})

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumb([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }])} />
      <About />
    </>
  )
}
