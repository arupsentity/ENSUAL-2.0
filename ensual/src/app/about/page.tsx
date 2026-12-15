import About from '../../views/About'
import { JsonLd, breadcrumb, pageMeta } from '../../lib/seo'

export const metadata = pageMeta({
  title: 'About the Agency',
  description: 'Learn how Ensual approaches commercial growth through paid media, marketplaces, quick commerce, website development and automation in India and the UAE.',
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
