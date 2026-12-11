// Usage: npm run build && npx next start -p 3100, then: npm i --no-save playwright && node scripts/analytics-smoke-test.mjs
// Needs a Chromium; set CHROME_PATH to use an installed Chrome. Checks the dataLayer only (GTM requests are blocked).
import { chromium } from 'playwright'
const B = process.env.BASE_URL || 'http://localhost:3100'
const results = []
const ok = (name, cond, info='') => { results.push(`${cond ? 'PASS' : 'FAIL'}  ${name}${info ? '  — ' + info : ''}`) }
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {})
const ctx = await browser.newContext()
await ctx.route('**/*googletagmanager.com/**', r => r.abort())
const page = await ctx.newPage()
const dl = () => page.evaluate(() => (window.dataLayer || []).map(e => (e && typeof e === 'object' && !Array.isArray(e) && !('0' in e)) ? e : { args: Array.from(e) }))
const events = async (name) => (await dl()).filter(e => e.event === name)
const wait = (ms) => page.waitForTimeout(ms)

// 1-2 landing with UTM + junk param
await page.goto(`${B}/?utm_source=google&utm_medium=cpc&utm_campaign=winter_test&email=jane@example.com&code=ABC123`)
await wait(800)
let d = await dl()
const consent = d.filter(e => e.args && e.args[0] === 'consent')
ok('consent defaults queued (EEA denied + default)', consent.length === 2 && JSON.stringify(consent[0]).includes('"DE"'))
ok('gtm.js start event queued once', d.filter(e => e.event === 'gtm.js').length === 1)
let pv = await events('virtual_page_view')
ok('one page view on landing', pv.length === 1, pv.length + '')
ok('page_location keeps UTM, drops other params', pv[0]?.page_location === `${B}/?utm_source=google&utm_medium=cpc&utm_campaign=winter_test`, pv[0]?.page_location)
ok('consent + gtm.js precede first page view', d.findIndex(e => e.event === 'gtm.js') < d.findIndex(e => e.event === 'virtual_page_view') && d.findIndex(e => e.args) < d.findIndex(e => e.event === 'gtm.js'))
ok('redacted page context is first in dataLayer (before GTM starts)', !d[0].event && d[0].page_location === `${B}/?utm_source=google&utm_medium=cpc&utm_campaign=winter_test`, JSON.stringify(d[0]))
ok('GTM script injected once', (await page.locator('script[src*="gtm.js?id=GTM-WJMMCPHZ"]').count()) === 1)

// 3 client nav to a service page
const svcLink = page.locator('a[href^="/services/"]').first()
const svcHref = await svcLink.getAttribute('href')
await svcLink.click(); await page.waitForURL(`**${svcHref}`); await wait(800)
pv = await events('virtual_page_view')
ok('client navigation adds exactly one page view', pv.length === 2, pv.length + '')
ok('SPA page_referrer = previous redacted page', pv[1]?.page_referrer?.startsWith(`${B}/?utm_source=google`), pv[1]?.page_referrer)
let sv = await events('service_page_view')
ok('service_page_view with category', sv.length === 1 && sv[0].service_category === svcHref.split('/')[2], JSON.stringify(sv[0]))
await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight)); await wait(500)
let se = await events('service_page_engaged')
ok('service_page_engaged on 50% scroll (once)', se.length === 1 && se[0].engagement_trigger === 'scroll_50', JSON.stringify(se))
await page.evaluate(() => window.scrollTo(0, 0)); await page.evaluate(() => window.scrollTo(0, 99999)); await wait(300)
ok('service_page_engaged not repeated', (await events('service_page_engaged')).length === 1)

