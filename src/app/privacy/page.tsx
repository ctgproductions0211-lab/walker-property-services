import type { Metadata } from 'next'
import Footer from '@/components/Footer'
import SiteHeader from '@/components/SiteHeader'
import { BUSINESS } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Privacy Policy | Walker Property Services',
  description: 'How Walker Property Services collects, uses, and protects information submitted through this website, including our use of Google Analytics.',
  alternates: { canonical: '/privacy' },
}

const UPDATED = 'December 11, 2026'

const SECTIONS: { h: string; p: string[] }[] = [
  {
    h: 'Information you give us',
    p: [
      'When you request a quote we collect what you enter in the form: your name, phone number and/or email address, the property address, an optional company name, a description of the job, and any photos you upload. We use this only to review your request, prepare a quote, contact you about the job, and keep records of the work.',
    ],
  },
  {
    h: 'Website analytics',
    p: [
      'We use Google Analytics 4, loaded through Google Tag Manager, to understand how visitors find and use this website — for example, which pages are viewed, which ad or campaign brought a visit, and whether a quote request was completed. Google Analytics uses cookies and similar technologies and receives information such as your device type, browser, approximate location derived from your IP address, and the pages you visit.',
      'We do not send your name, email address, phone number, property address, job description, photos, or job tracking code to Google Analytics. Pages that could reveal a tracking code are reported in a generic form.',
      'You can learn how Google uses this data at policies.google.com/technologies/partner-sites and opt out of Google Analytics with the browser add-on at tools.google.com/dlpage/gaoptout. Browsers that send a Global Privacy Control signal are treated as opting out of advertising uses of this data.',
    ],
  },
  {
    h: 'Service providers',
    p: [
      'We use trusted providers to host this website, store job requests and photos, send email notifications, and — when enabled — generate an initial estimate from your photos and description. These providers process information on our behalf and only as needed to provide those services.',
    ],
  },
  {
    h: 'Sharing',
    p: [
      'We do not sell your personal information. We share it only with the providers described above, when required by law, or to protect our rights and the safety of our crews and customers.',
    ],
  },
  {
    h: 'Retention and security',
    p: [
      'We keep job records for as long as needed to provide our services, maintain business and tax records, and resolve disputes. Access to submitted requests is limited to authorized staff.',
    ],
  },
  {
    h: 'Your choices',
    p: [
      `To ask what information we hold about you, or to have it corrected or deleted, email ${BUSINESS.email}. This website is not directed to children under 13.`,
    ],
  },
]

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#111111' }}>
      <SiteHeader />
      <main className="flex-1 max-w-3xl mx-auto w-full px-6 py-12">
        <h1 className="text-3xl font-bold mb-2" style={{ color: '#f0f0f0' }}>Privacy Policy</h1>
        <p className="text-sm mb-10" style={{ color: '#888888' }}>Last updated {UPDATED}</p>
        <div className="flex flex-col gap-8">
          {SECTIONS.map((s) => (
            <section key={s.h}>
              <h2 className="text-lg font-semibold mb-3" style={{ color: '#f0f0f0' }}>{s.h}</h2>
              {s.p.map((t) => (
                <p key={t.slice(0, 24)} className="text-sm leading-relaxed mb-3" style={{ color: '#a8a8a8' }}>{t}</p>
              ))}
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}
