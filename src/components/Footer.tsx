import Link from 'next/link'
import MobileQuoteBar from '@/components/MobileQuoteBar'
import { SERVICE_CATEGORIES } from '@/lib/services'
import { AUDIENCE_LINKS } from '@/lib/audiences'
import { BUSINESS } from '@/lib/seo'

const POPULAR_AREAS = [
  { name: 'Northeast Philadelphia', slug: 'northeast-philadelphia' },
  { name: 'Center City', slug: 'center-city' },
  { name: 'South Philadelphia', slug: 'south-philadelphia' },
  { name: 'Fishtown', slug: 'fishtown' },
  { name: 'Upper Darby', slug: 'upper-darby' },
  { name: 'Cherry Hill, NJ', slug: 'cherry-hill' },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 pt-8 pb-28 sm:pb-8">
      <div className="max-w-5xl mx-auto flex flex-col items-center gap-4">

        {/* Contact & social */}
        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
          <a
            href={BUSINESS.phoneHref}
            className="flex items-center gap-2 text-sm font-semibold transition-opacity hover:opacity-80"
            style={{ color: '#9cc23a' }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
            </svg>
            {BUSINESS.phone}
          </a>
          <a
            href="mailto:Edward@walkerpropservices.com"
            className="flex items-center gap-2 text-sm transition-opacity hover:opacity-70"
            style={{ color: '#888888' }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
            Edward@walkerpropservices.com
          </a>
          <a
            href="https://www.instagram.com/walker_a.n.d/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm transition-opacity hover:opacity-70"
            style={{ color: '#888888' }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
            @walker_a.n.d
          </a>
        </div>

        {/* Service and area links */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl text-center sm:text-left mb-2">
          <div>
            <p className="text-xs uppercase tracking-widest font-semibold mb-2" style={{ color: '#a0a0a0' }}>Who We Serve</p>
            <ul className="flex flex-col gap-1">
              {AUDIENCE_LINKS.map((a) => (
                <li key={a.href}>
                  <Link href={a.href} className="text-xs hover:underline" style={{ color: '#888888' }}>{a.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest font-semibold mb-2" style={{ color: '#a0a0a0' }}>Services</p>
            <ul className="flex flex-col gap-1">
              {SERVICE_CATEGORIES.map((c) => (
                <li key={c.slug}>
                  <Link href={`/services/${c.slug}`} className="text-xs hover:underline" style={{ color: '#888888' }}>{c.title}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest font-semibold mb-2" style={{ color: '#a0a0a0' }}>Popular Areas</p>
            <ul className="flex flex-col gap-1">
              {POPULAR_AREAS.map((a) => (
                <li key={a.slug}>
                  <Link href={`/locations/${a.slug}`} className="text-xs hover:underline" style={{ color: '#888888' }}>{`Junk Removal ${a.name}`}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Site links */}
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
          <Link href="/services"  className="text-xs hover:underline" style={{ color: '#888888' }}>Services</Link>
          <Link href="/about"     className="text-xs hover:underline" style={{ color: '#888888' }}>About</Link>
          <Link href="/locations" className="text-xs hover:underline" style={{ color: '#888888' }}>Locations</Link>
          <Link href="/our-work"  className="text-xs hover:underline" style={{ color: '#888888' }}>Our Work</Link>
          <Link href="/faq"       className="text-xs hover:underline" style={{ color: '#888888' }}>FAQ</Link>
          <Link href="/track"     className="text-xs hover:underline" style={{ color: '#888888' }}>Track a Job</Link>
          <Link href="/submit"    className="text-xs hover:underline" style={{ color: '#888888' }}>Request a Quote</Link>
          <a href={`mailto:${BUSINESS.email}?subject=${encodeURIComponent('Vendor / partnership inquiry')}`} className="text-xs hover:underline" style={{ color: '#888888' }}>Vendors &amp; Partners</a>
          <Link href="/privacy"   className="text-xs hover:underline" style={{ color: '#888888' }}>Privacy</Link>
          <a href="/dashboard/login" className="text-xs hover:underline" style={{ color: '#888888' }}>Staff Login</a>
        </div>

        <p className="text-xs text-center max-w-lg" style={{ color: '#888888' }}>
          Walker Property Services proudly serves Philadelphia and the Main Line, with extended service throughout the Pennsylvania, New Jersey, and Delaware tri-state area.
        </p>

        <p className="text-xs" style={{ color: '#888888' }}>
          {`© ${new Date().getFullYear()} Walker Property Services · Philadelphia & Tri-State Area`}
        </p>
      </div>
      <MobileQuoteBar />
    </footer>
  )
}
