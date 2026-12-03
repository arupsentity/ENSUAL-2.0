import { handle } from '../../../../server/plan'
import { route } from '../../../../server/http'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export const POST = route(handle)
