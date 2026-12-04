import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import type { ReactNode } from 'react'
import '../styles/global.css'
import { Header } from '../components/layout/Header'
import { Footer } from '../components/layout/Footer'
import { ToneProvider } from '../components/layout/tone'
import { RevealObserver } from '../components/ui/RevealObserver'
import { DisableContextMenu } from '../components/ui/DisableContextMenu'
import { JsonLd, ORG_LD, WEBSITE_LD } from '../lib/seo'
import { SITE } from '../data/site'
import { WebMcpTools } from '../components/seo/WebMcpTools'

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
        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-MTC5PP9S');`,
          }}
        />
        {/* Enables scroll reveals before first paint. Without JS, all content stays visible. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-MTC5PP9S"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
            title="Google Tag Manager"
          />
        </noscript>
        <JsonLd data={ORG_LD} />
        <JsonLd data={WEBSITE_LD} />
        <WebMcpTools />
        <ToneProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </ToneProvider>
        <RevealObserver />
        <DisableContextMenu />
      </body>
    </html>
  )
}
