import { Fragment } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from '../lib/router'
import { SITE } from '../data/site'
import { PILLARS, SERVICES } from '../data/services'
import { AUDIENCES, HOME_FAQS, PROBLEMS } from '../data/home'
import { ANALYSES } from '../data/analyses'
import { LinkButton } from '../components/ui/Button'
import { FaqList } from '../components/ui/Faq'
import { Hero } from '../components/home/Hero'
import { RateBoard } from '../components/home/RateBoard'
import { ServiceWall } from '../components/home/ServiceWall'
import { CoinTrail } from '../components/motion/CoinTrail'
import { MarkField } from '../components/motion/MarkField'
import { LitText } from '../components/motion/Words'
import { SpendRevenue } from '../components/home/SpendRevenue'
import { CampaignFilms } from '../components/home/CampaignFilms'
import { ProfitCheck } from '../components/home/ProfitCheck'
import { LatestPosts } from '../components/home/LatestPosts'
import { Ticker, TickerNode } from '../components/motion/Ticker'
import { getPosts, getRates } from '../lib/live'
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

const PLATFORM_ROWS = [
  ['Google Ads', 'Meta Ads', 'LinkedIn Ads', 'Snapchat Ads', 'Reddit Ads', 'X Ads', 'YouTube'],
  ['Amazon', 'Flipkart', 'Meesho', 'Myntra', 'Etsy', 'Blinkit', 'Zepto', 'Swiggy Instamart'],
]

export default async function Home() {
  const [rates, posts] = await Promise.all([getRates(), getPosts(3)])
  const featured = ANALYSES.slice(0, 3)

  return (
    <>
      {/* 1. Hero, services ticker and the live board */}
      <CoinTrail />
      <Hero />
      <div className="ticker-band">
        <Ticker seconds={46}>
          {SERVICES.map((x) => (
            <Fragment key={x.slug}>
              <Link to={`/services/${x.slug}`} className="ticker-word">
                {x.name}
              </Link>
              <TickerNode />
            </Fragment>
          ))}
        </Ticker>
      </div>
      <RateBoard rates={rates} />

      <SpendRevenue />
      <CampaignFilms />
      <ProfitCheck rates={rates} />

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

      {/* 3. Services */}
      <section className="section dark-surface on-dark" aria-labelledby="services-title">
        <div className="container-x">
          <div className="mb-14 grid gap-6 lg:grid-cols-12">
            <h2 id="services-title" className="text-h2 lg:col-span-7" data-reveal-css>
              Eleven services. One plan for growth.
            </h2>
            <p className="text-lead text-cream/75 lg:col-span-4 lg:col-start-9" data-reveal-css>
              You do not need every service. We recommend the few that address your problem and run them against the same commercial targets.
            </p>
          </div>
          <ServiceWall items={SERVICES.map((x) => ({ slug: x.slug, name: x.name, pillar: PILLARS[x.pillar].name, text: x.intro }))} />
        </div>
      </section>

      {/* 4. Platforms */}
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
        </div>
        <div className="platform-tickers" aria-hidden="true">
          {PLATFORM_ROWS.map((row, i) => (
            <Ticker key={i} seconds={38 + i * 8} reverse={i === 1}>
              {row.map((name) => (
                <span key={name} className="platform-pill">
                  {name}
                </span>
              ))}
            </Ticker>
          ))}
        </div>
        <div className="container-x">
          <PlatformShowcase />
        </div>
      </section>

      {/* 5. Who we help */}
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
                <li key={a.name} className="sweep grid gap-3 border-t border-line-dark py-7 md:grid-cols-12 md:gap-8 md:px-4" data-reveal-css>
                  <p className="font-heading text-[1.9rem] leading-tight md:col-span-3">{a.name}</p>
                  <p className="text-cream/80 md:col-span-5">{a.challenge}</p>
                  <p className="text-cream/80 md:col-span-4">{a.focus}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 6. Smart Media Planner */}
      <section className="section dark-surface on-coffee" aria-labelledby="planner-title">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <h2 id="planner-title" className="text-h2" data-reveal-css>
                See how your budget could be split before you spend it.
              </h2>
              <p className="mt-6 max-w-xl text-lead text-cream">
                The Ensual Smart Media Planner turns your category, objective, channels and budget into an indicative media plan with allocation, funnel and campaign structure. Download it as a PDF in a few minutes.
              </p>
              <div className="mt-10">
                <LinkButton to="/media-planner" variant="light">
                  Build your media plan
                </LinkButton>
              </div>
            </div>
            <div className="relative lg:col-span-6">
              <MarkField shapes={['rupee', 'pie', 'funnel', 'bars']} hold={3400} className="field-block" />
            </div>
          </div>
          <ol className="plan-steps">
            {PLANNER_STEPS.map((p, i) => (
              <li key={p.title} data-reveal-css style={{ transitionDelay: `${i * 90}ms` }}>
                <p className="font-heading text-[1.7rem] leading-tight">{p.title}</p>
                <p className="mt-2 text-cream">{p.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-10 text-sm text-cream">Estimates use published, editable assumptions. They are a planning starting point, not a forecast of results.</p>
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
            <ul className="fields analysis-fields">
              {featured.map((a, i) => (
                <li key={a.slug} data-reveal-css>
                  <Link to={`/case-studies/${a.slug}`} className="group flex h-full flex-col">
                    <MarkField shapes={[`text:${a.brand.charAt(0)}`, 'magnify', 'bars']} tone={i === 0 ? 'ember' : 'dark'} hold={3600 + i * 700} className="field-block" />
                    <p className="mt-6 text-[0.9rem]">
                      {a.label} · {a.market}
                    </p>
                    <p className="mt-3 font-heading text-[clamp(2.4rem,3.6vw,3.6rem)] leading-none">{a.brand}</p>
                    <p className="mt-4 flex-1 text-[1.05rem]">{a.headline}</p>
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

      <LatestPosts posts={posts} />

      {/* 8. About Ensual and the founder */}
      <section className="section dark-surface on-dark" aria-labelledby="about-title">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <h2 id="about-title" className="text-h2" data-reveal-css>
              Growth is a commercial problem before it is a marketing one.
            </h2>
            <div className="mt-8 space-y-5 text-[1.1rem] leading-relaxed text-cream">
              <LitText text="Most businesses do not lack activity. They lack a clear line between what they spend and what it returns. Acquisition, conversion, repeat purchase and visibility are usually managed apart, so a gain in one is lost in another." />
              <LitText text="Ensual connects them. We look at how customers find you, why they buy or leave, what each one costs and what they are worth over time. Then we put investment where it changes revenue and report on that, not on reach." />
            </div>
            <div className="mt-10">
              <LinkButton to="/about" variant="light">
                About Ensual
              </LinkButton>
            </div>
          </div>
          {!SHOW_HOME_FOUNDER && (
            <div className="lg:col-span-5">
              <MarkField shapes={['gap', 'network', 'logo']} className="field-block" />
            </div>
          )}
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
            <MarkField shapes={['question', 'bubble']} tone="light" className="field-block mt-8 hidden lg:block" />
          </div>
          <div className="lg:col-span-8">
            <FaqList faqs={HOME_FAQS} />
          </div>
        </div>
      </section>

      {/* Closing conversation */}
      <section className="dark-surface on-dark relative overflow-hidden">
        <div className="container-x section relative">
          <h2 className="max-w-[18ch] text-display" data-reveal-css>
            Tell us where growth is{' '}
            <span className="whitespace-nowrap text-ember">
              stuck
              <span className="relative">
                .<i data-coin className="coin-stop end-coin" />
              </span>
            </span>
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