// 4 contact clicks (prevent navigation)
await page.evaluate(() => document.addEventListener('click', e => { const a = e.target.closest('a'); if (a && /^(tel|mailto):/.test(a.getAttribute('href'))) e.preventDefault() }))
await page.locator('footer a[href^="tel:"]').first().click()
await page.locator('header a[href^="tel:"]').first().click({ force: true }).catch(() => {})
let pc = await events('phone_click')
ok('phone_click from footer', pc.some(e => e.link_location === 'footer' && e.link_type === 'tel'), JSON.stringify(pc))
ok('phone_click carries no phone number', !JSON.stringify(pc).includes('267'))
await page.locator('footer a[href="mailto:Edward@walkerpropservices.com"]').first().click()
await page.locator('footer a[href*="Vendor"]').first().click()
let ec = await events('email_click')
ok('email_click general + vendor_partnership', ec.some(e => e.inquiry_type === 'general') && ec.some(e => e.inquiry_type === 'vendor_partnership'), JSON.stringify(ec))
ok('email_click carries no address', !JSON.stringify(ec).toLowerCase().includes('edward'))

// 5 quote CTA → form
const cta = page.locator('main a[href="/submit"]').first()
await cta.click(); await page.waitForURL('**/submit'); await wait(800)
let qc = await events('quote_cta_click')
ok('quote_cta_click with service context', qc.length >= 1 && qc[0].page_type === 'service_category' && qc[0].service_category, JSON.stringify(qc))
await page.selectOption('#customer_type', 'property_manager')
await page.fill('#customer_name', 'Jane Testcustomer')
await page.fill('#customer_email', 'jane.test@example.com')
await page.fill('#customer_phone', '(215) 555-0199')
await page.fill('#property_address', '1234 Testing St, Philadelphia, PA 19103')
await page.selectOption('#job_type', 'cleanout')
await page.fill('#customer_notes', 'Call me at 215-555-0199, gate code 4455')
let fs = await events('form_start')
ok('form_start fires once', fs.length === 1, JSON.stringify(fs))
ok('UTM from landing page available to the form', await page.evaluate(() => sessionStorage.getItem('wps_utm_last')) === JSON.stringify({ utm_source: 'google', utm_medium: 'cpc', utm_campaign: 'winter_test' }))
ok('form_start reads the selected customer type', fs[0]?.customer_type === 'property_manager' && fs[0]?.lead_segment === 'commercial')
await page.click('button[type=submit]')
// Local run has no Supabase/Resend, so the server rejects the request: expect form_error.
await page.waitForFunction(() => (window.dataLayer || []).some(e => e.event === 'form_error'), null, { timeout: 60000 }).catch(() => {})
ok('form_error on server rejection', (await events('form_error')).length === 1)
const pending = await page.evaluate(() => JSON.parse(sessionStorage.getItem('wps_pending_lead') || 'null'))
ok('pending lead saved on submit (options only)', pending?.customer_type === 'property_manager' && pending?.job_type === 'cleanout' && !JSON.stringify(pending).includes('Jane'), JSON.stringify(pending))
ok('no generate_lead on failed submit', (await events('generate_lead')).length === 0)
// Simulate the server's success redirect with a client-side navigation, as Next does.
const code = 'TST9Q2'
await page.evaluate((c) => { const a = document.createElement('a'); a.href = `/confirmation?code=${c}&queued=1`; a.id = 'fake'; document.body.appendChild(a) }, code)
await page.evaluate(() => window.next?.router?.push(document.getElementById('fake').getAttribute('href')))
await page.waitForURL('**/confirmation**'); await wait(1500)
let gl = await events('generate_lead')
ok('generate_lead fires once', gl.length === 1, JSON.stringify(gl))
ok('generate_lead commercial segment + params', gl[0]?.lead_segment === 'commercial' && gl[0]?.customer_type === 'property_manager' && gl[0]?.job_type === 'cleanout' && gl[0]?.form_name === 'quote_request' && gl[0]?.submission_status === 'queued', JSON.stringify(gl[0]))
ok('commercial_inquiry fires', (await events('commercial_inquiry')).length === 1)
ok('form_submit fires', (await events('form_submit')).length === 1)
pv = await events('virtual_page_view')
const confPv = pv[pv.length - 1]
ok('confirmation page_location strips tracking code', confPv?.page_location === `${B}/confirmation`, confPv?.page_location)
d = await dl()
const all = JSON.stringify(d)
for (const pii of ['Jane', 'jane.test', '555', '0199', 'Testing St', '19103', '4455', code]) ok(`no PII/code in dataLayer: ${pii}`, !all.includes(pii))
ok('page view precedes generate_lead', d.findIndex(e => e.event === 'virtual_page_view' && e.page_path === '/confirmation') < d.findIndex(e => e.event === 'generate_lead'))
// homeowner path → residential, no commercial_inquiry
await page.evaluate(() => sessionStorage.setItem('wps_pending_lead', JSON.stringify({ form_name: 'quote_request', customer_type: 'homeowner', job_type: 'cleanout', service_selection: '', has_photos: false, ts: Date.now() })))
await page.evaluate(() => window.next?.router?.push('/confirmation?code=HOM111'))
await page.waitForURL('**HOM111**'); await wait(1500)
gl = await events('generate_lead')
ok('residential lead segment', gl.length === 2 && gl[1].lead_segment === 'residential' && (await events('commercial_inquiry')).length === 1, JSON.stringify(gl[1]))
// stale params do not leak: phone click on /about after a service page
await page.evaluate(() => window.next?.router?.push('/about')); await page.waitForURL('**/about'); await wait(800)
await page.evaluate(() => document.addEventListener('click', e => { const a = e.target.closest('a'); if (a && /^(tel|mailto):/.test(a.getAttribute('href'))) e.preventDefault() }))
await page.locator('footer a[href^="tel:"]').first().click()
pc = await events('phone_click')
const last = pc[pc.length - 1]
ok('event params reset between pushes', 'service_category' in last && last.service_category === undefined && last.page_type === 'about', JSON.stringify(Object.keys(last)))
// 6 reload confirmation → no second lead
await page.reload(); await wait(1200)
ok('reload does not resend generate_lead', (await events('generate_lead')).length === 0)
// 7 track page
await page.goto(`${B}/track/ZZ99YY`); await wait(800)
pv = await events('virtual_page_view')
ok('track page path redacted', pv[0]?.page_location === `${B}/track/[code]` && !JSON.stringify(pv).includes('ZZ99YY'), JSON.stringify(pv[0]))

