import Image from 'next/image'
import { SITE } from '../data/site'
import { visibleLeadership } from '../data/people'
import { CtaBand } from '../components/ui/Cta'

const CHAIN = [
  { title: 'Marketing investment', text: 'What you spend across media, marketplaces, content and tools.' },
  { title: 'Customer acquisition', text: 'How many new customers that spend brings in, and at what cost.' },
  { title: 'Conversion', text: 'How much of the traffic you pay for turns into orders or qualified leads.' },
  { title: 'Retention', text: 'Whether customers come back, and how much they are worth over time.' },
  { title: 'Organic visibility', text: 'How often you are found without paying for every visit.' },
  { title: 'Revenue and margin', text: 'What is left after the cost of acquiring and serving each customer.' },
]

const PRINCIPLES = [
  { title: 'Diagnose before prescribing', text: 'We look at your numbers, tracking and customer journey before recommending channels or budgets.' },
  { title: 'Commercial metrics first', text: 'Acquisition cost, contribution and payback come before clicks, reach and impressions.' },
  { title: 'Fewer channels, done properly', text: 'We would rather run three channels well than seven badly.' },
  { title: 'Honest reporting', text: 'We report what is not working as clearly as what is, and we do not promise results we cannot control.' },
]

// Set to true to restore the About-page team and founder sections.
const SHOW_LEADERSHIP_AND_FOUNDER = false

const FOUNDER_AREAS = ['Marketing strategy', 'Performance marketing', 'SaaS', 'Technology', 'D2C', 'E-commerce', 'Product-based businesses', 'Commercial growth', 'Digital acquisition', 'Marketing operations']


export default function About() {
  const team = visibleLeadership()
  return (
    <>
      <section className="dark-surface on-dark">
        <div className="container-x pb-16 pt-36 md:pb-24 md:pt-44">
          <h1 className="max-w-[16ch] text-h1">We work on the gap between spend and revenue.</h1>
          <div className="mt-12 grid gap-10 border-t border-line-dark pt-10 lg:grid-cols-12">
            <p className="text-lead text-cream/75 lg:col-span-7">
              Ensual is a growth agency for brands in India, the UAE and the Middle East. Since {SITE.founded} we have helped businesses understand what is holding their growth back, where their marketing investment underperforms and what to change to grow revenue profitably.
            </p>
            <p className="font-mono text-cream/60 lg:col-span-4 lg:col-start-9">
              {SITE.positioning}. {SITE.tagline}.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-h2" data-reveal-css>
              Growth depends on the whole chain, not one channel.
            </h2>
            <p className="mt-6 text-lead text-ink/70">
              Most agencies manage one link in this chain. Problems usually sit between the links, which is why we look at all of them before deciding where to invest.
            </p>
          </div>
          <ol className="lg:col-span-6 lg:col-start-7">
            {CHAIN.map((c, i) => (
              <li key={c.title} className="relative border-l border-line pb-8 pl-8 last:pb-0" data-reveal-css style={{ transitionDelay: `${i * 60}ms` }}>
                <span aria-hidden className="absolute -left-[5px] top-2 h-[9px] w-[9px] rounded-full bg-ember" />
                <p className="font-heading text-[1.5rem] leading-tight">{c.title}</p>
                <p className="mt-1 text-ink/70">{c.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section on-cream-2" id="approach">
        <div className="container-x">
          <h2 className="max-w-3xl text-h2" data-reveal-css>
            How we work
          </h2>
          <ul className="mt-14 grid gap-px bg-line md:grid-cols-2">
            {PRINCIPLES.map((p) => (
              <li key={p.title} className="bg-cream-2 p-0 md:p-2">
                <div className="bg-cream p-7 md:p-9">
                  <p className="font-heading text-[1.7rem] leading-tight">{p.title}</p>
                  <p className="mt-3 text-ink/70">{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Temporarily hidden. Set SHOW_LEADERSHIP_AND_FOUNDER to true to restore the team and founder sections. */}
      {SHOW_LEADERSHIP_AND_FOUNDER && (
      <section className="section dark-surface on-dark" id="leadership" aria-labelledby="leadership-title">
        <div className="container-x">
          <h2 id="leadership-title" className="max-w-3xl text-h2" data-reveal-css>
            The people behind the work
          </h2>
          <ul className="mt-14 grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
            {team.map((p, i) => (
              <li key={p.name} className="text-center" data-reveal-css style={{ transitionDelay: `${i * 80}ms` }}>
                <div className="mx-auto aspect-square w-full max-w-[200px] overflow-hidden rounded-full bg-ink-3 ring-1 ring-line-dark">
                  {p.photo ? (
                    <Image src={p.photo} alt={p.name} width={400} height={400} sizes="200px" className="h-full w-full object-cover" />
                  ) : (
                    <span aria-hidden className="flex h-full items-center justify-center font-heading text-[3rem] text-cream/25">
                      {p.name.split(' ').map((w) => w[0]).join('')}
                    </span>
                  )}
                </div>
                <p className="mt-6 font-heading text-[1.45rem] leading-tight">{p.name}</p>
                <p className="mt-1 text-[0.95rem] text-cream/65">{p.role}</p>
              </li>
            ))}
          </ul>

          <div className="mt-20 grid gap-10 border-t border-line-dark pt-12 lg:grid-cols-12" id="founder">
            <div className="lg:col-span-4">
              <p className="font-mono text-ember">Founder and CMO</p>
              <h3 className="mt-3 font-heading text-[2rem] leading-tight">Arup Mukherjee</h3>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <div className="space-y-5 text-[1.08rem] leading-relaxed text-cream/80">
                <p>Arup founded Ensual and leads its strategy as Chief Marketing Officer. He brings 17 years of experience in marketing, spanning strategy, performance marketing and commercial growth, across SaaS and technology companies, D2C and e-commerce brands and product-based businesses.</p>
                <p>At Ensual he sets the growth approach for each engagement, from the first diagnosis of what is holding a business back to the plan, channel choices and measurement that follow.</p>
              </div>
              <ul className="mt-8 flex flex-wrap gap-2" aria-label="Areas of experience">
                {FOUNDER_AREAS.map((a) => (
                  <li key={a} className="rounded-full border border-line-dark px-4 py-1.5 text-[0.9rem] text-cream/85">
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
      )}

      <CtaBand title="Talk to the people who will do the work." text="Every enquiry is reviewed by our leadership team. Tell us what you are trying to fix." />
    </>
  )
}
