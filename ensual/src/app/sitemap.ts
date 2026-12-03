import type { MetadataRoute } from 'next'
import { SITE } from '../data/site'
import { SERVICES } from '../data/services'
import { ANALYSES } from '../data/analyses'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const u = (path: string, changeFrequency: 'weekly' | 'monthly' | 'yearly', priority: number) => ({ url: `${SITE.url}${path}`, lastModified: now, changeFrequency, priority })
  return [
    u('', 'weekly', 1),
    u('/services', 'monthly', 0.9),
    ...SERVICES.map((s) => u(`/services/${s.slug}`, 'monthly', 0.8)),
    u('/media-planner', 'monthly', 0.9),
    u('/case-studies', 'monthly', 0.7),
    ...ANALYSES.map((a) => u(`/case-studies/${a.slug}`, 'monthly', 0.6)),
    u('/about', 'monthly', 0.7),
    u('/contact', 'yearly', 0.8),
    u('/careers', 'monthly', 0.3),
    u('/privacy', 'yearly', 0.2),
    u('/terms', 'yearly', 0.2),
    u('/cookies', 'yearly', 0.2),
  ]
}
