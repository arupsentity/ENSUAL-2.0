import { Link } from '../lib/router'
import { PILLARS, SERVICES, type Service } from '../data/services'
import { SERVICE_CONTENT } from '../data/serviceContent'
import { LinkButton } from '../components/ui/Button'
import { FaqList } from '../components/ui/Faq'
import { CtaBand } from '../components/ui/Cta'
import { PlatformMark } from '../components/ui/PlatformMark'
import { PLATFORMS } from '../data/platforms'
import { ServiceModule } from '../components/services/ServiceModule'
import { DarkHeader } from '../components/layout/tone'

/** Service page: problem, audience, scope, demonstration, method, measurement, FAQs and enquiry. */
export default function ServicePage({ s }: { s: Service }) {
  const c = SERVICE_CONTENT[s.slug]
  const idx = SERVICES.findIndex((x) => x.slug === s.slug)
  const next = SERVICES[(idx + 1) % SERVICES.length]
  const siblings = SERVICES.filter((x) => x.pillar === s.pillar && x.slug !== s.slug)

  return (
    <>
      <DarkHeader />
      {/* Hero */}
      <section className="dark-surface on-dark relative overflow-hidden">
        <div className="container-x pb-16 pt-36 md:pb-24 md:pt-44">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap gap-2 text-[0.85rem] text-cream/60">
              <li>
                <Link to="/" className="link-underline">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link to="/services" className="link-underline">
                  Services
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-cream">
                {s.name}
              </li>
            </ol>
          </nav>
          <p className="mt-10 font-mono text-[0.95rem] text-ember">{s.name}</p>
          <h1 className="mt-4 max-w-[17ch] text-h1">{s.headline}</h1>
          <div className="mt-12 grid gap-10 border-t border-line-dark pt-10 lg:grid-cols-12">
            <p className="text-lead text-cream/75 lg:col-span-7">{s.intro}</p>
            <div className="flex flex-wrap content-start gap-3 lg:col-span-5 lg:justify-end">
              <LinkButton to={`/contact?service=${s.slug}`} variant="ember">
                Discuss {s.name}
              </LinkButton>
              <LinkButton to="/media-planner" variant="outline-light" arrow={false}>
                Build your media plan
              </LinkButton>
            </div>
          </div>
        </div>
      </section>

      {/* The business problem */}
      {c && (
        <section className="section">
          <div className="container-x grid gap-12 lg:grid-cols-12">
            <h2 className="text-h2 lg:col-span-6" data-reveal-css>
              {c.problem.title}
            </h2>
            <div className="space-y-5 text-[1.1rem] leading-relaxed text-ink/80 lg:col-span-5 lg:col-start-8" data-reveal-css>
              {c.problem.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <div className="container-x mt-20">
            <h3 className="eyebrow text-muted">Who this is for</h3>
            <ul className="mt-6 grid border-t border-line md:grid-cols-3">
              {c.whoFor.map((w) => (
                <li key={w.title} className="border-b border-line py-8 md:border-b-0 md:pr-8 md:[&+li]:border-l md:[&+li]:pl-8" data-reveal-css>
                  <p className="font-heading text-[1.45rem] leading-tight">{w.title}</p>
                  <p className="mt-3 text-ink/70">{w.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* What is included */}
      <section className="section on-cream-2">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-12">
            <h2 className="text-h2 lg:col-span-7" data-reveal-css>
              What the work includes
            </h2>
            <p className="text-lead text-ink/70 lg:col-span-4 lg:col-start-9">{PILLARS[s.pillar].text}</p>
          </div>
          <ul className="mt-14 grid border-t border-line sm:grid-cols-2 lg:grid-cols-3">
            {s.capabilities.map((cap) => (
              <li key={cap.title} className="border-b border-line py-7 sm:pr-8">
                <p className="font-mono text-[1.02rem]">{cap.title}</p>
                <p className="mt-2 text-ink/70">{cap.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Interactive demonstration */}
      <section className="section">
        <div className="container-x">
          <div className="mb-12 grid gap-6 lg:grid-cols-12">
            <h2 className="text-h2 lg:col-span-7">{s.moduleTitle}</h2>
            <p className="text-lead text-ink/70 lg:col-span-4 lg:col-start-9">{s.moduleIntro}</p>
          </div>
          <ServiceModule module={s.module} />
        </div>
      </section>

      {/* How it works */}
      <section className="section dark-surface on-dark">
        <div className="container-x">
          <h2 className="max-w-3xl text-h2" data-reveal-css>
            How the engagement works
          </h2>
          <ol className="mt-14 grid gap-px bg-line-dark md:grid-cols-2 lg:grid-cols-4">
            {s.method.map((m, i) => (
              <li key={m.title} className="bg-ink p-7" data-reveal-css>
                <p className="text-sm text-cream/50">Step {i + 1}</p>
                <p className="mt-6 font-heading text-[1.8rem]">{m.title}</p>
                <p className="mt-3 text-cream/70">{m.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* What we measure */}
      <section className="section">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-h2" data-reveal-css>
              What we measure
            </h2>
            <p className="mt-6 text-lead text-ink/70">Reports are built around commercial results. Platform metrics are used to explain them, not to replace them.</p>
            <ul className="mt-10 space-y-5">
              {s.measurement.map((m) => (
                <li key={m.title}>
                  <p className="font-mono">{m.title}</p>
                  <p className="text-ink/70">{m.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <dl className="border-t border-line lg:col-span-6 lg:col-start-7">
            {s.kpis.map((k) => (
              <div key={k.label} className="grid gap-2 border-b border-line py-6 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] sm:gap-6">
                <dt className="font-heading text-[1.35rem]">{k.label}</dt>
                <dd className="text-ink/70">{k.definition}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* What the engagement delivers */}
      <section className="section-tight on-cream-2">
        <div className="container-x">
          <h2 className="text-h3">What you should expect to see</h2>
          <ul className="mt-8 grid gap-8 md:grid-cols-3">
            {s.outcomes.map((o) => (
              <li key={o.title} className="border-t-2 border-ink pt-5">
                <p className="font-heading text-[1.5rem] leading-tight">{o.title}</p>
                <p className="mt-3 text-ink/70">{o.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-3xl text-sm text-muted">These are the outcomes the work is designed for. Results depend on your product, market, competition and starting position, and are not guaranteed.</p>
        </div>
      </section>

      {s.platforms && (
        <section className="section-tight">
          <div className="container-x">
            <h2 className="text-h3">Platforms involved</h2>
            <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-5">
              {s.platforms.map((p) => (
                <li key={p}>
                  {['marketplace-management', 'quick-commerce', 'retail-media', 'performance-marketing'].includes(s.slug) ? (
                    <span className="text-[1rem] text-ink/80">{PLATFORMS[p]?.name ?? p.charAt(0).toUpperCase() + p.slice(1)}</span>
                  ) : (
                    <PlatformMark id={p} className="h-6 w-6" showName />
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* FAQs */}
      {c && (
        <section className="section border-t border-line">
          <div className="container-x grid gap-12 lg:grid-cols-12">
            <h2 className="text-h2 lg:col-span-4">Questions about {s.name}</h2>
            <div className="lg:col-span-8">
              <FaqList faqs={c.faqs} />
            </div>
          </div>
        </section>
      )}

      {/* Related */}
      <section className="section-tight border-t border-line">
        <div className="container-x grid gap-10 md:grid-cols-2">
          <div>
            <p className="eyebrow text-muted">Related services</p>
            <ul className="mt-5 space-y-2">
              {siblings.slice(0, 4).map((x) => (
                <li key={x.slug}>
                  <Link to={`/services/${x.slug}`} className="link-underline font-heading text-[1.4rem]">
                    {x.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:text-right">
            <p className="eyebrow text-muted">Next service</p>
            <Link to={`/services/${next.slug}`} className="mt-5 inline-block font-heading text-h3 link-underline">
              {next.name} <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        title={`Talk to us about ${s.name.toLowerCase().startsWith('ai') ? 'AI and automation' : s.name}.`}
        text="Tell us what is not working. We will review your current setup and tell you plainly where we see the biggest opportunity."
        primary={{ label: 'Discuss your growth challenges', to: `/contact?service=${s.slug}` }}
      />
    </>
  )
}
