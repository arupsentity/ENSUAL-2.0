import Legal, { LEGAL_META } from '../../views/Legal'
import { pageMeta } from '../../lib/seo'

export const metadata = pageMeta({ title: LEGAL_META.cookies.title, description: LEGAL_META.cookies.description, path: '/cookies' })

export default function Page() {
  return <Legal doc="cookies" />
}
