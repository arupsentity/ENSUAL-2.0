import { useRef, useState } from 'react'

export type SubmitState = 'idle' | 'submitting' | 'success' | 'error'

const newKey = () => (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`)

/**
 * Posts JSON to an API route. Success is shown only when the server confirms
 * delivery. Repeated clicks are ignored while submitting, and the idempotency
 * key stays the same for retries of one submission so the server can dedupe.
 */
export function useSubmit(url: string) {
  const [state, setState] = useState<SubmitState>('idle')
  const [error, setError] = useState('')
  const [serverFields, setServerFields] = useState<Record<string, string>>({})
  const startedAt = useRef(Date.now())
  const key = useRef(newKey())
  const busy = useRef(false)

  async function submit(payload: Record<string, unknown>) {
    if (busy.current) return false
    busy.current = true
    setState('submitting')
    setError('')
    setServerFields({})
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, startedAt: startedAt.current, idempotencyKey: key.current, website_url_confirm: payload.website_url_confirm ?? '' }),
      })
      let data: { ok?: boolean; error?: string; fields?: Record<string, string> } = {}
      try {
        data = await res.json()
      } catch {
        /* non JSON response */
      }
      if (res.ok && data.ok) {
        setState('success')
        key.current = newKey()
        return true
      }
      setServerFields(data.fields ?? {})
      setError(data.error || `Something went wrong (${res.status}). Please try again.`)
      setState('error')
      return false
    } catch {
      setError('We could not reach the server. Check your connection and try again.')
      setState('error')
      return false
    } finally {
      busy.current = false
    }
  }
  const reset = () => {
    setState('idle')
    setError('')
    startedAt.current = Date.now()
  }
  return { state, error, serverFields, submit, reset }
}
