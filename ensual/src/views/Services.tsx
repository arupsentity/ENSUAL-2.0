import { Link } from '../lib/router'
import { PageHero } from '../components/ui/PageHero'
import { FinalCta } from '../components/ui/Cards'
import { PlatformMark } from '../components/ui/PlatformMark'
import { PILLARS, SERVICES, type Pillar } from '../data/services'
import { PLATFORM_GROUPS } from '../data/platforms'

export default function Services() {
  const pillars = Object.keys(PILLARS) as Pillar[]
  return (
    <>
      <PageHero
        title="Specialist work. Commercial accountability."
        accent="Commercial accountability."
        intro="Eleven services across performance media, commerce and technology. Each one is planned against the commercial number your business is measured on, not the platform's own metrics."
      >
        <nav aria-label="Practices" className="mt-14 flex flex-wrap gap-6 border-t border-line-dark pt-5">
          {pillars.map((p) => <a key={p} href={`#${p}`} className="link-underline pb-2 text-sm text-cream/70">{PILLARS[p].name}</a>)}
        </nav>
      </PageHero>

      {pillars.map((pillar, pillarIndex) => {
        const list = SERVICES.filter((service) => service.pillar === pillar)
        const dark = false
        return (
          <section key={pillar} id={pillar} className={dark ? 'dark-surface bg-ink text-cream' : pillarIndex === 1 ? 'on-cream-2' : ''}>
            <div className="container-x py-20 md:py-28">
              <div className="grid gap-5 border-b border-line pb-8 md:grid-cols-12">
                <h2 className="text-h2 font-medium md:col-span-7">{PILLARS[pillar].name}</h2>
                <p className={`self-end leading-relaxed md:col-span-4 md:col-start-9 ${dark ? 'text-cream/65' : 'text-ink/65'}`}>{PILLARS[pillar].text}</p>
              </div>
              <div className={dark ? 'border-line-dark' : 'border-line'}>
                {list.map((service, index) => (
                  <Link
                    key={service.slug}
                    to={`/services/${service.slug}`}
                    className={`grid gap-3 border-b py-7 md:grid-cols-[4rem_minmax(14rem,.8fr)_minmax(0,1.2fr)_8rem] md:items-baseline md:gap-6 ${dark ? 'border-line-dark text-cream' : 'border-line text-ink'}`}
                  >
                    <span className={`font-mono text-xs ${dark ? 'text-cream/45' : 'text-coffee'}`}>{String(index + 1).padStart(2, '0')}</span>
                    <div>
                      <p className={`eyebrow text-[.62rem] ${dark ? 'text-cream/45' : 'text-muted'}`}>{service.kicker}</p>
                      <h3 className="mt-2 text-[1.55rem] font-medium tracking-[-.035em]">{service.name}</h3>
                    </div>
                    <p className={`max-w-2xl text-sm leading-relaxed ${dark ? 'text-cream/65' : 'text-ink/65'}`}>{service.intro}</p>
                    <span className={`text-sm underline underline-offset-4 ${dark ? 'text-cream/75' : 'text-ink/75'}`}>View service</span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )
      })}

      <section className="container-x py-20 md:py-28">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="eyebrow text-muted">Platform coverage</p>
            <h2 className="mt-6 text-h3 font-medium">The right platform for the right commercial job.</h2>
            <p className="mt-4 text-sm leading-relaxed text-ink/60">Platform names and marks identify the channels we plan and manage. They do not imply partnership, certification or endorsement.</p>
          </div>
          <div className="md:col-span-8">
            {PLATFORM_GROUPS.map((group) => (
              <div key={group.label} className="grid gap-4 border-t border-line py-6 sm:grid-cols-4">
                <div><p className="font-medium">{group.label}</p><p className="mt-1 text-xs text-ink/55">{group.note}</p></div>
                <ul className="flex flex-wrap gap-x-6 gap-y-3 text-[.92rem] text-ink/80 sm:col-span-3">
                  {group.ids.map((id) => <li key={id}><PlatformMark id={id} showName className="h-4 w-4" /></li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  )
}
