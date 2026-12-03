'use client'

import type { ReactNode } from 'react'

/** Labelled form field with accessible error message. */
export function Field({
  id,
  label,
  error,
  hint,
  optional,
  children,
  className = '',
}: {
  id: string
  label: string
  error?: string
  hint?: string
  optional?: boolean
  children: ReactNode
  className?: string
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="eyebrow flex items-center justify-between text-[0.65rem] text-muted">
        <span>{label}</span>
        {optional && <span className="normal-case tracking-normal opacity-70">Optional</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-[0.8rem] text-[#9b2c1c]">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-[0.75rem] text-ink/45">
          {hint}
        </p>
      ) : null}
    </div>
  )
}

/** Hidden honeypot. Real visitors never see or fill it. */
export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label htmlFor="website_url_confirm">Leave this field empty</label>
      <input id="website_url_confirm" name="website_url_confirm" tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  )
}
