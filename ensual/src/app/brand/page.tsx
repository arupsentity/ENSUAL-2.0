import Brand from '../../views/Brand'
import { pageMeta } from '../../lib/seo'

export const metadata = pageMeta({ title: 'Brand Assets', description: 'Ensual identity: logo system, symbol, colour palette and typography.', path: '/brand' })

export default function Page() {
  return <Brand />
}
