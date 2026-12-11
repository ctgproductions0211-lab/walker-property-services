// Client-side analytics helpers. Every event goes to the Google Tag Manager dataLayer;
// GTM forwards it to Google Analytics 4 (see docs/analytics/ for the container setup).
//
// Privacy rule: nothing a visitor types (name, email, phone, address, notes, company)
// and no job tracking code is ever sent. Parameters are limited to an allow-list of
// keys, and each value must be a short enum-like token.

import { BUSINESS } from '@/lib/seo'
import type { CustomerType } from '@/lib/audiences'

export const GTM_ID = 'GTM-WJMMCPHZ'

type Primitive = string | number | boolean
export type AnalyticsParams = Record<string, Primitive | null | undefined>

// Only these parameter names may leave the browser.
const ALLOWED_PARAMS = new Set([
  'page_location', 'page_path', 'page_title', 'page_referrer', 'page_type',
  'form_name', 'lead_segment', 'customer_type', 'job_type', 'service_selection',
  'service_category', 'has_photos', 'submission_status', 'inquiry_type',
  'link_location', 'link_type', 'cta_location', 'cta_customer_type',
  'engagement_trigger', 'error_type',
])

// Parameters that legitimately carry a (redacted) URL or page title.
const URL_PARAMS = new Set(['page_location', 'page_path', 'page_referrer', 'page_title'])

const EMAIL_RE = /[^\s@]+@[^\s@]+\.[^\s@]+/
const PHONE_RE = /\d[\d\s().-]{6,}\d/

/** Drops any parameter that is not allow-listed or that looks like personal data. */
export function sanitizeParams(params: AnalyticsParams): Record<string, Primitive> {
  const out: Record<string, Primitive> = {}
  for (const [key, raw] of Object.entries(params)) {
    if (!ALLOWED_PARAMS.has(key) || raw === null || raw === undefined || raw === '') continue
    if (typeof raw !== 'string') { out[key] = raw; continue }
    if (EMAIL_RE.test(raw)) continue
    if (URL_PARAMS.has(key)) { out[key] = raw.slice(0, 500); continue }
    // Enum-like tokens only: letters, digits, underscore, hyphen.
    if (!/^[\w-]{1,60}$/.test(raw) || PHONE_RE.test(raw)) continue
    out[key] = raw
  }
  return out
}

type DataLayerWindow = Window & { dataLayer?: unknown[] }

export function dataLayer(): unknown[] {
  const w = window as DataLayerWindow
  w.dataLayer = w.dataLayer || []
  return w.dataLayer
}

/** Pushes one event to the dataLayer. Silently does nothing where analytics is off. */
export function track(event: string, params: AnalyticsParams = {}) {
  if (typeof window === 'undefined' || !analyticsEnabled(window.location.pathname)) return
  dataLayer().push({ event, ...CLEARED_EVENT_PARAMS, ...sanitizeParams(params) })
}

// GTM's data layer remembers every key ever pushed. Resetting the event-specific keys
// on each push stops, say, a service page's service_category leaking into a later
// phone click on another page. Page context keys are deliberately kept.
const CLEARED_EVENT_PARAMS: Record<string, undefined> = Object.fromEntries(
  [...ALLOWED_PARAMS].filter((k) => !URL_PARAMS.has(k) && k !== 'page_type').map((k) => [k, undefined])
)

/** Sets the (redacted) page context without an event, e.g. before GTM first loads. */
export function setPageContext(params: AnalyticsParams) {
  if (typeof window === 'undefined' || !analyticsEnabled(window.location.pathname)) return
  dataLayer().push(sanitizeParams(params))
}

// ── Where analytics runs ──────────────────────────────────────────────────────

const INTERNAL_KEY = 'wps_internal'
const TEST_KEY = 'wps_analytics_test'

/** Staff portal pages never load or send analytics. */
export function isPortalPath(pathname: string) {
  return pathname === '/dashboard' || pathname.startsWith('/dashboard/')
}

/** Called from the signed-in staff dashboard: excludes this browser from analytics. */
export function markInternalBrowser() {
  try { localStorage.setItem(INTERNAL_KEY, '1') } catch { /* storage blocked */ }
}

/**
 * `?wps_analytics=test` turns analytics back on for this tab (for GTM Preview / DebugView
 * from a staff browser); `?wps_analytics=off` turns it off; `?wps_analytics=reset`
 * clears the staff flag on this browser.
 */
export function applyAnalyticsOverride(search: string) {
  try {
    const mode = new URLSearchParams(search).get('wps_analytics')
    if (mode === 'test') sessionStorage.setItem(TEST_KEY, '1')
    if (mode === 'off') sessionStorage.removeItem(TEST_KEY)
    if (mode === 'reset') { localStorage.removeItem(INTERNAL_KEY); sessionStorage.removeItem(TEST_KEY) }
  } catch { /* storage blocked */ }
}

