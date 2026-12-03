import { promises as dns } from 'node:dns'
import { createHash } from 'node:crypto'

/**
 * Basic abuse protection. In memory stores are per server instance; for
 * multi instance production traffic, back these with a shared store such as
 * Upstash Redis or Vercel KV.
 */
const hits = new Map<string, number[]>()
const seen = new Map<string, number>()

export function rateLimited(ip: string, limit = 5, windowMs = 10 * 60 * 1000) {
  const now = Date.now()
  const list = (hits.get(ip) ?? []).filter((t) => now - t < windowMs)
  list.push(now)
  hits.set(ip, list)
  return list.length > limit
}

/** Returns true if the same submission (or idempotency key) was accepted recently. */
export function isDuplicate(parts: string[], windowMs = 10 * 60 * 1000) {
  const now = Date.now()
  for (const [k, t] of seen) if (now - t > windowMs) seen.delete(k)
  const key = createHash('sha256').update(parts.join('|').toLowerCase()).digest('hex')
  return { duplicate: seen.has(key), mark: () => seen.set(key, now) }
}

export function tooFast(startedAt: number) {
  const age = Date.now() - startedAt
  return age < 2500 || age > 24 * 60 * 60 * 1000
}

/** Confirms the email domain can receive mail (MX record, or A record fallback per RFC 5321). */
export async function domainAcceptsMail(email: string) {
  const domain = email.split('@')[1]
  if (!domain) return false
  const definitive = (e: unknown) => ['ENOTFOUND', 'ENODATA', 'NXDOMAIN'].includes((e as { code?: string })?.code ?? '')
  try {
    const mx = await dns.resolveMx(domain)
    if (mx.some((r) => r.exchange && r.exchange !== '.')) return true
    if (mx.length && mx.every((r) => r.exchange === '.' || !r.exchange)) return false // null MX: domain refuses mail
  } catch (e) {
    if (!definitive(e)) {
      // resolver unavailable: fall back to the OS resolver, and fail open if that is unavailable too
      try {
        await dns.lookup(domain)
        return true
      } catch (e2) {
        return !definitive(e2)
      }
    }
  }
  try {
    const a = await dns.resolve4(domain)
    return a.length > 0
  } catch (e) {
    return !definitive(e)
  }
}

export const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

/**
 * Verifies a Cloudflare Turnstile token with Cloudflare's siteverify API.
 * Local development may run without keys. Production fails closed unless the
 * secret is configured, so a missing deployment setting cannot disable bot checks.
 */
export function turnstileEnabled() {
  return Boolean(process.env.TURNSTILE_SECRET_KEY)
}

export async function verifyTurnstile(token: string, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY
  // In production, missing configuration must never silently disable the bot check.
  // Local development remains usable without Cloudflare credentials.
  if (!secret) return process.env.NODE_ENV !== 'production'
  if (!token) return false
  try {
    const body = new URLSearchParams({ secret, response: token })
    if (ip && ip !== 'unknown') body.set('remoteip', ip)
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body, signal: AbortSignal.timeout(8000) })
    const data = (await res.json()) as { success?: boolean }
    return data.success === true
  } catch (e) {
    console.error('[turnstile] verification failed', e)
    return false
  }
}
