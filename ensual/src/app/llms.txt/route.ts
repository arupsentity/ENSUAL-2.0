import { SITE } from '../../data/site'
import { SERVICES } from '../../data/services'
import { SERVICE_CONTENT } from '../../data/serviceContent'
import { ANALYSES } from '../../data/analyses'
import { HOME_FAQS } from '../../data/home'

export const dynamic = 'force-static'

/** llms.txt (llmstxt.org): a plain summary of the site for language models, generated from the same data as the pages. */
export function GET() {
  const u = SITE.url
  const body = `# Ensual

> ${SITE.description}

Ensual describes itself as ${SITE.positioning.toLowerCase()}, with the line "${SITE.tagline}". It was established in ${SITE.founded}. The founder and CMO is ${SITE.founder}, who has 17 years of experience in marketing strategy, performance marketing and commercial growth.

- Website: ${u}
- Email: ${SITE.email}
- Phone: ${SITE.phone}
- Markets served: ${SITE.markets.join(', ')}
- Blog: ${SITE.blog}

## Who Ensual works with

D2C brands, e-commerce businesses, SaaS and technology companies, product-based businesses, SMEs, emerging brands, established growing companies and enterprise businesses.

## Services

${SERVICES.map((s) => `- [${s.name}](${u}/services/${s.slug}): ${SERVICE_CONTENT[s.slug]?.metaDescription ?? s.seo}`).join('\n')}

## Tools

- [Smart Media Planner](${u}/media-planner): Free planner that turns business category, objective, platforms and budget into an indicative media plan with budget allocation, funnel and campaign structure, downloadable as a PDF. Estimates use published, editable assumptions and are not guaranteed results.

## Independent growth analyses

These are independent analyses of public brands based on cited sources. The brands are not Ensual clients.

${ANALYSES.map((a) => `- [${a.brand}](${u}/case-studies/${a.slug}): ${a.headline}`).join('\n')}

## Frequently asked questions

${HOME_FAQS.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')}

## Other pages

- [About Ensual](${u}/about)
- [Contact](${u}/contact)
- [Careers](${u}/careers)
- [Privacy Policy](${u}/privacy)
`
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } })
}
