import Careers from '../../views/Careers'
import { pageMeta } from '../../lib/seo'

export const metadata = pageMeta({ title: 'Careers at Ensual', description: 'Work at Ensual across performance media, marketplace growth and marketing technology.', path: '/careers' })

export default function Page() {
  return <Careers />
}
