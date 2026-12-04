import { NextResponse } from 'next/server'

const card = {
  $schema: 'https://static.modelcontextprotocol.io/schemas/mcp-server-card/v1.json',
  version: '1.0',
  protocolVersion: '2025-06-18',
  serverInfo: {
    name: 'ensual-public-information',
    title: 'Ensual Public Information',
    version: '1.0.0',
  },
  description: 'Read-only MCP server providing Ensual public business information and published growth service descriptions.',
  documentationUrl: 'https://ensual.in/llms.txt',
  transport: {
    type: 'streamable-http',
    endpoint: 'https://ensual.in/api/mcp',
  },
  capabilities: {
    tools: {
      listChanged: false,
    },
  },
  tools: ['dynamic'],
}

export function GET() {
  return NextResponse.json(card, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}

export function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  })
}
