import { Plus } from 'lucide-react'
import type { Faq } from '../../data/serviceContent'

/** Native disclosure list: works without JavaScript, keyboard accessible, crawlable. */
export function FaqList({ faqs, dark = false }: { faqs: Faq[]; dark?: boolean }) {
  return (
    <div className={`border-t ${dark ? 'border-line-dark' : 'border-line'}`}>
      {faqs.map((f) => (
        <details key={f.q} className={`faq-item group border-b ${dark ? 'border-line-dark' : 'border-line'}`}>
          <summary className="flex items-start justify-between gap-6 py-6">
            <h3 className="font-heading text-[1.3rem] leading-snug md:text-[1.55rem]">{f.q}</h3>
            <Plus aria-hidden size={22} className="faq-icon mt-1 shrink-0" />
          </summary>
          <p className={`max-w-3xl pb-7 text-[1.02rem] leading-relaxed ${dark ? 'text-cream/75' : 'text-ink/75'}`}>{f.a}</p>
        </details>
      ))}
    </div>
  )
}
