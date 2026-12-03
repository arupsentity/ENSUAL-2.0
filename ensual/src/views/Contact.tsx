'use client'

import { Turnstile, TURNSTILE_SITE_KEY } from '../components/ui/Turnstile'
import { useEffect, useState, type FormEvent } from 'react'
import { useSearchParams } from 'next/navigation'
import { AnimatePresence, motion } from 'motion/react'
import { Field, Honeypot } from '../components/ui/Field'
import { Button } from '../components/ui/Button'
import { AnimatedSymbol } from '../components/brand/Preloader'
import { SITE } from '../data/site'
import { getService } from '../data/services'
import { contactSchema, fieldErrors, INDUSTRY_OPTIONS, INVESTMENT_OPTIONS, SERVICE_OPTIONS } from '../lib/validation'
import { useSubmit } from '../lib/submit'

type Form = {
  fullName: string
  email: string
  phone: string
  company: string
  website: string
  industry: string
  service: string
  investment: string
  geography: string
  brief: string
  consent: boolean
}
const EMPTY: Form = { fullName: '', email: '', phone: '', company: '', website: '', industry: '', service: '', investment: '', geography: '', brief: '', consent: false }

export default function Contact() {
  const params = useSearchParams()
  const [f, setF] = useState<Form>(EMPTY)
  const [hp, setHp] = useState('')
  const [token, setToken] = useState('')
  const [tsReset, setTsReset] = useState(0)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const { state, error, serverFields, submit, reset } = useSubmit('/api/contact')

  useEffect(() => {
    const s = getService(params.get('service') ?? undefined)
    if (s) {
      const match = SERVICE_OPTIONS.find((o) => o.toLowerCase() === s.name.toLowerCase())
      if (match) setF((x) => ({ ...x, service: match }))
    }
  }, [params])
  useEffect(() => {
    if (Object.keys(serverFields).length) setErrors((e) => ({ ...e, ...serverFields }))
  }, [serverFields])

  const validate = (form: Form) => {
    const r = contactSchema.safeParse({ ...form, startedAt: 1, idempotencyKey: 'clientcheck', website_url_confirm: '' })
    return r.success ? {} : fieldErrors(r.error)
  }
  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    const next = { ...f, [k]: v }
    setF(next)
    if (touched[k] || errors[k]) setErrors(validate(next))
  }
  const blur = (k: keyof Form) => {
    setTouched((t) => ({ ...t, [k]: true }))
    setErrors(validate(f))
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const errs = validate(f)
    setErrors(errs)
    setTouched(Object.fromEntries(Object.keys(EMPTY).map((k) => [k, true])))
    if (Object.keys(errs).length) {
      document.getElementById(Object.keys(errs)[0])?.focus()
      return
    }
    if (TURNSTILE_SITE_KEY && !token) return
    const ok = await submit({ ...f, website_url_confirm: hp, turnstileToken: token })
    if (ok) setF(EMPTY)
    else setTsReset((n) => n + 1)
  }

  const a = (k: keyof Form) => ({
    id: k,
    name: k,
    'aria-invalid': errors[k] ? true : undefined,
    'aria-describedby': errors[k] ? `${k}-error` : undefined,
    onBlur: () => blur(k),
  })
  const submitting = state === 'submitting'

  return (
    <section className="grid min-h-screen lg:grid-cols-2">
      {/* LEFT: editorial */}
      <div className="dark-surface grain relative flex flex-col justify-between overflow-hidden bg-ink px-[clamp(1.25rem,4vw,3.5rem)] pb-14 pt-36 text-cream lg:sticky lg:top-0 lg:h-screen">
        <div>
          <h1 className="hero-fade text-[clamp(2.6rem,5vw,5.4rem)] leading-[0.98]">
            Tell us where growth is <span className="text-ember">stuck.</span>
          </h1>
          <p className="mt-8 max-w-md text-lead text-cream/72">
            Share what is not working, from rising acquisition costs to weak conversion or marketplace profit. We review every enquiry personally and reply within one business day.
          </p>
        </div>
        <div aria-hidden className="pointer-events-none absolute -right-16 bottom-40 opacity-[0.07]">
          <AnimatedSymbol className="h-72 w-auto text-cream" />
        </div>
        <dl className="relative mt-16 grid gap-8 border-t border-line-dark pt-8 sm:grid-cols-2">
          <div>
            <dt className="eyebrow text-cream/45">Phone</dt>
            <dd className="mt-2 text-xl">
              <a href={SITE.phoneHref} className="link-underline">
                {SITE.phone}
              </a>
            </dd>
          </div>
          <div>
            <dt className="eyebrow text-cream/45">Email</dt>
            <dd className="mt-2 text-xl">
              <a href={`mailto:${SITE.email}`} className="link-underline">
                {SITE.email}
              </a>
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="eyebrow text-cream/45">Availability</dt>
            <dd className="mt-2 text-cream/70">Monday to Friday, 10:00 to 19:00 IST. We reply to every enquiry within one business day.</dd>
          </div>
        </dl>
      </div>

      {/* RIGHT: form */}
      <div className="px-[clamp(1.25rem,4vw,3.5rem)] pb-20 pt-14 lg:pt-36">
        <AnimatePresence mode="wait">
          {state === 'success' ? (
            <motion.div key="ok" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex min-h-[60vh] flex-col justify-center" role="status">
              <span className="flex h-14 w-14 items-center justify-center bg-coffee text-cream">
                <span className="font-mono text-[.65rem] uppercase tracking-[.12em]">Received</span>
              </span>
              <h2 className="mt-8 text-h2 font-medium">Thank you. Your enquiry has been received.</h2>
              <p className="mt-4 max-w-md text-lead text-ink/70">We will review your brief and respond within one business day from {SITE.email}.</p>
              <div className="mt-10">
                <Button variant="outline" onClick={reset}>
                  Send another enquiry
                </Button>
              </div>
            </motion.div>
          ) : (
            <motion.form key="form" onSubmit={onSubmit} noValidate className="relative mx-auto max-w-2xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} aria-busy={submitting}>
              <p className="eyebrow mb-10 text-muted">Growth enquiry. All fields required unless marked</p>
              <Honeypot value={hp} onChange={setHp} />
              <fieldset disabled={submitting} className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
                <Field id="fullName" label="Full name" error={touched.fullName ? errors.fullName : undefined}>
                  <input className="field" autoComplete="name" value={f.fullName} onChange={(e) => set('fullName', e.target.value)} {...a('fullName')} />
                </Field>
                <Field id="email" label="Business email" error={touched.email ? errors.email : undefined}>
                  <input className="field" type="email" inputMode="email" autoComplete="email" value={f.email} onChange={(e) => set('email', e.target.value)} {...a('email')} />
                </Field>
                <Field id="phone" label="Phone number" error={touched.phone ? errors.phone : undefined} hint="Indian numbers can omit +91">
                  <input className="field" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91 98765 43210" value={f.phone} onChange={(e) => set('phone', e.target.value)} {...a('phone')} />
                </Field>
                <Field id="company" label="Company" error={touched.company ? errors.company : undefined}>
                  <input className="field" autoComplete="organization" value={f.company} onChange={(e) => set('company', e.target.value)} {...a('company')} />
                </Field>
                <Field id="website" label="Website" optional error={touched.website ? errors.website : undefined}>
                  <input className="field" inputMode="url" autoComplete="url" placeholder="company.com" value={f.website} onChange={(e) => set('website', e.target.value)} {...a('website')} />
                </Field>
                <Field id="industry" label="Industry" error={touched.industry ? errors.industry : undefined}>
                  <select className="field" value={f.industry} onChange={(e) => set('industry', e.target.value)} {...a('industry')}>
                    <option value="">Select</option>
                    {INDUSTRY_OPTIONS.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </Field>
                <Field id="service" label="Service of interest" error={touched.service ? errors.service : undefined}>
                  <select className="field" value={f.service} onChange={(e) => set('service', e.target.value)} {...a('service')}>
                    <option value="">Select</option>
                    {SERVICE_OPTIONS.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </Field>
                <Field id="investment" label="Monthly marketing investment" error={touched.investment ? errors.investment : undefined}>
                  <select className="field" value={f.investment} onChange={(e) => set('investment', e.target.value)} {...a('investment')}>
                    <option value="">Select</option>
                    {INVESTMENT_OPTIONS.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </Field>
                <Field id="geography" label="Target geography" className="sm:col-span-2" error={touched.geography ? errors.geography : undefined}>
                  <input className="field" placeholder="For example India metros, UAE and UK" value={f.geography} onChange={(e) => set('geography', e.target.value)} {...a('geography')} />
                </Field>
                <Field id="brief" label="Brief description" className="sm:col-span-2" error={touched.brief ? errors.brief : undefined} hint={`${f.brief.length} / 3,000`}>
                  <textarea
                    className="field min-h-[140px] resize-y"
                    placeholder="Where is the business today, and what would success look like in six months?"
                    value={f.brief}
                    onChange={(e) => set('brief', e.target.value)}
                    {...a('brief')}
                  />
                </Field>
                <div className="sm:col-span-2">
                  <label className="flex cursor-pointer items-start gap-3 text-sm text-ink/70">
                    <input
                      id="consent"
                      type="checkbox"
                      checked={f.consent}
                      onChange={(e) => set('consent', e.target.checked)}
                      onBlur={() => blur('consent')}
                      aria-invalid={errors.consent && touched.consent ? true : undefined}
                      aria-describedby={errors.consent && touched.consent ? 'consent-error' : undefined}
                      className="mt-1 h-4 w-4 accent-[var(--color-coffee)]"
                    />
                    <span>
                      Ensual may contact me about this enquiry. See the{' '}
                      <a href="/privacy" className="underline">
                        Privacy Policy
                      </a>
                      .
                    </span>
                  </label>
                  {touched.consent && errors.consent && (
                    <p id="consent-error" role="alert" className="mt-1.5 text-[0.8rem] text-[#9b2c1c]">
                      {errors.consent}
                    </p>
                  )}
                </div>
              </fieldset>

              <div className="mt-6">
                <Turnstile onToken={setToken} resetKey={tsReset} />
                {TURNSTILE_SITE_KEY && !token && <p className="mt-2 text-[0.85rem] text-muted">Complete the security check to send.</p>}
              </div>
              {state === 'error' && (
                <div role="alert" className="mt-8 border border-[#9b2c1c]/35 bg-[#9b2c1c]/5 px-4 py-3 text-sm text-[#7a2416]">
                  {error}
                </div>
              )}

              <div className="mt-10 flex flex-wrap items-center gap-6">
                <Button type="submit" disabled={submitting || (Boolean(TURNSTILE_SITE_KEY) && !token)} arrow={!submitting}>
                  {submitting ? (
                    <span className="inline-flex items-center gap-2">
                      <span className="form-progress-mark" aria-hidden="true" /> Submitting
                    </span>
                  ) : (
                    'Submit Growth Enquiry'
                  )}
                </Button>
                <p className="text-xs text-ink/50">Protected against spam. We never share your details.</p>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
