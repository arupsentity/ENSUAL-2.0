'use client'

import { useEffect } from 'react'
import { SITE } from '../../data/site'
import { SERVICES } from '../../data/services'

type WebMcpTool = {
  name: string
  description: string
  inputSchema: Record<string, unknown>
  execute: (input: Record<string, unknown>) => unknown
}

type ModelContextApi = {
  registerTool: (tool: WebMcpTool) => Promise<unknown> | unknown
}

let registrationStarted = false

/**
 * Exposes public, read-only Ensual information to compatible in-browser agents.
 * No lead is submitted and no external action is taken by these tools.
 */
export function WebMcpTools() {
  useEffect(() => {
    if (registrationStarted) return

    const doc = document as Document & { modelContext?: ModelContextApi }
    const nav = navigator as Navigator & { modelContext?: ModelContextApi }
    const modelContext = doc.modelContext ?? nav.modelContext
    if (!modelContext?.registerTool) return

    registrationStarted = true

    const tools: WebMcpTool[] = [
      {
        name: 'get_ensual_business_profile',
        description: 'Returns Ensual public business information, location, contact details, positioning and markets served.',
        inputSchema: { type: 'object', properties: {}, additionalProperties: false },
        execute: () => ({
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
        }),
      },
      {
        name: 'list_ensual_growth_services',
        description: 'Lists the growth, performance media, commerce and technology services publicly described by Ensual.',
        inputSchema: { type: 'object', properties: {}, additionalProperties: false },
        execute: () => SERVICES.map((service) => ({
          name: service.name,
          category: service.pillar,
          summary: service.intro,
          url: `${SITE.url}/services/${service.slug}`,
        })),
      },
    ]

    Promise.all(tools.map((tool) => Promise.resolve(modelContext.registerTool(tool)))).catch((error) => {
      registrationStarted = false
      console.error('[WebMCP] Ensual tool registration failed:', error)
    })
  }, [])

  return null
}
