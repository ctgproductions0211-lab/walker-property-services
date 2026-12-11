# Walker Property Services — GA4 tracking

Site code pushes events to the Google Tag Manager `dataLayer` (container `GTM-WJMMCPHZ`).
GTM forwards them to Google Analytics 4. Code lives in `src/lib/analytics.ts`,
`src/components/Analytics.tsx`, `src/components/LeadEvent.tsx`, and the quote form.

## Events

| Event (GA4 name) | When it fires | Parameters |
|---|---|---|
| `page_view` (dataLayer `virtual_page_view`) | Once per page, including client-side navigation | `page_location`, `page_title`, `page_referrer` (all redacted), `page_type`, `service_category` |
| `generate_lead` | Confirmation page, after a successful quote request from this browser, once per request | `form_name`, `lead_segment` (`residential`/`commercial`/`unknown`), `customer_type`, `job_type`, `service_selection`, `service_category`, `has_photos`, `submission_status` (`saved`/`queued`) |
| `commercial_inquiry` | Same moment as `generate_lead`, only when `lead_segment = commercial` | same as `generate_lead` |
| `form_start` | First interaction with the quote form | `form_name`, `lead_segment`, `customer_type`, `service_category` |
| `form_submit` | Successful submission (same moment as `generate_lead`) | same as `generate_lead` |
| `form_error` | Server rejected the submission | `form_name`, `error_type` |
| `phone_click` | Click on the business phone number (never a customer's) | `link_location` (`header`/`footer`/`mobile_bar`/`body`), `page_type`, `service_category`, `link_type` |
| `email_click` | Click on the business email address | as above + `inquiry_type` (`general`/`vendor_partnership`/`rfq`) |
| `quote_cta_click` | Click on any "Get a quote" link to `/submit` | `cta_location`, `page_type`, `service_category`, `cta_customer_type` |
| `service_page_view` | View of a `/services/<category>` page | `service_category`, `page_type` |
| `service_page_engaged` | 50% scroll or 30 s visible on a service page, once per view | `service_category`, `engagement_trigger` |

`lead_segment`: `homeowner` → residential; property manager, developer, commercial,
government, realtor → commercial; blank → unknown.

## Privacy rules built into the code

- Only allow-listed parameter names are sent; values must be short enum tokens. Anything
  that looks like an email address or phone number is dropped.
- Nothing typed into the form (name, email, phone, address, company, notes, photos) is sent.
- The job tracking code is removed: `/confirmation?code=…` is reported as `/confirmation`,
  `/track/AB12CD` as `/track/[code]`, and its page title is replaced. Only UTM/click-ID and
  `type` query parameters are kept in `page_location`.
- `/dashboard` (staff portal) never loads GTM. Staff Login links do a full page load so a
  GTM instance from the public site is not carried into the portal.
- A browser that signs in to the dashboard is flagged as internal and stops loading GTM on
  the public site. `?wps_analytics=test` re-enables it for that tab (for GTM Preview /
  DebugView); `?wps_analytics=reset` clears the flag.
- Google Consent Mode v2 defaults: denied in the EEA, UK, and Switzerland (no banner);
  granted elsewhere. A Global Privacy Control signal denies the advertising storage types.

## GTM setup (one time)

1. GTM → Admin → Import Container → choose `gtm-container-wps-ga4.json` → new workspace →
   **Merge** → **Rename conflicting tags, triggers and variables**.
2. Open variable **Const - GA4 Measurement ID** and replace `G-XXXXXXXXXX` with the
   Measurement ID from GA4 → Admin → Data streams → web stream.
3. **Pause or delete any older GA4 / Google tag that sends page views** (for example one on
   "All Pages" or "History Change"), and any existing tag that forwards the `generate_lead`
   custom event. Otherwise page views and leads are double-counted and the raw URL (with
   tracking codes) is sent.
   Order: merge and deploy the site change first, then publish this container the same day.
4. Confirm **GA4 - Google tag** fires on *Initialization - All Pages*.
5. Preview, then Submit/Publish.

The import was generated, not exported from a live container; if GTM rejects it, build
the same three tags by hand: a Google tag (send_page_view=false, page_location/title/referrer
from the DLVs) on Initialization; the same Google tag with `update=true` and no trigger;
and one GA4 Event tag with event name `{{LT - GA4 event name}}`, all DLV parameters, the
custom-event regex trigger, and the update tag as its setup tag.

## GA4 setup (one time)

1. Admin → Data streams → web stream → Enhanced measurement → turn **off** *Page views →
   Page changes based on browser history events* and *Form interactions*. Turning off
   *Scrolls* is also recommended (service-page engagement is tracked by the site).
2. Admin → Events → mark **generate_lead** as a key event. Optionally also
   `commercial_inquiry`. Do not mark `form_submit` (it duplicates `generate_lead`).
3. Admin → Custom definitions → create event-scoped custom dimensions for: `lead_segment`,
   `customer_type`, `job_type`, `service_selection`, `service_category`, `form_name`,
   `submission_status`, `inquiry_type`, `link_location`, `cta_location`,
   `cta_customer_type`, `page_type`, `engagement_trigger`.
4. Admin → Data streams → Configure tag settings → Define internal traffic → add the office
   IP (covers staff phones/laptops that never sign in to the dashboard). Then Admin → Data
   filters → Internal traffic → set to **Active** after checking it in Testing.
5. Admin → Data retention → 14 months.
6. Admin → Data collection → leave Google signals off unless you run remarketing.

## Testing

- Local: `npm run build && npx next start -p 3100`, then
  `npm i --no-save playwright && node scripts/analytics-smoke-test.mjs` (dataLayer checks).
- Live: GTM Preview on https://walkerpropservices.com/?wps_analytics=test, then GA4 →
  Admin → DebugView. Walk: home → a service page (scroll) → click phone, email → Get a
  quote → fill form → submit. Expect the events above, one `page_view` per page, and no
  personal data or tracking code in any parameter. Check GA4 Realtime for the same events.
