import { Link } from '../../lib/router'
import { Symbol } from '../brand/Logo'
import { SITE } from '../../data/site'
import { SERVICES } from '../../data/services'
import { Ticker, TickerNode } from '../motion/Ticker'

const COLS: { title: string; links: { label: string; to: string }[] }[] = [
  {
    title: 'Services',
    links: SERVICES.slice(0, 6).map((s) => ({ label: s.name, to: `/services/${s.slug}` })),
  },
  {
    title: 'More services',
    links: [...SERVICES.slice(6).map((s) => ({ label: s.name, to: `/services/${s.slug}` })), { label: 'All services', to: '/services' }],
  },
  {
    title: 'Ensual',
    links: [
      { label: 'About Ensual', to: '/about' },
      { label: 'Founder', to: '/about#founder' },
      { label: 'Case Studies', to: '/case-studies' },
      { label: 'Media Planner', to: '/media-planner' },
      { label: 'Careers', to: '/careers' },
      { label: 'Blog', to: SITE.blog },
    ],
  },
]

const SOCIAL_LABELS: Record<string, string> = { linkedin: 'LinkedIn', instagram: 'Instagram', x: 'X', youtube: 'YouTube' }

export function Footer() {
  const social = Object.entries(SITE.social).filter(([, v]) => v)
  const year = new Date().getFullYear()

  return (
    <footer className="dark-surface no-print bg-ink text-cream">
      <div className="ticker-band" aria-hidden="true">
        <Ticker seconds={44}>
          {[0, 1, 2].map((n) => (
            <span key={n} className="contents">
              <span className="ticker-word">{SITE.tagline}</span>
              <TickerNode />
              <span className="ticker-word">{SITE.markets[n]}</span>
              <TickerNode />
            </span>
          ))}
        </Ticker>
      </div>
      <div className="container-x pt-20 md:pt-28">
        <div className="grid gap-14 border-b border-line-dark pb-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Symbol className="h-10 w-auto" node="var(--color-coffee)" />
            <p className="mt-8 max-w-sm font-heading text-[1.9rem] leading-[1.1]">{SITE.tagline}.</p>
            <p className="mt-4 max-w-sm text-[0.95rem] text-cream/65">{SITE.positioning} for brands in India, the UAE and the wider Middle East.</p>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-8">
            {COLS.map((c) => (
              <div key={c.title}>
                <p className="eyebrow mb-5 text-muted-dark">{c.title}</p>
                <ul className="space-y-2.5 text-[0.95rem]">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <Link to={l.to} className="link-underline text-cream/80 hover:text-cream">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <p className="eyebrow mb-5 text-muted-dark">Contact</p>
              <ul className="space-y-2.5 text-[0.95rem]">
                <li>
                  <a href={SITE.phoneHref} className="link-underline text-cream/80 hover:text-cream">
                    {SITE.phone}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${SITE.email}`} className="link-underline break-all text-cream/80 hover:text-cream">
                    {SITE.email}
                  </a>
                </li>
                <li>
                  <Link to="/contact" className="link-underline text-cream/80 hover:text-cream">
                    Send an enquiry
                  </Link>
                </li>
              </ul>
              {social.length > 0 && (
                <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-[0.85rem]">
                  {social.map(([k, v]) => (
                    <li key={k}>
                      <a href={v} target="_blank" rel="noopener" className="link-underline text-cream/70">
                        {SOCIAL_LABELS[k]}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 py-7 text-[0.85rem] text-cream/55 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} Ensual. Established {SITE.founded}. Serving India, the UAE and the Middle East.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link to="/privacy" className="link-underline hover:text-cream">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms" className="link-underline hover:text-cream">
                Terms
              </Link>
            </li>
            <li>
              <Link to="/cookies" className="link-underline hover:text-cream">
                Cookies
              </Link>
            </li>
            {/* Temporarily hidden. Restore this block when Brand Assets should be live again.
            <li>
              <Link to="/brand" className="link-underline hover:text-cream">
                Brand Assets
              </Link>
            </li>
            */}
            <li>
              <a href="https://wpthemes.ensual.in/" target="_blank" rel="noopener noreferrer" className="link-underline hover:text-cream">
                WordPress Themes
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
