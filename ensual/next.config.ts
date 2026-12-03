import type { NextConfig } from 'next'

const isDev = process.env.NODE_ENV !== 'production'

/**
 * Content Security Policy. Next.js injects small inline bootstrap scripts, so
 * 'unsafe-inline' is kept for scripts. Everything else is restricted to this
 * origin plus Cloudflare Turnstile (bot protection) and Unsplash images.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com${isDev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://images.unsplash.com",
  "font-src 'self'",
  `connect-src 'self' https://challenges.cloudflare.com${isDev ? ' ws:' : ''}`,
  'frame-src https://challenges.cloudflare.com',
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  'upgrade-insecure-requests',
].join('; ')

const config: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  productionBrowserSourceMaps: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [{ protocol: 'https', hostname: 'images.unsplash.com' }],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Content-Security-Policy', value: csp },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()' },
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
        ],
      },
      { source: '/api/:path*', headers: [{ key: 'Cache-Control', value: 'no-store' }, { key: 'X-Robots-Tag', value: 'noindex' }] },
    ]
  },
  async redirects() {
    return [
      // Articles now live on the WordPress blog.
      { source: '/insights', destination: 'https://blog.ensual.in/', permanent: true },
      { source: '/insights/:slug*', destination: 'https://blog.ensual.in/', permanent: true },
      { source: '/blog', destination: 'https://blog.ensual.in/', permanent: true },
      // Legacy anchors from the previous case study page.
      { source: '/case-studies/the-laughing-cow', destination: '/case-studies', permanent: true },
      { source: '/case-studies/kinder-joy', destination: '/case-studies', permanent: true },
      { source: '/case-studies/eva', destination: '/case-studies', permanent: true },
    ]
  },
}

export default config
