import { planSubmitSchema, fieldErrors } from '../src/lib/validation'
import { domainAcceptsMail, escapeHtml, isDuplicate, rateLimited, tooFast, verifyTurnstile } from './guard'
import { DeliveryNotConfigured, sendMail } from './email'
import type { Req, Res } from './contact'

/** Receives a Media Planner submission and emails it to Ensual with the plan CSV attached. */
export async function handle(req: Req): Promise<Res> {
  if (req.method !== 'POST') return { status: 405, json: { ok: false, error: 'Method not allowed' } }
  if (!req.body || typeof req.body !== 'object') return { status: 400, json: { ok: false, error: 'Invalid request' } }
  if (rateLimited(`plan:${req.ip}`)) return { status: 429, json: { ok: false, error: 'Too many submissions. Please try again in a few minutes.' } }

  const parsed = planSubmitSchema.safeParse(req.body)
  if (!parsed.success) return { status: 422, json: { ok: false, error: 'Please correct the highlighted fields.', fields: fieldErrors(parsed.error) } }
  const d = parsed.data
  if (d.website_url_confirm || tooFast(d.startedAt)) return { status: 400, json: { ok: false, error: 'Submission could not be verified. Please try again.' } }
  if (!(await verifyTurnstile(d.turnstileToken, req.ip))) return { status: 400, json: { ok: false, error: 'Please complete the security check and try again.' } }
  if (!(await domainAcceptsMail(d.email)))
    return { status: 422, json: { ok: false, error: 'Please correct the highlighted fields.', fields: { email: 'This email domain does not appear to accept mail' } } }

  const dup = isDuplicate([d.idempotencyKey])
  if (dup.duplicate) return { status: 200, json: { ok: true, duplicate: true } }

  const html = `<div style="font-family:Arial,sans-serif;color:#171512">
<h2>Media plan submitted for consultation</h2>
<p><b>${escapeHtml(d.fullName)}</b>, ${escapeHtml(d.jobTitle)}${d.company ? `, ${escapeHtml(d.company)}` : ''}<br>${escapeHtml(d.email)} · ${escapeHtml(d.phone)}<br><a href="${escapeHtml(d.linkedin)}">${escapeHtml(d.linkedin)}</a></p>
<pre style="font-family:Menlo,monospace;font-size:12px;background:#F3EBDD;padding:16px;white-space:pre-wrap">${escapeHtml(d.summary)}</pre>
<p style="color:#918476;font-size:12px">Indicative plan generated from illustrative assumptions. CSV attached.</p></div>`
  try {
    await sendMail({
      subject: `Media plan: ${d.fullName}${d.company ? `, ${d.company}` : ''}`,
      html,
      text: `${d.fullName}, ${d.jobTitle}${d.company ? `, ${d.company}` : ''}\n${d.email} · ${d.phone}\n${d.linkedin}\n\n${d.summary}`,
      replyTo: d.email,
      attachments: d.csv ? [{ filename: 'ensual-media-plan.csv', content: d.csv }] : undefined,
    })
  } catch (e) {
    if (e instanceof DeliveryNotConfigured)
      return { status: 503, json: { ok: false, error: 'Plan submission is not available right now. Please download the plan and email it to connect@ensual.in.' } }
    console.error('[plan] delivery failed', e)
    return { status: 502, json: { ok: false, error: 'We could not send your plan. Please try again, or email connect@ensual.in.' } }
  }
  dup.mark()
  return { status: 200, json: { ok: true } }
}
