'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BUSINESS } from '@/lib/seo'

const HIDDEN_ON = ['/submit', '/confirmation']

export default function MobileQuoteBar() {
  const pathname = usePathname()
  if (HIDDEN_ON.some((p) => pathname.startsWith(p))) return null

  return (
    <div
      data-analytics-location="mobile_bar"
      className="sm:hidden fixed bottom-0 inset-x-0 z-40 px-4 pt-3 border-t border-white/10 backdrop-blur"
      style={{ background: 'rgba(13,13,13,0.92)', paddingBottom: 'max(12px, env(safe-area-inset-bottom))' }}
    >
      <div className="flex gap-2">
        <Link
          href="/submit"
          className="flex-1 text-center py-3 rounded-xl font-semibold text-sm"
          style={{ background: '#5f7d1f', color: '#fff' }}
        >
          Get a Free Quote
        </Link>
        <a
          href={BUSINESS.phoneHref}
          className="call-pulse flex items-center gap-1.5 px-4 py-3 rounded-xl font-semibold text-sm border"
          style={{ color: '#e0e0e0', borderColor: '#3a4a1c' }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9cc23a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
          </svg>
          Call
        </a>
      </div>
    </div>
  )
}
