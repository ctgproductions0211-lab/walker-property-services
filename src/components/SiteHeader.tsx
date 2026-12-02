'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { AUDIENCE_LINKS } from '@/lib/audiences'
import { BUSINESS } from '@/lib/seo'

const NAV = [
  { href: '/services',          label: 'Services' },
  { href: '/our-work',          label: 'Our Work' },
  { href: '/locations',         label: 'Service Areas' },
  { href: '/about',             label: 'About' },
  { href: '/faq',               label: 'FAQ' },
  { href: '/track',             label: 'Track a Job' },
]

export default function SiteHeader() {
  const pathname = usePathname()
  const menuRef = useRef<HTMLDetailsElement>(null)
  const serveRef = useRef<HTMLDetailsElement>(null)

  useEffect(() => {
    if (menuRef.current) menuRef.current.open = false
    if (serveRef.current) serveRef.current.open = false
  }, [pathname])

  const servingActive = AUDIENCE_LINKS.some((a) => pathname === a.href)

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 backdrop-blur" style={{ background: 'rgba(13,13,13,0.85)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-2.5 min-w-0">
          <Image src="/logo.jpg" alt="" aria-hidden={true} width={40} height={40} priority style={{ objectFit: 'contain', flexShrink: 0, mixBlendMode: 'screen' }} />
          <span className="font-semibold tracking-wide truncate text-sm sm:text-base" style={{ color: '#f0f0f0' }}>
            Walker Property Services
          </span>
        </Link>

        <nav className="hidden xl:flex items-center gap-5" aria-label="Main">
          <details ref={serveRef} className="relative">
            <summary
              className="list-none cursor-pointer text-sm flex items-center gap-1 hover:text-white [&::-webkit-details-marker]:hidden"
              style={{ color: servingActive ? '#9cc23a' : '#a0a0a0' }}
            >
              Who We Serve
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
            </summary>
            <div className="absolute left-0 mt-3 w-80 rounded-xl p-2 shadow-2xl" style={{ background: '#161616', border: '1px solid #2e2e2e' }}>
              {AUDIENCE_LINKS.map((a) => (
                <Link key={a.href} href={a.href} className="block px-3 py-2.5 rounded-lg hover:bg-white/5">
                  <span className="block text-sm font-medium" style={{ color: pathname === a.href ? '#9cc23a' : '#f0f0f0' }}>{a.label}</span>
                  <span className="block text-xs mt-0.5" style={{ color: '#8a8a8a' }}>{a.short}</span>
                </Link>
              ))}
            </div>
          </details>
          {NAV.filter((n) => n.href !== '/faq').map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={isActive(href) ? 'page' : undefined}
              className="text-sm transition-colors hover:text-white"
              style={{ color: isActive(href) ? '#9cc23a' : '#a0a0a0' }}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 flex-shrink-0">
          <Link
            href="/dashboard/login"
            className="hidden xl:block text-sm px-3 py-2 rounded-lg border transition-colors hover:bg-white/5"
            style={{ color: '#c8c8c8', borderColor: '#2e2e2e' }}
          >
            Staff Login
          </Link>
          <a
            href={BUSINESS.phoneHref}
            aria-label={`Call ${BUSINESS.phone}`}
            className="flex items-center gap-2 text-sm px-2.5 py-2 rounded-lg border transition-colors hover:bg-white/5 whitespace-nowrap"
            style={{ color: '#f0f0f0', borderColor: '#2e2e2e' }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9cc23a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
            </svg>
            <span className="hidden 2xl:inline">{BUSINESS.phone}</span>
          </a>
          <Link
            href="/submit"
            className="text-sm px-4 py-2 rounded-lg font-semibold transition-all hover:brightness-110 whitespace-nowrap"
            style={{ background: '#5f7d1f', color: '#fff' }}
          >
            Free Quote
          </Link>
          <details ref={menuRef} className="xl:hidden relative">
            <summary
              className="list-none cursor-pointer p-2 rounded-lg border [&::-webkit-details-marker]:hidden"
              style={{ borderColor: '#2e2e2e', color: '#f0f0f0' }}
              aria-label="Open menu"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </summary>
            <div className="absolute right-0 mt-2 w-64 max-h-[75vh] overflow-y-auto rounded-xl p-2 shadow-2xl" style={{ background: '#161616', border: '1px solid #2e2e2e' }}>
              <Link href="/" className="block px-3 py-2.5 rounded-lg text-sm hover:bg-white/5" style={{ color: pathname === '/' ? '#9cc23a' : '#e0e0e0' }}>
                Home
              </Link>
              <p className="px-3 pt-2 pb-1 text-[10px] uppercase tracking-widest font-semibold" style={{ color: '#7a7a7a' }}>Who We Serve</p>
              {AUDIENCE_LINKS.map((a) => (
                <Link key={a.href} href={a.href} className="block px-3 py-2 rounded-lg text-sm hover:bg-white/5" style={{ color: pathname === a.href ? '#9cc23a' : '#e0e0e0' }}>
                  {a.label}
                </Link>
              ))}
              <div className="my-1 border-t" style={{ borderColor: '#2e2e2e' }} />
              {NAV.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="block px-3 py-2.5 rounded-lg text-sm hover:bg-white/5"
                  style={{ color: isActive(href) ? '#9cc23a' : '#e0e0e0' }}
                >
                  {label}
                </Link>
              ))}
              <div className="my-1 border-t" style={{ borderColor: '#2e2e2e' }} />
              <Link href="/dashboard/login" className="block px-3 py-2.5 rounded-lg text-sm hover:bg-white/5" style={{ color: '#888888' }}>
                Staff Login
              </Link>
            </div>
          </details>
        </div>
      </div>
    </header>
  )
}
