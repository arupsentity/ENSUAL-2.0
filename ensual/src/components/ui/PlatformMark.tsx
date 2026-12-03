'use client'

import { useEffect, useState } from 'react'
import { PLATFORMS } from '../../data/platforms'

/** Brand-colour marks for every platform shown across ENSUAL. */
const BRAND_COLORS: Record<string, string> = {
  google: '#4285F4',
  googlebrand: '#4285F4',
  microsoft: '#F25022',
  meta: '#0866FF',
  facebook: '#0866FF',
  instagram: '#E4405F',
  youtube: '#FF0033',
  linkedin: '#0A66C2',
  tiktok: '#111111',
  snapchat: '#FFFC00',
  x: '#111111',
  reddit: '#FF4500',
  pinterest: '#BD081C',
  spotify: '#1DB954',
  amazon: '#232F3E',
  flipkart: '#2874F0',
  walmart: '#0071CE',
  myntra: '#F15B9B',
  meesho: '#570D48',
  blinkit: '#368318',
  zepto: '#6B35A8',
  instamart: '#F47721',
  bigbasket: '#84C225',
  tataneu: '#6B3FA0',
  shopify: '#7AB55C',
  wordpress: '#21759B',
  ga4: '#E37400',
  hubspot: '#FF7A59',
  zapier: '#FF4F00',
  sheets: '#0F9D58',
  whatsapp: '#25D366',
}

export function PlatformMark({ id, className = 'h-5 w-5', showName = false }: { id: string; className?: string; showName?: boolean }) {
  const platform = PLATFORMS[id]
  const [path, setPath] = useState<string | null>(null)

  useEffect(() => {
    if (['linkedin', 'microsoft', 'flipkart', 'myntra', 'meesho', 'blinkit', 'zepto', 'instamart'].includes(id)) return
    let active = true
    import('./PlatformIcons').then(({ getPlatformIconPath }) => {
      if (active) setPath(getPlatformIconPath(id))
    }).catch(() => { if (active) setPath(null) })
    return () => { active = false }
  }, [id])

  if (!platform) return null
  const mark = id === 'linkedin' ? (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="1" y="1" width="22" height="22" rx="2" fill="#0A66C2" />
      <path fill="#fff" d="M6.1 9.1h2.7v8.8H6.1zm1.35-4.2a1.55 1.55 0 1 1 0 3.1 1.55 1.55 0 0 1 0-3.1M10.3 9.1h2.6v1.2h.04c.36-.68 1.24-1.4 2.55-1.4 2.73 0 3.24 1.8 3.24 4.14v4.86H16v-4.3c0-1.03-.02-2.36-1.44-2.36-1.45 0-1.67 1.12-1.67 2.28v4.38H10.3z" />
    </svg>
  ) : id === 'microsoft' ? (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="#F25022" d="M1 1h10.4v10.4H1z" /><path fill="#7FBA00" d="M12.6 1H23v10.4H12.6z" />
      <path fill="#00A4EF" d="M1 12.6h10.4V23H1z" /><path fill="#FFB900" d="M12.6 12.6H23V23H12.6z" />
    </svg>
  ) : id === 'flipkart' ? (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path fill="#2874F0" d="M7 10h18l-1.7 18H8.7L7 10Z" /><path fill="none" stroke="#F7D04A" strokeWidth="2.7" d="M11 11V8a5 5 0 0 1 10 0v3" />
      <path fill="#F7D04A" d="M13 14h3.2l-1.7 4.2h3.8l-5.1 7.1 1.2-5.1h-3.1z" />
    </svg>
  ) : id === 'myntra' ? (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs><linearGradient id="myntra-mark-gradient" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#F15B9B"/><stop offset=".48" stopColor="#F9A33B"/><stop offset="1" stopColor="#5A2D91"/></linearGradient></defs>
      <path fill="url(#myntra-mark-gradient)" d="M3 27 8.4 5h4.1L16 17.3 19.5 5h4.1L29 27h-4.8l-3.1-13.1L17.2 27h-2.4l-3.9-13.1L7.8 27z"/>
    </svg>
  ) : id === 'meesho' ? (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path fill="none" stroke="#570D48" strokeWidth="3.3" strokeLinecap="round" strokeLinejoin="round" d="M5 22 10.5 9l5.5 7 5.5-7L27 22M10.5 9l5.5 7 5.5-7"/>
    </svg>
  ) : id === 'blinkit' ? (
    <svg viewBox="0 0 84 28" className={className} aria-hidden="true">
      <text x="2" y="22" fontFamily="Arial,sans-serif" fontSize="22" fontWeight="700" fill="#1C1C1B">blink</text><text x="53" y="22" fontFamily="Arial,sans-serif" fontSize="22" fontWeight="700" fill="#368318">it</text>
    </svg>
  ) : id === 'zepto' ? (
    <svg viewBox="0 0 78 28" className={className} aria-hidden="true">
      <text x="2" y="22" fontFamily="Arial,sans-serif" fontSize="22" fontWeight="700" letterSpacing="-.7" fill="#6B35A8">zepto</text>
    </svg>
  ) : id === 'instamart' ? (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path fill="#F47721" d="M16 2.5c4.7 5.4 7.4 9.3 7.4 14.1A7.4 7.4 0 0 1 8.6 16.6C8.6 12 11.3 8 16 2.5Z"/>
      <path fill="#fff" d="M17.2 10.2 12 18h4l-1.1 4.4 5.2-7.8h-4z"/>
    </svg>
  ) : platform.asset ? (
    <img src={platform.asset} alt="" loading="lazy" decoding="async" className={`${className} object-contain`} />
  ) : path ? (
    <svg viewBox="0 0 24 24" className={`${className} shrink-0`} aria-hidden="true" style={{ color: BRAND_COLORS[id] ?? '#555555' }}><path d={path} fill="currentColor" /></svg>
  ) : (
    <span aria-hidden="true" className="platform-wordmark" style={{ color: BRAND_COLORS[id] ?? '#555555' }}>{platform.name.replace(/ Ads$/, '')}</span>
  )
  return <span className="inline-flex items-center gap-2.5" title={platform.name}>{mark}{showName ? <span>{platform.name}</span> : <span className="sr-only">{platform.name}</span>}</span>
}
