import { ArrowUpRight } from 'lucide-react'
import { Link } from '../lib/router'
import { ANALYSES } from '../data/analyses'
import { CtaBand } from '../components/ui/Cta'
import { Stage } from '../components/ui/Stage'
import { RiseTitle } from '../components/motion/Words'

export default function CaseStudies() {
  return (
    <>
      <Stage shapes={['magnify', 'gap', 'bars']} ticker={ANALYSES.map((a) => a.brand)}>
        <h1 className="stage-title">
          <RiseTitle text="How growing brands in India and the UAE compete." accent="compete." />
        </h1>
        <p className="hero-fade stage-intro" style={{ animationDelay: '0.45s' }}>
          Independent growth analyses of public brands. Each one looks at the market, the commercial challenges, the channels the brand relies on and what we would measure, using company filings, credible reporting and what is visible on their websites.
        </p>
        <p className="hero-fade mt-8 max-w-xl text-[0.95rem] text-cream/75" style={{ animationDelay: '0.6s' }}>
          These brands are not Ensual clients and have not endorsed this work. Figures are taken from the cited sources. Where a number is not public, we say so. Worked examples are labelled as illustrative.
        </p>
      </Stage>

      <section className="section">
        <div className="container-x">
          <ul className="border-t border-line">
            {ANALYSES.map((a) => (
              <li key={a.slug} className="border-b border-line">
                <Link to={`/case-studies/${a.slug}`} className="sweep group grid gap-4 px-2 py-10 md:grid-cols-12 md:gap-8 md:px-4">
                  <div className="md:col-span-4">
                    <p className="text-[0.85rem] text-muted">
                      {a.label} · {a.market}
                    </p>
                    <h2 className="mt-3 font-heading text-[clamp(2.8rem,5vw,5rem)] leading-none">{a.brand}</h2>
                    <p className="mt-2 text-sm text-ink/60">{a.owner ? `${a.owner} · ` : ''}{a.sector}</p>
                  </div>
                  <div className="md:col-span-7">
                    <p className="font-heading text-[1.5rem] leading-snug">{a.headline}</p>
                    <p className="mt-3 text-ink/70">{a.summary}</p>
                  </div>
                  <ArrowUpRight aria-hidden size={26} className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 md:col-span-1 md:justify-self-end" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-10 max-w-3xl text-sm text-muted">More analyses are added as research is completed. Verified Ensual client work will be published separately, with each client’s permission.</p>
        </div>
      </section>

      <CtaBand title="Want this kind of analysis for your own brand?" text="We review your channels, website and numbers and show you where the biggest growth opportunity sits." />
    </>
  )
}
