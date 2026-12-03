'use client'

import { Turnstile, TURNSTILE_SITE_KEY } from '../ui/Turnstile'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { motion } from 'motion/react'
import { planSubmitSchema, fieldErrors } from '../../lib/validation'
import { useSubmit } from '../../lib/submit'
import { planSummary, planToCsv, type Plan } from '../../lib/planner'
import { Field, Honeypot } from '../ui/Field'
import { Button } from '../ui/Button'
import { downloadPlanPdf } from './exportPdf'

export function SubmitPlan({ plan, onClose }: { plan: Plan; onClose: () => void }) {
  const [f, setF] = useState({ fullName: '', jobTitle: '', email: '', phone: '', linkedin: '', company: plan.input.company })
  const [hp, setHp] = useState('')
  const [token, setToken] = useState('')
  const [tsReset, setTsReset] = useState(0)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const { state, error, serverFields, submit } = useSubmit('/api/plan')
  const dialog = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    dialog.current?.querySelector<HTMLInputElement>('input:not([tabindex="-1"])')?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    document.documentElement.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = ''
      prev?.focus()
    }
  }, [onClose])
  useEffect(() => {
    if (Object.keys(serverFields).length) setErrors(serverFields)
  }, [serverFields])

  const payload = () => ({ ...f, summary: `${planSummary(plan)}\n\nBrief:\n${plan.input.brief || 'Not provided'}`, csv: planToCsv(plan) })
  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const r = planSubmitSchema.safeParse({ ...payload(), startedAt: 1, idempotencyKey: 'clientcheck' })
    if (!r.success) {
      const errs = fieldErrors(r.error)
      setErrors(errs)
      document.getElementById(`sp-${Object.keys(errs)[0]}`)?.focus()
      return
    }
    setErrors({})
    if (TURNSTILE_SITE_KEY && !token) return
    // download the plan once the popup form is completed and valid
    try {
      await downloadPlanPdf(plan)
    } catch {
      /* download best-effort; submission still proceeds */
    }
    const ok = await submit({ ...payload(), website_url_confirm: hp, turnstileToken: token })
    if (!ok) setTsReset((n) => n + 1)
  }
  const busy = state === 'submitting'

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center bg-ink/60 backdrop-blur-sm sm:items-center" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <motion.div
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="sp-title"
        className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto bg-cream p-8 sm:p-10"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <button onClick={onClose} className="absolute right-4 top-4 p-2" aria-label="Close">
          <span className="font-mono text-xs uppercase tracking-wider">Close</span>
        </button>
        {state === 'success' ? (
          <div role="status">
            <span className="flex h-12 w-12 items-center justify-center bg-coffee text-cream">
              <span className="font-mono text-[.65rem] uppercase tracking-wider">Received</span>
            </span>
            <h2 id="sp-title" className="mt-6 text-3xl font-medium tracking-[-0.03em]">
              Plan received.
            </h2>
            <p className="mt-3 text-ink/70">We will review your plan and brief and come back within one business day.</p>
            <Button className="mt-8" onClick={onClose}>
              Close
            </Button>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate aria-busy={busy}>
            <h2 id="sp-title" className="text-3xl font-medium tracking-[-0.03em]">
              Submit your plan to Ensual
            </h2>
            <p className="mt-2 text-sm text-ink/65">Your plan, assumptions and brief are sent to our team for a consultation. Nothing is shared elsewhere.</p>
            <Honeypot value={hp} onChange={setHp} />
            <fieldset disabled={busy} className="mt-8 grid gap-6">
              {(
                [
                  ['fullName', 'Full Name', 'name', 'text'],
                  ['jobTitle', 'Job Title', 'organization-title', 'text'],
                  ['email', 'Email Address (Office)', 'email', 'email'],
                  ['phone', 'Phone Number (with Country Code)', 'tel', 'tel'],
                  ['linkedin', 'LinkedIn Profile URL', 'url', 'url'],
                ] as const
              ).map(([k, l, ac, type]) => (
                <Field key={k} id={`sp-${k}`} label={l} error={errors[k]}>
                  <input
                    id={`sp-${k}`}
                    type={type}
                    autoComplete={ac}
                    className="field"
                    value={f[k]}
                    onChange={(e) => setF((x) => ({ ...x, [k]: e.target.value }))}
                    aria-invalid={errors[k] ? true : undefined}
                    aria-describedby={errors[k] ? `sp-${k}-error` : undefined}
                  />
                </Field>
              ))}
            </fieldset>
            <div className="mt-6">
              <Turnstile onToken={setToken} resetKey={tsReset} />
              {TURNSTILE_SITE_KEY && !token && <p className="mt-2 text-[0.85rem] text-muted">Complete the security check to send.</p>}
            </div>
            {state === 'error' && (
              <p role="alert" className="mt-6 border border-[#9b2c1c]/35 bg-[#9b2c1c]/5 px-4 py-3 text-sm text-[#7a2416]">
                {error}
              </p>
            )}
            <Button type="submit" className="mt-8 w-full" disabled={busy || (Boolean(TURNSTILE_SITE_KEY) && !token)} arrow={!busy}>
              {busy ? (
                <span className="inline-flex items-center gap-2">
                  <span className="form-progress-mark" aria-hidden="true" />
                  Sending
                </span>
              ) : (
                'Submit plan for consultation'
              )}
            </Button>
          </form>
        )}
      </motion.div>
    </div>
  )
}
