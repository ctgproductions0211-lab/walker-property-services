import Link from 'next/link'
import type { Metadata } from 'next'
import Footer from '@/components/Footer'
import SiteHeader from '@/components/SiteHeader'
import JsonLd from '@/components/JsonLd'
import BeforeAfter from '@/components/BeforeAfter'
import Reveal from '@/components/Reveal'
import Reviews from '@/components/Reviews'
import { WORK_PROJECTS } from '@/lib/work'
import { BUSINESS, breadcrumbJsonLd, pageJsonLd } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Our Work: Before & After Cleanouts | Walker Property Services',
  description: 'Real before-and-after photos of junk removal, cleanouts, shed demolition, and construction debris removal by Walker Property Services, plus verified reviews.',
  alternates: { canonical: '/our-work' },
}

const GREEN = '#5f7d1f'
const GREEN_TEXT = '#9cc23a'

export default function OurWorkPage() {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#111111' }}>
      <SiteHeader />
      <JsonLd data={pageJsonLd([breadcrumbJsonLd([{ name: 'Our Work', path: '/our-work' }])])} />

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 py-10 sm:py-14">
        <Reveal>
          <div className="max-w-3xl mb-10">
            <div className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase mb-4" style={{ background: 'rgba(107,140,35,0.15)', color: GREEN_TEXT, border: '1px solid rgba(107,140,35,0.3)' }}>
              Our Work
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold mb-4 leading-tight" style={{ color: '#f5f5f5' }}>
              Real jobs. <span style={{ color: GREEN_TEXT }}>Real before &amp; afters.</span>
            </h1>
            <p className="text-base sm:text-lg leading-relaxed" style={{ color: '#a8a8a8' }}>
              Drag each slider to see the difference. These are actual Walker Property Services jobs — porches, driveways,
              courtyards, carports, and sheds cleared in a single visit.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {WORK_PROJECTS.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 120}>
              <article>
                <BeforeAfter before={p.before} after={p.after} alt={p.title} priority={i < 3} />
                <div className="mt-3">
                  <p className="text-[11px] uppercase tracking-widest font-semibold mb-1" style={{ color: GREEN_TEXT }}>{p.service}</p>
                  <h2 className="font-semibold mb-1" style={{ color: '#f0f0f0' }}>{p.title}</h2>
                  <p className="text-sm leading-relaxed" style={{ color: '#a0a0a0' }}>{p.summary}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <section className="mb-16">
          <Reveal>
            <h2 className="text-2xl sm:text-3xl font-bold mb-6" style={{ color: '#f0f0f0' }}>What customers say</h2>
          </Reveal>
          <Reviews />
        </section>

        <Reveal>
          <section className="rounded-3xl p-8 sm:p-12 text-center" style={{ background: 'linear-gradient(135deg, rgba(107,140,35,0.25), rgba(107,140,35,0.06))', border: '1px solid rgba(107,140,35,0.35)' }}>
            <h2 className="text-2xl sm:text-3xl font-bold mb-3" style={{ color: '#f5f5f5' }}>Want your space to look like the “after”?</h2>
            <p className="mb-7" style={{ color: '#b0b0b0' }}>Send photos for a free quote, or call us directly.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/submit" className="px-8 py-4 rounded-xl font-semibold hover:brightness-110" style={{ background: GREEN, color: '#fff' }}>Get a Free Quote</Link>
              <a href={BUSINESS.phoneHref} className="px-8 py-4 rounded-xl font-semibold border hover:bg-white/5" style={{ color: '#f0f0f0', borderColor: 'rgba(255,255,255,0.25)' }}>
                {`Call ${BUSINESS.phone}`}
              </a>
            </div>
          </section>
        </Reveal>
      </main>

      <Footer />
    </div>
  )
}
