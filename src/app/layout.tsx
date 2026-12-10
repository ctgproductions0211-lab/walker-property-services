import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import Script from 'next/script'
import './globals.css'
import { getSiteUrl } from '@/lib/site-url'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })

const GTM_ID = 'GTM-WJMMCPHZ'

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: 'Walker Property Services | Philadelphia Junk Removal, Cleanouts & Demolition',
  description:
    'Junk removal, property cleanouts, demolition, and dumpster rentals in Philadelphia, Northeast Philadelphia, and the PA/NJ/DE tri-state area. Free estimates.',
  applicationName: 'Walker Property Services',
  openGraph: {
    type: 'website',
    siteName: 'Walker Property Services',
    locale: 'en_US',
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={geist.variable}>
      <body className="min-h-screen flex flex-col">
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
        <noscript>
          <style>{'.reveal{opacity:1!important;transform:none!important}'}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: 'Walker Property Services',
              url: getSiteUrl(),
              publisher: { '@id': `${getSiteUrl()}/#business` },
            }),
          }}
        />
        {children}
      </body>
    </html>
  )
}
