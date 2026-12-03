import { contactSchema, fieldErrors } from '../src/lib/validation'
import { domainAcceptsMail, escapeHtml, isDuplicate, rateLimited, tooFast, verifyTurnstile } from './guard'
import { DeliveryNotConfigured, sendMail } from './email'

export interface Req {
  method: string
  body: unknown
  ip: string
}
export interface Res {
  status: number
  json: Record<string, unknown>
}

export async function handle(req: Req): Promise<Res> {
  if (req.method !== 'POST') return { status: 405, json: { ok: false, error: 'Method not allowed' } }
  if (!req.body || typeof req.body !== 'object') return { status: 400, json: { ok: false, error: 'Invalid request' } }
  if (rateLimited(req.ip)) return { status: 429, json: { ok: false, error: 'Too many submissions. Please try again in a few minutes.' } }

  const parsed = contactSchema.safeParse(req.body)
  if (!parsed.success) return { status: 422, json: { ok: false, error: 'Please correct the highlighted fields.', fields: fieldErrors(parsed.error) } }
  const d = parsed.data

  // spam: honeypot filled or submitted implausibly fast. Respond generically.
  if (d.website_url_confirm || tooFast(d.startedAt)) return { status: 400, json: { ok: false, error: 'Submission could not be verified. Please try again.' } }
  if (!(await verifyTurnstile(d.turnstileToken, req.ip))) return { status: 400, json: { ok: false, error: 'Please complete the security check and try again.' } }

  if (!(await domainAcceptsMail(d.email)))
    return { status: 422, json: { ok: false, error: 'Please correct the highlighted fields.', fields: { email: 'This email domain does not appear to accept mail' } } }

  const dup = isDuplicate([d.idempotencyKey])
  const dupContent = isDuplicate([d.email, d.brief])
  if (dup.duplicate || dupContent.duplicate) return { status: 200, json: { ok: true, duplicate: true } }

  const rows: [string, string][] = [
    ['Name', d.fullName],
    ['Email', d.email],
    ['Phone', d.phone],
    ['Company', d.company],
    ['Website', d.website || 'Not provided'],
    ['Industry', d.industry],
    ['Service of interest', d.service],
    ['Monthly marketing investment', d.investment],
    ['Target geography', d.geography],
  ]
  const html = `<div style="font-family:Arial,sans-serif;color:#171512">
<h2 style="margin:0 0 16px">New growth enquiry</h2>
<table cellpadding="6" style="border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="color:#918476;padding-right:16px">${k}</td><td>${escapeHtml(v)}</td></tr>`)
    .join('')}</table>
<h3 style="margin:24px 0 8px">Brief</h3><p style="white-space:pre-wrap">${escapeHtml(d.brief)}</p></div>`
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\nBrief:\n${d.brief}`

  try {
    await sendMail({ subject: `Growth enquiry: ${d.company} (${d.service})`, html, text, replyTo: d.email })
  } catch (e) {
    if (e instanceof DeliveryNotConfigured)
      return { status: 503, json: { ok: false, error: `Our enquiry service is not available right now. Please email connect@ensual.in or call +91 87349 84192.` } }
    console.error('[contact] delivery failed', e)
    return { status: 502, json: { ok: false, error: 'We could not send your enquiry. Please try again, or email connect@ensual.in.' } }
  }
  dup.mark()
  dupContent.mark()
  return { status: 200, json: { ok: true } }
}
