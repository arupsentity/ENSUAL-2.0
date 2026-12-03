import { z } from 'zod'
import { isValidPhoneNumber } from 'libphonenumber-js/min'

/** Shared by the browser and the server so both enforce identical rules. */

export const INDUSTRY_OPTIONS = [
  'Fashion and apparel',
  'Home and furniture',
  'Consumer electronics',
  'Beauty and wellness',
  'Food and beverage',
  'B2B and SaaS',
  'Education',
  'Financial services',
  'Real estate',
  'Travel and hospitality',
  'Other',
]
export const SERVICE_OPTIONS = [
  'Performance Marketing',
  'Marketplace Management',
  'Quick Commerce',
  'Google Ads',
  'Meta Ads',
  'LinkedIn Ads',
  'X Ads',
  'Reddit Ads',
  'Retail Media Advertising',
  'Website Development',
  'AI Agents and Automation',
  'Not sure yet',
]
export const INVESTMENT_OPTIONS = ['Under ₹2 lakh', '₹2 to 5 lakh', '₹5 to 15 lakh', '₹15 to 50 lakh', 'Above ₹50 lakh', 'Prefer to discuss']

const DISPOSABLE = ['mailinator.com', 'guerrillamail.com', '10minutemail.com', 'tempmail.com', 'temp-mail.org', 'yopmail.com', 'trashmail.com', 'sharklasers.com', 'getnada.com', 'dispostable.com']

// RFC 5322 inspired, practical: local part, a domain with at least one dot, alphabetic TLD of 2+ chars
const EMAIL_RE = /^(?!\.)(?!.*\.\.)[A-Za-z0-9._%+'-]{1,64}(?<!\.)@(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,24}$/
const DOMAIN_RE = /^(https?:\/\/)?([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}(\/[^\s]*)?$/i

export const emailField = z
  .string()
  .trim()
  .min(1, 'Enter your business email')
  .max(254, 'Email is too long')
  .refine((v) => EMAIL_RE.test(v), 'Enter a valid email address, for example name@company.com')
  .refine((v) => !DISPOSABLE.includes(v.split('@')[1]?.toLowerCase() ?? ''), 'Please use a permanent business email address')

export const phoneField = z
  .string()
  .trim()
  .min(1, 'Enter your phone number')
  .refine((v) => /^[+\d\s()-]{7,20}$/.test(v), 'Use digits, spaces and an optional + country code')
  .refine((v) => {
    try {
      return isValidPhoneNumber(v, 'IN')
    } catch {
      return false
    }
  }, 'Enter a valid number. Indian numbers can omit +91; others need a country code, for example +44 20 7946 0958')

const websiteField = z
  .string()
  .trim()
  .max(200)
  .refine((v) => v === '' || DOMAIN_RE.test(v), 'Enter a valid website, for example company.com')

/** anti spam fields, never shown to people */
export const guardFields = {
  website_url_confirm: z.string().max(500).optional().default(''), // honeypot, checked in the handler
  startedAt: z.number().int().positive(),
  idempotencyKey: z.string().min(8).max(64),
  turnstileToken: z.string().max(4096).optional().default(''), // Cloudflare Turnstile response, verified on the server
}

export const contactSchema = z.object({
  fullName: z.string().trim().min(2, 'Enter your full name').max(100, 'Name is too long'),
  email: emailField,
  phone: phoneField,
  company: z.string().trim().min(2, 'Enter your company name').max(120),
  website: websiteField,
  industry: z.string().refine((v) => INDUSTRY_OPTIONS.includes(v), 'Choose an industry'),
  service: z.string().refine((v) => SERVICE_OPTIONS.includes(v), 'Choose a service'),
  investment: z.string().refine((v) => INVESTMENT_OPTIONS.includes(v), 'Choose an investment range'),
  geography: z.string().trim().min(2, 'Enter your target geography').max(120),
  brief: z.string().trim().min(20, 'Tell us a little more, at least 20 characters').max(3000, 'Please keep the brief under 3,000 characters'),
  consent: z.literal(true, { error: 'Please confirm we may contact you about this enquiry' }),
  ...guardFields,
})
export type ContactInput = z.input<typeof contactSchema>

export const planSubmitSchema = z.object({
  fullName: z.string().trim().min(2, 'Enter your full name').max(100),
  jobTitle: z.string().trim().min(1, 'Enter your job title').max(120),
  email: emailField,
  phone: z
    .string()
    .trim()
    .min(1, 'Enter your phone number')
    .refine((v) => /^\+[\d\s()-]{7,20}$/.test(v), 'Include your country code, for example +91 98765 43210')
    .refine((v) => {
      try {
        return isValidPhoneNumber(v)
      } catch {
        return false
      }
    }, 'Enter a valid number with country code, for example +91 98765 43210'),
  linkedin: z.string().trim().min(1, 'Enter your LinkedIn profile URL').max(300).refine((v) => /^https?:\/\/([\w-]+\.)*linkedin\.com\/.+/i.test(v), 'Enter a valid LinkedIn profile URL'),
  company: z.string().trim().max(120).optional().default(''),
  summary: z.string().min(20).max(8000),
  csv: z.string().max(20000).optional().default(''),
  ...guardFields,
})
export type PlanSubmitInput = z.input<typeof planSubmitSchema>

export function fieldErrors(err: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {}
  for (const i of err.issues) {
    const k = String(i.path[0] ?? 'form')
    if (!out[k]) out[k] = i.message
  }
  return out
}
