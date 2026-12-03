import 'server-only'
import type { Req, Res } from './contact'

const MAX_BODY = 64 * 1024

/** Adapts a framework-neutral handler to a Next.js Route Handler with body size and origin checks. */
export function route(handle: (req: Req) => Promise<Res>) {
  return async function POST(request: Request) {
    const origin = request.headers.get('origin')
    const host = request.headers.get('host')
    if (origin && host && new URL(origin).host !== host) return Response.json({ ok: false, error: 'Invalid origin' }, { status: 403 })

    const raw = await request.text()
    if (raw.length > MAX_BODY) return Response.json({ ok: false, error: 'Request too large' }, { status: 413 })
    let body: unknown = null
    try {
      body = JSON.parse(raw || '{}')
    } catch {
      body = null
    }
    const ip = (request.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || request.headers.get('x-real-ip') || 'unknown'
    const result = await handle({ method: 'POST', body, ip })
    return Response.json(result.json, { status: result.status, headers: { 'Cache-Control': 'no-store' } })
  }
}
