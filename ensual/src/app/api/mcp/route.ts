import { NextResponse } from 'next/server'
import { SITE } from '../../../data/site'
import { SERVICES } from '../../../data/services'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const toolDefinitions = [
  {
    name: 'get_ensual_business_profile',
    description: 'Returns Ensual public business information, location, contact details, positioning and markets served.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
  },
  {
    name: 'list_ensual_growth_services',
    description: 'Lists the growth, performance media, commerce and technology services publicly described by Ensual.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
  },
]

const profile = () => ({
  name: SITE.name,
  website: SITE.url,
  positioning: SITE.positioning,
  tagline: SITE.tagline,
  description: SITE.description,
  address: {
    locality: SITE.address.locality,
    region: SITE.address.region,
    postalCode: SITE.address.postalCode,
    country: SITE.address.country,
  },
  phone: SITE.phone,
  email: SITE.email,
  markets: SITE.markets,
  contactUrl: `${SITE.url}/contact`,
})

const services = () =>
  SERVICES.map((service) => ({
    name: service.name,
    category: service.pillar,
    summary: service.intro,
    url: `${SITE.url}/services/${service.slug}`,
  }))

function jsonRpc(id: unknown, result: unknown) {
  return NextResponse.json({ jsonrpc: '2.0', id, result }, {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'no-store',
    },
  })
}

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    body = (await request.json()) as Record<string, unknown>
  } catch {
    return NextResponse.json({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }, { status: 400 })
  }

  const id = body.id
  const method = body.method
  const params = (body.params && typeof body.params === 'object' ? body.params : {}) as Record<string, unknown>

  if (typeof method !== 'string') {
    return NextResponse.json({ jsonrpc: '2.0', id: id ?? null, error: { code: -32600, message: 'Invalid Request' } }, { status: 400 })
  }

  // JSON-RPC notifications do not receive a response body.
  if (!('id' in body)) return new Response(null, { status: 202, headers: { 'Access-Control-Allow-Origin': '*' } })

  if (method === 'initialize') {
    return jsonRpc(id, {
      protocolVersion: typeof params.protocolVersion === 'string' ? params.protocolVersion : '2025-06-18',
      capabilities: { tools: { listChanged: false } },
      serverInfo: { name: 'ensual-public-information', title: 'Ensual Public Information', version: '1.0.0' },
      instructions: 'Use these read-only tools to retrieve public information about Ensual and its published growth services. For enquiries, direct visitors to https://ensual.in/contact.',
    })
  }

  if (method === 'ping') return jsonRpc(id, {})
  if (method === 'tools/list') return jsonRpc(id, { tools: toolDefinitions })

  if (method === 'tools/call') {
    const name = params.name
    let value: unknown
    if (name === 'get_ensual_business_profile') value = profile()
    else if (name === 'list_ensual_growth_services') value = services()
    else {
      return jsonRpc(id, {
        content: [{ type: 'text', text: `Unknown tool: ${String(name)}` }],
        isError: true,
      })
    }

    return jsonRpc(id, {
      content: [{ type: 'text', text: JSON.stringify(value) }],
      structuredContent: value,
    })
  }

  return NextResponse.json(
    { jsonrpc: '2.0', id, error: { code: -32601, message: 'Method not found' } },
    { status: 404, headers: { 'Access-Control-Allow-Origin': '*' } },
  )
}

export function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Accept, Mcp-Session-Id, Mcp-Protocol-Version',
    },
  })
}