// 8 dashboard never loads GTM
const p2 = await ctx.newPage()
await p2.goto(`${B}/dashboard/login`); await p2.waitForTimeout(800)
ok('no GTM / dataLayer on staff portal', (await p2.evaluate(() => (window.dataLayer || []).length)) === 0 && (await p2.locator('script[src*="googletagmanager"]').count()) === 0)
// 9 internal browser exclusion
const c2 = await browser.newContext(); await c2.route('**/*googletagmanager.com/**', r => r.abort())
const p3 = await c2.newPage()
await p3.goto(`${B}/about`); await p3.evaluate(() => localStorage.setItem('wps_internal', '1'))
await p3.goto(`${B}/faq`); await p3.waitForTimeout(800)
ok('staff browser: no events, no GTM', (await p3.evaluate(() => (window.dataLayer || []).length)) === 0 && (await p3.locator('script[src*="googletagmanager"]').count()) === 0)
await p3.goto(`${B}/faq?wps_analytics=test`); await p3.waitForTimeout(800)
ok('staff browser test override re-enables', (await p3.evaluate(() => (window.dataLayer || []).filter(e => e.event === 'virtual_page_view').length)) === 1)
// staff login link is a full page load
await page.goto(`${B}/`); await wait(500)
ok('Staff Login links are plain anchors', (await page.locator('a[href="/dashboard/login"]').count()) >= 2)

console.log(results.join('\n'))
console.log(`\n${results.filter(r => r.startsWith('PASS')).length}/${results.length} passed`)
await browser.close()
