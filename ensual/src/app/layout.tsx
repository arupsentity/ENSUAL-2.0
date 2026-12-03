import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import type { ReactNode } from 'react'
import '../styles/global.css'
import { Header } from '../components/layout/Header'
import { Footer } from '../components/layout/Footer'
import { ToneProvider } from '../components/layout/tone'
import { RevealObserver } from '../components/ui/RevealObserver'
import { JsonLd, ORG_LD, WEBSITE_LD } from '../lib/seo'
import { SITE } from '../data/site'

const bagnard = localFont({
  src: '../fonts/Bagnard-Regular.woff2',
  variable: '--font-bagnard',
  weight: '400',
  display: 'swap',
  fallback: ['Georgia', 'Times New Roman', 'serif'],
})
const cooper = localFont({
  src: '../fonts/CooperHewitt-Book.woff2',
  variable: '--font-cooper',
  weight: '400',
  display: 'swap',
  fallback: ['Helvetica Neue', 'Arial', 'sans-serif'],
})
const cooperMedium = localFont({
  src: '../fonts/CooperHewitt-Medium.woff2',
  variable: '--font-cooper-medium',
  weight: '500',
  display: 'swap',
  preload: false,
  fallback: ['Helvetica Neue', 'Arial', 'sans-serif'],
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: 'Ensual | A Top 1% Growth Agency in India and the UAE', template: '%s | Ensual' },
  description: SITE.description,
  applicationName: 'Ensual',
  icons: { icon: '/favicon.svg', apple: '/apple-touch-icon.png' },
  formatDetection: { telephone: false },
}

export const viewport: Viewport = {
  themeColor: '#1a120d',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={`${bagnard.variable} ${cooper.variable} ${cooperMedium.variable}`} suppressHydrationWarning>
      <head>
        {/* Google tag (GTM-MTC5PP9S) */}
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-MTC5PP9S" />
        <script
          dangerouslySetInnerHTML={{
            __html: "window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date());",
          }}
        />
        {/* Enables scroll reveals before first paint. Without JS, all content stays visible. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <JsonLd data={ORG_LD} />
        <JsonLd data={WEBSITE_LD} />
        <ToneProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </ToneProvider>
        <RevealObserver />
      </body>
    </html>
  )
}