export function isTestSession() {
  try { return sessionStorage.getItem(TEST_KEY) === '1' } catch { return false }
}

export function isInternalBrowser() {
  try { return localStorage.getItem(INTERNAL_KEY) === '1' } catch { return false }
}

export function analyticsEnabled(pathname: string) {
  if (isPortalPath(pathname)) return false
  if (isTestSession()) return true
  return !isInternalBrowser()
}

// ── Page context (redacted URLs) ──────────────────────────────────────────────

// Query parameters kept in page_location. Everything else (including the job
// tracking code on /confirmation) is dropped before it reaches Google.
const KEPT_QUERY_PARAMS = [
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'utm_id',
  'utm_source_platform', 'utm_creative_format', 'utm_marketing_tactic',
  'gclid', 'gbraid', 'wbraid', 'dclid', 'type',
]

/** /track/AB12CD → /track/[code]; other paths are unchanged. */
export function redactPath(pathname: string) {
  if (/^\/track\/[^/]+/.test(pathname)) return pathname.replace(/^\/track\/[^/]+/, '/track/[code]')
  return pathname
}

export function redactUrl(href: string): string {
  try {
    const url = new URL(href)
    const kept = new URLSearchParams()
    for (const key of KEPT_QUERY_PARAMS) {
      const v = url.searchParams.get(key)
      if (v) kept.set(key, v)
    }
    const qs = kept.toString()
    return `${url.origin}${redactPath(url.pathname)}${qs ? `?${qs}` : ''}`
  } catch {
    return ''
  }
}

/** Referrer, redacted the same way when it is one of our own pages. */
export function redactReferrer(referrer: string): string {
  if (!referrer) return ''
  try {
    const url = new URL(referrer)
    if (url.origin === window.location.origin) return redactUrl(referrer)
    return url.origin + '/' // external sites: origin only
  } catch {
    return ''
  }
}

/** Page titles that could carry a tracking code are replaced. */
export function redactTitle(pathname: string, title: string) {
  if (pathname.startsWith('/track/')) return 'Job Status | Walker Property Services'
  return title
}

const AUDIENCE_PATHS: Record<string, string> = {
  '/property-managers': 'audience_property_manager',
  '/developers': 'audience_developer',
  '/homeowners': 'audience_homeowner',
  '/commercial': 'audience_commercial',
  '/government': 'audience_government',
  '/realtors': 'audience_realtor',
}

export function pageType(pathname: string): string {
  if (pathname === '/') return 'home'
  if (AUDIENCE_PATHS[pathname]) return AUDIENCE_PATHS[pathname]
  if (pathname === '/services') return 'services_index'
  if (pathname.startsWith('/services/')) return 'service_category'
  if (pathname === '/locations') return 'locations_index'
  if (pathname.startsWith('/locations/')) return 'location'
  if (pathname === '/submit') return 'quote_form'
  if (pathname === '/confirmation') return 'quote_confirmation'
  if (pathname.startsWith('/track')) return 'job_tracking'
  if (pathname === '/our-work') return 'our_work'
  if (pathname === '/about') return 'about'
  if (pathname === '/faq') return 'faq'
  if (pathname === '/privacy') return 'privacy'
  return 'other'
}

export function serviceCategoryFromPath(pathname: string): string | undefined {
  const m = pathname.match(/^\/services\/([\w-]+)/)
  return m?.[1]
}

// ── Lead classification ───────────────────────────────────────────────────────

const RESIDENTIAL: string[] = ['homeowner'] satisfies CustomerType[]

/** residential | commercial | unknown (customer type left blank). */
export function leadSegment(customerType: string | null | undefined) {
  if (!customerType) return 'unknown'
  return RESIDENTIAL.includes(customerType) ? 'residential' : 'commercial'
}

// ── Contact links ─────────────────────────────────────────────────────────────

const BUSINESS_PHONE_DIGITS = BUSINESS.phoneHref.replace(/\D/g, '').replace(/^1/, '')
const BUSINESS_EMAIL = BUSINESS.email.toLowerCase()

/** True only for the business's own number, never a customer's. */
export function isBusinessPhoneHref(href: string) {
  if (!href.toLowerCase().startsWith('tel:')) return false
  return href.replace(/\D/g, '').replace(/^1/, '') === BUSINESS_PHONE_DIGITS
}

/** True only for the business's own address, never a customer's. */
export function isBusinessEmailHref(href: string) {
  if (!href.toLowerCase().startsWith('mailto:')) return false
  const addr = decodeURIComponent(href.slice(7).split('?')[0]).trim().toLowerCase()
  return addr === BUSINESS_EMAIL
}

