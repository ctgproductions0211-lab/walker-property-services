import Link from 'next/link'
import Footer from '@/components/Footer'
import SiteHeader from '@/components/SiteHeader'
import JsonLd from '@/components/JsonLd'
import Reveal from '@/components/Reveal'
import { getSiteUrl } from '@/lib/site-url'
import { BUSINESS, breadcrumbJsonLd, pageJsonLd } from '@/lib/seo'
import { AUDIENCE_LINKS, CUSTOMER_TYPE_LABELS } from '@/lib/audiences'
import type { AudiencePageData } from '@/lib/audiences'

const GREEN = '#5f7d1f'
const GREEN_TEXT = '#9cc23a'
const CARD = { background: '#1a1a1a', border: '1px solid #2a2a2a' }

export const CLIENT_PROMISES = [
  { title: 'A tracking code for every job', desc: 'Check status anytime online — received, quoted, scheduled, in progress, complete.' },
  { title: 'Before & after photos', desc: 'Documentation you can share with owners, sellers, or your records.' },
  { title: 'One invoice', desc: 'Cleanout, haul-away, and paint handled by one vendor on one bill.' },
  { title: 'Free quotes from photos', desc: 'Send pictures and the address — no site visit needed to get started.' },
]

export default function AudiencePage({ data }: { data: AudiencePageData }) {
  const siteUrl = getSiteUrl()
  const quoteHref = `/submit?type=${data.type}`
  const others = AUDIENCE_LINKS.filter((a) => a.type !== data.type)

  const jsonLd = pageJsonLd([
    breadcrumbJsonLd([{ name: data.eyebrow, path: data.path }]),
    {
      '@type': 'Service',
      name: data.title.split(' | ')[0],
      description: data.description,
      audience: { '@type': 'Audience', audienceType: CUSTOMER_TYPE_LABELS[data.type] },
      provider: { '@id': `${siteUrl}/#business`, '@type': 'HomeAndConstructionBusiness', name: 'Walker Property Services' },
      areaServed: 'Philadelphia and the tri-state area',
      url: `${siteUrl}${data.path}`,
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: data.eyebrow,
        itemListElement: data.services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.label } })),
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: data.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ])

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#111111' }}>
      <SiteHeader />
      <JsonLd data={jsonLd} />

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 py-10 sm:py-14">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm mb-6" style={{ color: '#a0a0a0' }}>
          <Link href="/" className="hover:underline" style={{ color: GREEN_TEXT }}>Home</Link>
          <span aria-hidden="true">/</span>
          <span>Who We Serve</span>
          <span aria-hidden="true">/</span>
          <span>{data.eyebrow}</span>
        </nav>

        <section className="mb-12 max-w-3xl">
          <div className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase mb-4" style={{ background: 'rgba(107,140,35,0.15)', color: GREEN_TEXT, border: '1px solid rgba(107,140,35,0.3)' }}>
            {data.eyebrow}
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold mb-4 leading-tight" style={{ color: '#f0f0f0' }}>
            {data.heading}{' '}<span style={{ color: GREEN_TEXT }}>{data.headingAccent}</span>
          </h1>
          <p className="text-base sm:text-lg leading-relaxed mb-7" style={{ color: '#a8a8a8' }}>{data.intro}</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href={quoteHref} className="px-7 py-3.5 rounded-xl font-semibold text-center hover:brightness-110" style={{ background: GREEN, color: '#fff' }}>
              {data.type === 'government' || data.type === 'commercial' ? 'Send an Inquiry' : 'Get a Free Quote'}
            </Link>
            <a href={BUSINESS.phoneHref} className="px-7 py-3.5 rounded-xl font-semibold text-center border hover:bg-white/5" style={{ color: '#f0f0f0', borderColor: '#333' }}>
              {`Call ${BUSINESS.phone}`}
            </a>
          </div>
        </section>

        <Reveal><section className="rounded-2xl p-6 mb-12" style={CARD}>
          <h2 className="text-xs uppercase tracking-widest font-semibold mb-4" style={{ color: '#a0a0a0' }}>Sound familiar?</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {data.pains.map((p) => (
              <li key={p} className="flex items-start gap-3 text-sm" style={{ color: '#c8c8c8' }}>
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: '#fca5a5' }} aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
          <p className="text-sm mt-5 font-medium" style={{ color: '#f0f0f0' }}>
            Walker Property Services handles it as one coordinated job. One call. One invoice. One vendor.
          </p>
        </section></Reveal>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6" style={{ color: '#f0f0f0' }}>What we do</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {data.services.map((s, i) => (
              <Reveal key={s.label} delay={(i % 3) * 100}>
                <div className="h-full rounded-2xl p-5" style={CARD}>
                  <h3 className="font-semibold mb-1.5" style={{ color: GREEN_TEXT }}>{s.label}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: '#a8a8a8' }}>{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
          {data.note && <p className="text-xs mt-4" style={{ color: '#8a8a8a' }}>{data.note}</p>}
        </section>

        {data.extra && (
          <section className="rounded-2xl p-6 sm:p-8 mb-12 grid grid-cols-1 md:grid-cols-2 gap-6" style={{ background: 'rgba(107,140,35,0.08)', border: '1px solid rgba(107,140,35,0.3)' }}>
            <div>
              <h2 className="text-xl font-bold mb-3" style={{ color: '#f0f0f0' }}>{data.extra.heading}</h2>
              <p className="text-sm leading-relaxed" style={{ color: '#b8b8b8' }}>{data.extra.body}</p>
            </div>
            <ul className="flex flex-col gap-2.5">
              {data.extra.bullets.map((b) => (
                <li key={b} className="flex items-center gap-3 text-sm" style={{ color: '#e0e0e0' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={GREEN_TEXT} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-shrink-0"><polyline points="20 6 9 17 4 12" /></svg>
                  {b}
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6" style={{ color: '#f0f0f0' }}>What every client gets</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CLIENT_PROMISES.map((c, i) => (
              <Reveal key={c.title} delay={i * 90}>
                <div className="h-full rounded-2xl p-5" style={CARD}>
                  <h3 className="font-semibold mb-1.5 text-sm" style={{ color: '#f0f0f0' }}>{c.title}</h3>
                  <p className="text-xs leading-relaxed" style={{ color: '#a0a0a0' }}>{c.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-5" style={{ color: '#f0f0f0' }}>Questions</h2>
          <div className="flex flex-col gap-3">
            {data.faqs.map((f) => (
              <details key={f.q} className="rounded-xl px-5 py-4 group" style={CARD}>
                <summary className="cursor-pointer font-medium text-sm list-none flex justify-between gap-4" style={{ color: '#f0f0f0' }}>
                  {f.q}
                  <span className="transition-transform group-open:rotate-45" style={{ color: GREEN_TEXT }} aria-hidden="true">+</span>
                </summary>
                <p className="text-sm leading-relaxed mt-3" style={{ color: '#a8a8a8' }}>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="rounded-2xl p-8 text-center mb-12" style={{ background: 'linear-gradient(135deg, rgba(107,140,35,0.22), rgba(107,140,35,0.05))', border: '1px solid rgba(107,140,35,0.35)' }}>
          <h2 className="text-2xl sm:text-3xl font-bold mb-2" style={{ color: '#f5f5f5' }}>Tell us about the property</h2>
          <p className="mb-6 text-sm" style={{ color: '#b0b0b0' }}>Address, a short description, and photos — your quote is free.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href={quoteHref} className="px-8 py-4 rounded-xl font-semibold hover:brightness-110" style={{ background: GREEN, color: '#fff' }}>
              {data.type === 'government' || data.type === 'commercial' ? 'Send an Inquiry' : 'Request a Free Quote'}
            </Link>
            <a href={BUSINESS.phoneHref} className="px-8 py-4 rounded-xl font-semibold border hover:bg-white/5" style={{ color: '#f0f0f0', borderColor: 'rgba(255,255,255,0.25)' }}>
              {`Call ${BUSINESS.phone}`}
            </a>
          </div>
        </section>

        <section>
          <h2 className="text-xs uppercase tracking-widest font-semibold mb-4" style={{ color: '#a0a0a0' }}>Also serving</h2>
          <div className="flex flex-wrap gap-2">
            {others.map((a) => (
              <Link key={a.href} href={a.href} className="text-sm px-3.5 py-2 rounded-lg hover:bg-white/5" style={{ ...CARD, color: '#d0d0d0' }}>
                {a.label}
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
