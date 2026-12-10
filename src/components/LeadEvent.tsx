'use client'

import { useEffect } from 'react'

// Tells Google Tag Manager a quote request was submitted (once per confirmation page view).
export default function LeadEvent({ customerType }: { customerType?: string }) {
  useEffect(() => {
    const w = window as unknown as { dataLayer?: object[] }
    w.dataLayer = w.dataLayer || []
    w.dataLayer.push({ event: 'generate_lead', form: 'request_a_job', customer_type: customerType ?? 'unknown' })
  }, [customerType])
  return null
}