/** Reads `?subject=` intent markers on business mailto links (e.g. vendor inquiries). */
export function mailtoInquiryType(href: string): string {
  const q = href.split('?')[1]
  const subject = q ? new URLSearchParams(q).get('subject')?.toLowerCase() ?? '' : ''
  if (subject.includes('vendor') || subject.includes('partner')) return 'vendor_partnership'
  if (subject.includes('rfq') || subject.includes('solicitation')) return 'rfq'
  return 'general'
}

// ── Attribution (UTM) persistence for the quote form ─────────────────────────

export const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign'] as const
type Utm = Partial<Record<(typeof UTM_KEYS)[number], string>>
const LAST_TOUCH_KEY = 'wps_utm_last'
const FIRST_TOUCH_KEY = 'wps_utm_first'
const FIRST_TOUCH_DAYS = 90

/** Saves UTM tags from the landing URL so the quote form can store them later. */
export function captureUtm(search: string) {
  const params = new URLSearchParams(search)
  const utm: Utm = {}
  for (const k of UTM_KEYS) {
    const v = params.get(k)?.trim()
    if (v) utm[k] = v.slice(0, 100)
  }
  if (!Object.keys(utm).length) return
  try {
    sessionStorage.setItem(LAST_TOUCH_KEY, JSON.stringify(utm))
    const first = localStorage.getItem(FIRST_TOUCH_KEY)
    const expired = first ? Date.now() - (JSON.parse(first).ts ?? 0) > FIRST_TOUCH_DAYS * 864e5 : true
    if (expired) localStorage.setItem(FIRST_TOUCH_KEY, JSON.stringify({ ...utm, ts: Date.now() }))
  } catch { /* storage blocked */ }
}

/** UTM tags for a lead: this URL first, then this visit's landing tags, then first touch. */
export function storedUtm(search: string): Utm {
  const fromUrl = new URLSearchParams(search)
  if (UTM_KEYS.some((k) => fromUrl.get(k))) {
    return Object.fromEntries(UTM_KEYS.map((k) => [k, fromUrl.get(k) ?? ''])) as Utm
  }
  for (const [store, key] of [['session', LAST_TOUCH_KEY], ['local', FIRST_TOUCH_KEY]] as const) {
    try {
      const raw = (store === 'session' ? sessionStorage : localStorage).getItem(key)
      if (raw) {
        const v = JSON.parse(raw)
        return { utm_source: v.utm_source, utm_medium: v.utm_medium, utm_campaign: v.utm_campaign }
      }
    } catch { /* ignore */ }
  }
  return {}
}

// ── Service-page context carried into the quote form ─────────────────────────

const LAST_SERVICE_KEY = 'wps_last_service'

export function rememberServiceCategory(slug: string) {
  try { sessionStorage.setItem(LAST_SERVICE_KEY, slug) } catch { /* ignore */ }
}

export function lastServiceCategory(): string | undefined {
  try { return sessionStorage.getItem(LAST_SERVICE_KEY) ?? undefined } catch { return undefined }
}

// ── Pending lead (set on submit, read on the confirmation page) ──────────────

const PENDING_LEAD_KEY = 'wps_pending_lead'
const SENT_LEADS_KEY = 'wps_sent_leads'

export interface PendingLead {
  form_name: string
  customer_type: string
  job_type: string
  service_selection: string
  service_category?: string
  has_photos: boolean
  ts: number
}

export function savePendingLead(lead: Omit<PendingLead, 'ts'>) {
  try { sessionStorage.setItem(PENDING_LEAD_KEY, JSON.stringify({ ...lead, ts: Date.now() })) } catch { /* ignore */ }
}

/** Returns the pending lead once (and only within 30 minutes of submitting). */
export function takePendingLead(): PendingLead | null {
  try {
    const raw = sessionStorage.getItem(PENDING_LEAD_KEY)
    sessionStorage.removeItem(PENDING_LEAD_KEY)
    if (!raw) return null
    const lead = JSON.parse(raw) as PendingLead
    return Date.now() - lead.ts < 30 * 60 * 1000 ? lead : null
  } catch {
    return null
  }
}

/**
 * Remembers (in this browser only) that a confirmation was already counted, so a
 * refresh or back-button visit never sends a second generate_lead.
 */
export function claimLeadOnce(code: string): boolean {
  try {
    const sent: string[] = JSON.parse(localStorage.getItem(SENT_LEADS_KEY) ?? '[]')
    if (sent.includes(code)) return false
    localStorage.setItem(SENT_LEADS_KEY, JSON.stringify([...sent, code].slice(-20)))
    return true
  } catch {
    return true
  }
}
