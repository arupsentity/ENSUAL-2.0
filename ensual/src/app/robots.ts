import type { MetadataRoute } from 'next'
import { SITE } from '../data/site'

/**
 * Search engines and AI search, answer and assistant crawlers may read public
 * pages. Private endpoints are excluded for every crawler. Each AI company
 * runs separate crawlers for search, user-requested fetches and model
 * training, so they are listed by name. Remove a line to opt out of that use.
 */
const AI_AGENTS = [
  // OpenAI: ChatGPT search results, user-requested fetches, model training
  'OAI-SearchBot',
  'ChatGPT-User',
  'GPTBot',
  // Google: Gemini and Vertex AI use of content (Googlebot itself is covered by *)
  'Google-Extended',
  // Perplexity: search index and user-requested fetches
  'PerplexityBot',
  'Perplexity-User',
  // Anthropic: Claude search, user-requested fetches, model training
  'Claude-SearchBot',
  'Claude-User',
  'ClaudeBot',
  // Apple: Siri and Spotlight search, and Apple Intelligence training
  'Applebot',
  'Applebot-Extended',
  // Microsoft Bing powers Copilot answers
  'Bingbot',
  // DuckDuckGo AI-assisted answers
  'DuckAssistBot',
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/api/'] },
      { userAgent: AI_AGENTS, allow: '/', disallow: ['/api/'] },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  }
}
