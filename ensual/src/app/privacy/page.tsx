import Legal, { LEGAL_META } from '../../views/Legal'
import { pageMeta } from '../../lib/seo'

export const metadata = pageMeta({ title: LEGAL_META.privacy.title, description: LEGAL_META.privacy.description, path: '/privacy' })

export default function Page() {
  return <Legal doc="privacy" />
}
