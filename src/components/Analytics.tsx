'use client'

import { useEffect, useRef } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'
import {
  GTM_ID, analyticsEnabled, applyAnalyticsOverride, captureUtm, dataLayer, isBusinessEmailHref,
  isBusinessPhoneHref, isPortalPath, mailtoInquiryType, pageType, redactReferrer, redactTitle,
  redactUrl, rememberServiceCategory, serviceCategoryFromPath, setPageContext, track,
} from '@/lib/analytics'

// Visitors in these regions see no consent banner, so analytics and ads storage
// stay denied for them by default (Google Consent Mode v2).
const CONSENT_REQUIRED_REGIONS = [
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV',
  'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'IS', 'LI', 'NO', 'GB', 'CH',
]

// Consent commands must be pushed as an `arguments` object, the way gtag.js does it.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function gtag(..._args: unknown[]) {
  // eslint-disable-next-line prefer-rest-params
  dataLayer().push(arguments)
}

let gtmLoaded = false

function loadGtm() {
  if (gtmLoaded) return
  gtmLoaded = true
  const gpc = (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true
  gtag('consent', 'default', {
    ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied',
    region: CONSENT_REQUIRED_REGIONS,
  })
  gtag('consent', 'default', {
    analytics_storage: 'granted',
    // Global Privacy Control = opt out of ad sharing; measurement still runs.
    ad_storage: gpc ? 'denied' : 'granted',
    ad_user_data: gpc ? 'denied' : 'granted',
    ad_personalization: gpc ? 'denied' : 'granted',
  })
  dataLayer().push({ 'gtm.start': Date.now(), event: 'gtm.js' })
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`
  document.head.appendChild(s)
}

function linkLocation(el: Element): string {
  const marked = el.closest('[data-analytics-location]')
  if (marked) return marked.getAttribute('data-analytics-location') || 'body'
  if (el.closest('header')) return 'header'
  if (el.closest('footer')) return 'footer'
  return 'body'
}

/**
 * Loads Google Tag Manager on public pages only, sends one redacted page view per
 * route change, and reports business phone/email clicks, quote-button clicks and
 * service-page engagement.
 */
export default function Analytics() {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const search = searchParams.toString()
  const lastLocation = useRef<string>('')

  // Page view on every route change (including the first load).
  useEffect(() => {
    const qs = search ? `?${search}` : ''
    applyAnalyticsOverride(qs)
    if (isPortalPath(pathname) || !analyticsEnabled(pathname)) return
    captureUtm(qs)

    const location = redactUrl(window.location.href)
    const referrer = lastLocation.current || redactReferrer(document.referrer)
    lastLocation.current = location
    const type = pageType(pathname)
    const category = serviceCategoryFromPath(pathname)

    // Wait a tick so the new page's <title> is in place.
    const t = setTimeout(() => {
      const context = {
        page_location: location,
        page_path: new URL(location).pathname,
        page_title: redactTitle(pathname, document.title),
        page_referrer: referrer,
        page_type: type,
      }
      // On first load: redacted page context, then consent defaults and gtm.js, all
      // queued before GTM starts so the Google tag never sees the raw URL.
      if (!gtmLoaded) setPageContext(context)
      loadGtm()
      track('virtual_page_view', { ...context, service_category: category })
      if (category) {
        rememberServiceCategory(category)
        track('service_page_view', { service_category: category, page_type: type })
      }
    }, 0)
    return () => clearTimeout(t)
  }, [pathname, search])

  // Service-page engagement: 50% scroll or 30 seconds on the page, once per view.
  useEffect(() => {
    const category = serviceCategoryFromPath(pathname)
    if (!category || !analyticsEnabled(pathname)) return
    let done = false
    const fire = (trigger: string) => {
      if (done) return
      done = true
      track('service_page_engaged', { service_category: category, engagement_trigger: trigger })
      cleanup()
    }
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (max > 0 && window.scrollY / max >= 0.5) fire('scroll_50')
    }
    const timer = setTimeout(() => { if (document.visibilityState === 'visible') fire('time_30s') }, 30_000)
    window.addEventListener('scroll', onScroll, { passive: true })
    function cleanup() {
      clearTimeout(timer)
      window.removeEventListener('scroll', onScroll)
    }
    return cleanup
  }, [pathname])

  // Click tracking (one listener for the whole site).
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const a = (e.target as Element | null)?.closest?.('a')
      const href = a?.getAttribute('href')
      if (!a || !href) return
      const path = window.location.pathname
      if (!analyticsEnabled(path)) return
      const base = { link_location: linkLocation(a), page_type: pageType(path), service_category: serviceCategoryFromPath(path) }
      if (isBusinessPhoneHref(href)) {
        track('phone_click', { ...base, link_type: 'tel' })
      } else if (isBusinessEmailHref(href)) {
        track('email_click', { ...base, link_type: 'mailto', inquiry_type: mailtoInquiryType(href) })
      } else if (href === '/submit' || href.startsWith('/submit?')) {
        const type = new URLSearchParams(href.split('?')[1] ?? '').get('type') ?? undefined
        track('quote_cta_click', { cta_location: base.link_location, page_type: base.page_type, service_category: base.service_category, cta_customer_type: type })
      }
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])

  return null
}
