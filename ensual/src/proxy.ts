import { NextResponse, type NextRequest } from 'next/server'
import { HOME_MARKDOWN } from './lib/agent-content'

const LINK_HEADER =
  '<https://ensual.in/llms.txt>; rel="describedby"; type="text/plain", <https://ensual.in/homepage.md>; rel="alternate"; type="text/markdown"'

export function proxy(request: NextRequest) {
  const hostname = request.nextUrl.hostname.toLowerCase()

  // Keep the www alias on the HTTPS, non-www canonical host.
  if (hostname === 'www.ensual.in') {
    const canonicalUrl = request.nextUrl.clone()
    canonicalUrl.protocol = 'https:'
    canonicalUrl.hostname = 'ensual.in'
    return NextResponse.redirect(canonicalUrl, 308)
  }

  const accepts = request.headers.get('accept') || ''
  if (request.nextUrl.pathname === '/' && accepts.toLowerCase().includes('text/markdown')) {
    return new Response(HOME_MARKDOWN, {
      status: 200,
      headers: {
        'Content-Type': 'text/markdown; charset=utf-8',
        'Cache-Control': 'public, max-age=300',
        Link: LINK_HEADER,
        'X-Content-Type-Options': 'nosniff',
      },
    })
  }
}
