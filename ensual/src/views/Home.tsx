import { ArrowUpRight } from 'lucide-react'
import { Link } from '../lib/router'
import { SITE } from '../data/site'
import { PILLARS, SERVICES, type Pillar } from '../data/services'
import { AUDIENCES, HOME_FAQS, PROBLEMS } from '../data/home'
import { ANALYSES } from '../data/analyses'
import { LinkButton } from '../components/ui/Button'
import { FaqList } from '../components/ui/Faq'
import { HeroSignal } from '../components/home/HeroSignal'
import { ProblemExplorer } from '../components/home/ProblemExplorer'
import { PlatformShowcase } from '../components/home/PlatformShowcase'

// Set to true to restore the homepage founder card.
const SHOW_HOME_FOUNDER = false

const PLANNER_STEPS = [
  { title: 'Your business', text: 'Category, market and what you sell.' },
  { title: 'Your objective', text: 'Sales, leads, app installs or awareness.' },
  { title: 'Your channels and budget', text: 'Platforms you want to consider and what you can invest.' },
  { title: 'Your plan', text: 'Budget split, funnel, campaign structure and estimates, as a PDF.' },
]

export default function Home() {
  const pillars = Object.keys(PILLARS) as Pillar[]
  const featured = ANALYSES.slice(0, 3)

  return (
    <>
      {/* 1. Hero */}
      <section className="hero dark-surface" aria-labelledby="hero-title">
        <div className="hero-canvas">
          <HeroSignal />
        </div>
        <div className="container-x relative">
          <h1 id="hero-title" className="hero-title">
            <span className="hero-line">
              <span style={{ animationDelay: '0.05s' }}>Your ad spend is up.</span>
            </span>
            {' '}
            <span className="hero-line">
              <span className="text-ember" style={{ animationDelay: '0.18s' }}>
                Is your revenue?
              </span>
            </span>
          </h1>
          <div className="hero-meta">
            <p className="hero-fade max-w-2xl text-lead text-cream/80" style={{ animationDelay: '0.45s' }}>
              Ensual is a growth agency for brands in India, the UAE and the Middle East. We find where your marketing investment is underperforming, fix what is holding growth back and build a measurable route to revenue across paid media, marketplaces, quick commerce and your website.
            </p>
            <div className="hero-fade flex flex-col gap-6 lg:items-end" style={{ animationDelay: '0.6s' }}>
              <div className="flex flex-wrap gap-3">
                <LinkButton to="/contact" variant="ember">
                  Discuss your growth challenges
                </LinkButton>
                <LinkButton to="/media-planner" variant="outline-light" arrow={false}>
                  Build your media plan
                </LinkButton>
              </div>
              <p className="font-mono text-[0.9rem] text-cream/60">
                {SITE.positioning}. {SITE.tagline}.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Business problems and how Ensual helps */}
      <section className="section" aria-labelledby="problems-title">
        <div className="container-x">
          <div className="mb-14 grid gap-6 lg:grid-cols-12">
            <h2 id="problems-title" className="text-h2 lg:col-span-7" data-reveal-css>
              Which of these sounds like your business right now?
            </h2>
            <p className="text-lead text-ink/70 lg:col-span-4 lg:col-start-9" data-reveal-css>
              Growth rarely stalls for one reason. These are the problems we are asked to solve most often, why they happen and what we do about them.
            </p>
          </div>
          <ProblemExplorer problems={PROBLEMS} />
        </div>
      </section>

      {/* 3. Who we help */}
      <section className="section dark-surface on-dark" aria-labelledby="audience-title">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-12">
            <h2 id="audience-title" className="text-h2 lg:col-span-6" data-reveal-css>
              Different businesses get stuck in different places.
            </h2>
            <p className="text-lead text-cream/70 lg:col-span-5 lg:col-start-8" data-reveal-css>
              A SaaS company and a D2C skincare brand do not share the same growth problem. We start with how your business actually makes money.
            </p>
          </div>
          <div className="mt-14 border-t border-line-dark">
            <div className="hidden grid-cols-12 gap-8 py-4 text-sm text-cream/50 md:grid">
              <p className="col-span-3">Business type</p>
              <p className="col-span-5">Where growth usually stalls</p>
              <p className="col-span-4">What we focus on</p>
            </div>
            <ul>
              {AUDIENCES.map((a) => (
                <li key={a.name} className="audience-row grid gap-3 border-t border-line-dark py-6 md:grid-cols-12 md:gap-8" data-reveal-css>
                  <p className="font-heading text-[1.6rem] leading-tight md:col-span-3">{a.name}</p>
                  <p className="text-cream/80 md:col-span-5">{a.challenge}</p>
                  <p className="text-cream/60 md:col-span-4">{a.focus}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. Services */}
      <section className="section" aria-labelledby="services-title">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-12">
            <h2 id="services-title" className="text-h2 lg:col-span-7" data-reveal-css>
              Eleven services. One plan for growth.
            </h2>
            <p className="text-lead text-ink/70 lg:col-span-4 lg:col-start-9" data-reveal-css>
              You do not need every service. We recommend the few that address your problem and run them against the same commercial targets.
            </p>
          </div>
          <div className="mt-16 grid gap-px bg-line lg:grid-cols-3">
            {pillars.map((p) => (
              <div key={p} className="flex flex-col bg-cream p-7 md:p-9" data-reveal-css>
                <h3 className="font-heading text-[1.9rem] leading-tight">{PILLARS[p].name}</h3>
                <p className="mt-3 text-ink/70">{PILLARS[p].text}</p>
                <ul className="mt-8 border-t border-line">
                  {SERVICES.filter((s) => s.pillar === p).map((s) => (
                    <li key={s.slug}>
                      <Link to={`/services/${s.slug}`} className="service-link group flex items-center justify-between gap-4 border-b border-line py-4">
                        <span className="font-mono text-[1.02rem]">{s.name}</span>
                        <ArrowUpRight aria-hidden size={18} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <LinkButton to="/services" variant="outline">
              Explore our services
            </LinkButton>
          </div>
        </div>
      </section>

      {/* 5. Platforms */}
      <section className="section on-cream-2" aria-labelledby="platforms-title">
        <div className="container-x">
          <div className="mb-16 grid gap-6 lg:grid-cols-12">
            <h2 id="platforms-title" className="text-h2 lg:col-span-7" data-reveal-css>
              The platforms where your customers decide.
            </h2>
            <p className="text-lead text-ink/70 lg:col-span-4 lg:col-start-9" data-reveal-css>
              We choose channels for your audience and category, not because a platform is popular this year.
            </p>
          </div>
          <PlatformShowcase />
        </div>
      </section>

      {/* 6. Smart Media Planner */}
      <section className="section dark-surface on-dark" aria-labelledby="planner-title">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <h2 id="planner-title" className="text-h2" data-reveal-css>
              See how your budget could be split before you spend it.
            </h2>
            <p className="mt-6 text-lead text-cream/72">
              The Ensual Smart Media Planner turns your category, objective, channels and budget into an indicative media plan with allocation, funnel and campaign structure. Download it as a PDF in a few minutes.
            </p>
            <div className="mt-10">
              <LinkButton to="/media-planner" variant="ember">
                Build your media plan
              </LinkButton>
            </div>
            <p className="mt-6 text-sm text-cream/50">Estimates use published, editable assumptions. They are a planning starting point, not a forecast of results.</p>
          </div>
          <ol className="grid gap-px bg-line-dark sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
            {PLANNER_STEPS.map((s, i) => (
              <li key={s.title} className="planner-step bg-ink-2 p-7" data-reveal-css style={{ transitionDelay: `${i * 90}ms` }}>
                <p className="text-sm text-ember">Step {i + 1}</p>
                <p className="mt-8 font-heading text-[1.6rem] leading-tight">{s.title}</p>
                <p className="mt-2 text-cream/65">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 7. Independent brand analyses */}
      {featured.length > 0 && (
        <section className="section" aria-labelledby="analyses-title">
          <div className="container-x">
            <div className="mb-14 grid gap-6 lg:grid-cols-12 lg:items-end">
              <h2 id="analyses-title" className="text-h2 lg:col-span-7" data-reveal-css>
                How growing brands in India and the UAE compete.
              </h2>
              <div className="lg:col-span-4 lg:col-start-9">
                <p className="text-lead text-ink/70">Independent breakdowns of public brands, built from filings, websites and observable marketing. Every figure is sourced.</p>
              </div>
            </div>
            <ul className="grid gap-px bg-line md:grid-cols-3">
              {featured.map((a) => (
                <li key={a.slug} className="bg-cream">
                  <Link to={`/case-studies/${a.slug}`} className="analysis-card group flex h-full flex-col p-7 md:p-8">
                    <p className="text-[0.8rem] text-muted">
                      {a.label} · {a.market}
                    </p>
                    <p className="mt-10 font-heading text-[2.3rem] leading-none">{a.brand}</p>
                    <p className="mt-2 text-sm text-ink/60">{a.sector}</p>
                    <p className="mt-6 flex-1 text-[1.05rem] text-ink/80">{a.headline}</p>
                    <span className="mt-8 inline-flex items-center gap-2 font-mono text-[0.95rem]">
                      Read the analysis
                      <ArrowUpRight aria-hidden size={17} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
              <LinkButton to="/case-studies" variant="outline">
                Explore all analyses
              </LinkButton>
              <p className="max-w-xl text-sm text-muted">These brands are not Ensual clients. The analyses are independent and are not endorsed by the companies named.</p>
            </div>
          </div>
        </section>
      )}

      {/* 8. About Ensual and the founder */}
      <section className="section on-cream-2" aria-labelledby="about-title">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="about-title" className="text-h2" data-reveal-css>
              Growth is a commercial problem before it is a marketing one.
            </h2>
            <div className="mt-8 space-y-5 text-[1.1rem] leading-relaxed text-ink/80">
              <p>Most businesses do not lack activity. They lack a clear line between what they spend and what it returns. Acquisition, conversion, repeat purchase and visibility are usually managed apart, so a gain in one is lost in another.</p>
              <p>Ensual connects them. We look at how customers find you, why they buy or leave, what each one costs and what they are worth over time. Then we put investment where it changes revenue and report on that, not on reach.</p>
            </div>
            <div className="mt-10">
              <LinkButton to="/about" variant="primary">
                About Ensual
              </LinkButton>
            </div>
          </div>
          {/* Temporarily hidden. Set SHOW_HOME_FOUNDER to true to restore this founder card. */}
          {SHOW_HOME_FOUNDER && (
          <aside className="bg-ink p-8 text-cream md:p-10 lg:col-span-4 lg:col-start-9" aria-label="Founder">
            <p className="text-sm text-cream/55">Founder and CMO</p>
            <p className="mt-6 font-heading text-[2.4rem] leading-none">Arup Mukherjee</p>
            <p className="mt-6 text-cream/75">17 years across marketing strategy, performance marketing and commercial growth for SaaS, technology, D2C, e-commerce and product businesses.</p>
            <Link to="/about#founder" className="mt-8 inline-flex items-center gap-2 font-mono text-[0.95rem] link-underline">
              Read the founder profile <ArrowUpRight aria-hidden size={16} />
            </Link>
          </aside>
          )}
        </div>
      </section>

      {/* FAQ for answer engines and readers */}
      <section className="section" aria-labelledby="faq-title">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="faq-title" className="text-h2">
              Questions businesses ask us
            </h2>
            <p className="mt-6 text-ink/70">
              Something else on your mind?{' '}
              <Link to="/contact" className="underline underline-offset-4">
                Ask us directly
              </Link>
              .
            </p>
          </div>
          <div className="lg:col-span-8">
            <FaqList faqs={HOME_FAQS} />
          </div>
        </div>
      </section>

      {/* Closing conversation */}
      <section className="dark-surface on-dark relative overflow-hidden">
        <div className="container-x section">
          <h2 className="max-w-[18ch] text-display" data-reveal-css>
            Tell us where growth is <span className="text-ember">stuck.</span>
          </h2>
          <div className="mt-12 grid gap-10 border-t border-line-dark pt-10 lg:grid-cols-12">
            <p className="text-lead text-cream/75 lg:col-span-6">Share what you are seeing. We will review your current setup and come back with a plain view of the biggest opportunity, whether or not we end up working together.</p>
            <div className="flex flex-wrap content-start gap-3 lg:col-span-5 lg:col-start-8 lg:justify-end">
              <LinkButton to="/contact" variant="ember">
                Speak with Ensual
              </LinkButton>
              <LinkButton to={SITE.phoneHref} variant="outline-light" arrow={false}>
                {SITE.phone}
              </LinkButton>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
