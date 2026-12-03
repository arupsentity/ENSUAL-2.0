import Legal, { LEGAL_META } from '../../views/Legal'
import { pageMeta } from '../../lib/seo'

export const metadata = pageMeta({ title: LEGAL_META.terms.title, description: LEGAL_META.terms.description, path: '/terms' })

export default function Page() {
  return <Legal doc="terms" />
}
