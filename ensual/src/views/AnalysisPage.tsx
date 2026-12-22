import { Link } from '../lib/router'
import type { Analysis } from '../data/analyses'
import { CtaBand } from '../components/ui/Cta'
import { Stage } from '../components/ui/Stage'
import { RiseTitle } from '../components/motion/Words'

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-line py-10 md:grid-cols-12 md:gap-8">
      <h2 className="font-heading text-[1.7rem] leading-tight md:col-span-4">{title}</h2>
      <div className="space-y-4 text-[1.05rem] leading-relaxed text-ink/80 md:col-span-8">{children}</div>
    </section>
  )
}

const List = ({ items }: { items: string[] }) => (
  <ul className="list-square space-y-2 pl-5 marker:text-ember-deep">
    {items.map((x) => (
      <li key={x}>{x}</li>
    ))}
  </ul>
)

export default function AnalysisPage({ a }: { a: Analysis }) {
  return (
    <article>
      <Stage shapes={[`text:${a.brand.charAt(0)}`, 'magnify', 'bars']}>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap gap-2 text-[0.85rem] text-cream/60">
              <li>
                <Link to="/" className="link-underline">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link to="/case-studies" className="link-underline">
                  Case Studies
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-cream">
                {a.brand}
              </li>
            </ol>
          </nav>
          <p className="mt-10 font-mono text-ember">
            {a.label} · {a.market}
          </p>
          <h1 className="stage-title mt-4">
            <RiseTitle text={a.brand} />
          </h1>
          <p className="mt-4 max-w-3xl font-heading text-[clamp(1.5rem,2.4vw,2.2rem)] leading-snug text-cream/85">{a.headline}</p>
          <div className="mt-8 grid gap-8">
            <p className="max-w-xl text-cream/80">{a.summary}</p>
            <dl className="flex flex-wrap gap-x-10 gap-y-4 text-[0.95rem]">
              {a.owner && (
                <div>
                  <dt className="text-cream/50">Company</dt>
                  <dd>{a.owner}</dd>
                </div>
              )}
              <div>
                <dt className="text-cream/50">Sector</dt>
                <dd>{a.sector}</dd>
              </div>
              <div>
                <dt className="text-cream/50">Updated</dt>
                <dd>{a.updated}</dd>
              </div>
            </dl>
          </div>
      </Stage>

      <div className="border-b border-line bg-cream-2">
        <p className="container-x py-4 text-[0.92rem] text-ink/75">
          {a.brand} is not an Ensual client. This is an independent analysis based on public information, and it is not endorsed by the company.
        </p>
      </div>

      {a.kpis.length > 0 && (
        <section className="section-tight">
          <div className="container-x">
            <h2 className="text-h3">Published figures</h2>
            <ul className="mt-8 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
              {a.kpis.map((k) => (
                <li key={k.name + k.period} className="bg-cream p-6">
                  <p className="font-heading text-[2.2rem] leading-none">{k.value}</p>
                  <p className="mt-3 font-mono text-[0.95rem]">{k.name}</p>
                  <p className="mt-1 text-sm text-ink/60">{k.period}</p>
                  <a href={k.sourceUrl} target="_blank" rel="noopener nofollow" className="mt-3 inline-block text-sm underline underline-offset-4">
                    Source
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <div className="container-x pb-16">
        <Block title="Background">
          <p>{a.background}</p>
        </Block>
        <Block title="Market context">
          <p>{a.marketContext}</p>
        </Block>
        <Block title="Commercial challenges">
          <List items={a.challenges} />
        </Block>
        <Block title="Customers and buying behaviour">
          <p>{a.customer}</p>
        </Block>
        <Block title="Website and conversion">
          <p>{a.website}</p>
        </Block>
        <Block title="Organic search visibility">
          <p>{a.search}</p>
        </Block>
        <Block title="Paid media">
          <p>{a.paidMedia}</p>
        </Block>
        <Block title="Marketplaces">
          <p>{a.marketplaces}</p>
        </Block>
        <Block title="Quick commerce">
          <p>{a.quickCommerce}</p>
        </Block>
        <Block title="What we would measure">
          <p>{a.measurement}</p>
        </Block>
        {a.scenario && (
          <section className="my-6 bg-ink p-7 text-cream md:p-10">
            <p className="font-mono text-ember">Illustrative scenario</p>
            <h2 className="mt-3 font-heading text-[1.8rem] leading-tight">{a.scenario.title}</h2>
            <p className="mt-6 text-cream/60">Formula</p>
            <p className="mt-1 font-mono text-[1.02rem]">{a.scenario.formula}</p>
            <p className="mt-6 text-cream/60">Assumptions</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-cream/85">
              {a.scenario.assumptions.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <p className="mt-6 text-cream/60">Result</p>
            <p className="mt-1 text-cream/90">{a.scenario.result}</p>
          </section>
        )}
        <Block title="Recommendations">
          <List items={a.recommendations} />
        </Block>
        <Block title="Limitations of this analysis">
          <List items={a.limitations} />
        </Block>
        <Block title="Sources">
          <ol className="list-decimal space-y-2 pl-5 text-[0.95rem]">
            {a.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener nofollow" className="underline underline-offset-4">
                  {s.title}
                </a>
                , {s.publisher}
                {s.date ? `, ${s.date}` : ''}
              </li>
            ))}
          </ol>
        </Block>
      </div>

      <CtaBand title="Want the same analysis for your brand?" text="We will review your channels, website and numbers and give you a plain view of where growth is held back." />
    </article>
  )
}
