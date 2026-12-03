'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import { Link, useLocation } from '../../lib/router'
import { Logo } from '../brand/Logo'
import { NAV, SITE } from '../../data/site'
import { PILLARS, SERVICES, type Pillar } from '../../data/services'
import { useHeaderTone } from './tone'

const EASE = [0.16, 1, 0.3, 1] as const

/** Routes whose hero is dark, so the header starts in cream text on the server render. */
const DARK_ROUTES = [/^\/$/, /^\/services\/.+/, /^\/about$/, /^\/case-studies/, /^\/media-planner$/, /^\/services$/, /^\/careers$/]

export function Header() {
  const { tone } = useHeaderTone()
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [mega, setMega] = useState(false)
  const [mobile, setMobile] = useState(false)
  const last = useRef(0)
  const closeTimer = useRef<number | undefined>(undefined)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      if (y > 320 && y > last.current + 6) setHidden(true)
      else if (y < last.current - 6 || y < 320) setHidden(false)
      last.current = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMega(false)
    setMobile(false)
  }, [pathname])

  useEffect(() => {
    document.documentElement.style.overflow = mobile ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMega(false)
        setMobile(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobile])

  const solid = scrolled || mega || pathname === '/contact'
  const darkRoute = DARK_ROUTES.some((r) => r.test(pathname))
  const onDark = mobile || ((tone === 'dark' || darkRoute) && !solid)
  const isActive = (to: string) => (to === '/' ? pathname === '/' : pathname.startsWith(to))

  const openMega = () => {
    window.clearTimeout(closeTimer.current)
    setMega(true)
  }
  const closeMega = () => {
    closeTimer.current = window.setTimeout(() => setMega(false), 160)
  }

  return (
    <>
      <a href="#main" className="sr-only z-[90] bg-ink px-4 py-2 text-cream focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <header
        className={`no-print fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color] duration-300 ${
          hidden && !mega && !mobile ? '-translate-y-full' : 'translate-y-0'
        } ${solid && !mobile ? 'border-b border-line bg-cream/95 backdrop-blur-sm' : 'border-b border-transparent'} ${onDark ? 'text-cream' : 'text-ink'}`}
        onMouseLeave={closeMega}
      >
        <div className="container-x flex h-[76px] items-center justify-between gap-6">
          <Link to="/" className="relative z-10 flex h-[24px] items-center" aria-label="Ensual home">
            <Logo className="h-[24px]" node="var(--color-coffee)" />
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {NAV.map((n) =>
                n.mega ? (
                  <li key={n.to} onMouseEnter={openMega} className="relative flex items-center">
                    <Link
                      to={n.to}
                      aria-current={isActive(n.to) ? 'page' : undefined}
                      className="nav-link flex items-center px-3.5 py-2 text-[0.95rem]"
                    >
                      {n.label}
                    </Link>
                    <button
                      type="button"
                      className="-ml-2 p-1.5"
                      aria-expanded={mega}
                      aria-controls="mega-menu"
                      aria-label="Show all services"
                      onClick={() => setMega((m) => !m)}
                    >
                      <ChevronDown aria-hidden size={15} className={`transition-transform duration-300 ${mega ? 'rotate-180' : ''}`} />
                    </button>
                  </li>
                ) : (
                  <li key={n.to} onMouseEnter={closeMega}>
                    <Link
                      to={n.to}
                      aria-current={!n.external && isActive(n.to) ? 'page' : undefined}
                      className="nav-link flex items-center gap-1 px-3.5 py-2 text-[0.95rem]"
                    >
                      {n.label}
                      {n.external && <ArrowUpRight aria-hidden size={14} className="opacity-60" />}
                      {n.external && <span className="sr-only">(opens in a new tab)</span>}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link to="/contact" className={`btn hidden min-h-[44px] px-5 text-[0.9rem] md:inline-flex ${onDark ? 'btn-light' : 'btn-primary'}`}>
              Discuss your growth
            </Link>
            <button
              type="button"
              className="relative z-10 -mr-2 inline-flex h-11 w-11 items-center justify-center lg:hidden"
              aria-label={mobile ? 'Close menu' : 'Open menu'}
              aria-expanded={mobile}
              aria-controls="mobile-menu"
              onClick={() => setMobile((m) => !m)}
            >
              {mobile ? <X aria-hidden size={24} /> : <Menu aria-hidden size={24} />}
            </button>
          </div>
        </div>

        <AnimatePresence>{mega && <MegaMenu key="mega" onEnter={openMega} onClose={() => setMega(false)} />}</AnimatePresence>
      </header>

      <AnimatePresence>{mobile && <MobileMenu key="mobile" isActive={isActive} />}</AnimatePresence>
    </>
  )
}

function MegaMenu({ onEnter, onClose }: { onEnter: () => void; onClose: () => void }) {
  const pillars = Object.keys(PILLARS) as Pillar[]
  return (
    <motion.div
      id="mega-menu"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.28, ease: EASE }}
      className="absolute inset-x-0 top-full border-b border-line bg-cream text-ink"
      onMouseEnter={onEnter}
    >
      <div className="container-x grid gap-10 py-10 lg:grid-cols-12">
        {pillars.map((p) => (
          <div key={p} className="lg:col-span-3">
            <p className="eyebrow mb-4 text-muted">{PILLARS[p].name}</p>
            <ul>
              {SERVICES.filter((s) => s.pillar === p).map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`} onClick={onClose} className="group flex items-center justify-between gap-3 border-b border-line py-2.5 text-[1.02rem]">
                    <span>{s.name}</span>
                    <ArrowUpRight aria-hidden size={15} className="opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="flex flex-col justify-between gap-6 bg-ink p-7 text-cream lg:col-span-3">
          <p className="font-heading text-[1.6rem] leading-tight">Not sure which channels deserve your budget?</p>
          <div className="space-y-3">
            <Link to="/media-planner" onClick={onClose} className="btn btn-ember w-full">
              Build your media plan
            </Link>
            <Link to="/services" onClick={onClose} className="link-underline block text-center text-sm text-cream/75">
              View all services
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

function MobileMenu({ isActive }: { isActive: (to: string) => boolean }) {
  const [servicesOpen, setServicesOpen] = useState(false)
  return (
    <motion.div
      id="mobile-menu"
      initial={{ clipPath: 'inset(0 0 100% 0)' }}
      animate={{ clipPath: 'inset(0 0 0% 0)' }}
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.5, ease: EASE }}
      className="dark-surface fixed inset-0 z-40 overflow-y-auto bg-ink pt-[76px] text-cream lg:hidden"
    >
      <nav aria-label="Mobile" className="container-x flex min-h-full flex-col pb-10 pt-6">
        <ul className="border-t border-line-dark">
          {NAV.map((n, i) => (
            <motion.li
              key={n.to}
              className="border-b border-line-dark"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 + i * 0.05, duration: 0.5, ease: EASE }}
            >
              <div className="flex items-center justify-between">
                <Link to={n.to} aria-current={!n.external && isActive(n.to) ? 'page' : undefined} className="flex items-center gap-2 py-4 font-heading text-[2.2rem] leading-none">
                  <span className={!n.external && isActive(n.to) ? 'text-ember' : ''}>{n.label}</span>
                  {n.external && <ArrowUpRight aria-hidden size={22} className="opacity-60" />}
                </Link>
                {n.mega && (
                  <button type="button" className="inline-flex h-11 w-11 items-center justify-center" aria-expanded={servicesOpen} aria-label="Show services" onClick={() => setServicesOpen((s) => !s)}>
                    <ChevronDown aria-hidden size={22} className={`transition-transform duration-300 ${servicesOpen ? 'rotate-180' : ''}`} />
                  </button>
                )}
              </div>
              {n.mega && servicesOpen && (
                <ul className="pb-4">
                  {SERVICES.map((s) => (
                    <li key={s.slug}>
                      <Link to={`/services/${s.slug}`} className="block py-2 pl-1 text-cream/80">
                        {s.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </motion.li>
          ))}
        </ul>
        <div className="mt-10 space-y-6">
          <Link to="/contact" className="btn btn-ember w-full">
            Discuss your growth challenges
          </Link>
          <div className="space-y-1 text-cream/70">
            <a href={SITE.phoneHref} className="block">
              {SITE.phone}
            </a>
            <a href={`mailto:${SITE.email}`} className="block">
              {SITE.email}
            </a>
          </div>
        </div>
      </nav>
    </motion.div>
  )
}
