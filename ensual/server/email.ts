/**
 * Server side email delivery. Configure ONE provider with environment variables:
 *
 *   Resend:  RESEND_API_KEY
 *   SMTP:    SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_SECURE (true|false)
 *
 * Always:   CONTACT_FROM  e.g. "Ensual Website <website@ensual.com>" (a verified sender)
 *
 * Keys are read only on the server and are never bundled into the browser.
 */
export interface Mail {
  subject: string
  html: string
  text: string
  replyTo: string
  attachments?: { filename: string; content: string }[]
}

export class DeliveryNotConfigured extends Error {}

export function deliveryConfigured() {
  return Boolean((process.env.CONTACT_FROM || process.env.SMTP_HOST) && (process.env.RESEND_API_KEY || process.env.SMTP_HOST))
}

export async function sendMail(m: Mail) {
  const to = 'connect@ensual.in'
  // Hostinger Email sender; override with CONTACT_FROM. Must be a verified sender.
  const from = process.env.CONTACT_FROM || 'Ensual <connect@ensual.in>'

  if (process.env.RESEND_API_KEY) {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: m.replyTo,
        subject: m.subject,
        html: m.html,
        text: m.text,
        attachments: m.attachments?.map((a) => ({ filename: a.filename, content: Buffer.from(a.content).toString('base64') })),
      }),
    })
    if (!res.ok) throw new Error(`Resend responded ${res.status}: ${(await res.text()).slice(0, 300)}`)
    return
  }

  if (process.env.SMTP_HOST) {
    const nodemailer = await import('nodemailer')
    const transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === 'true',
      auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
    })
    await transport.sendMail({ from, to, replyTo: m.replyTo, subject: m.subject, html: m.html, text: m.text, attachments: m.attachments })
    return
  }

  throw new DeliveryNotConfigured('No email provider configured')
}
