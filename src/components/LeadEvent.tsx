'use client'

import { useEffect } from 'react'
import { claimLeadOnce, leadSegment, takePendingLead, track } from '@/lib/analytics'

/**
 * Reports a successful quote request on the confirmation page.
 *
 * Fires only when this browser just submitted the form (a pending-lead note saved on
 * submit), and only once per tracking code, so refreshes, back-button visits and
 * opened links never count as new leads. The tracking code itself is never sent.
 */
export default function LeadEvent({ code, queued }: { code: string; queued: boolean }) {
  useEffect(() => {
    // Short delay so this page's page view is in the dataLayer first.
    const t = setTimeout(() => {
      const lead = takePendingLead()
      if (!lead || !claimLeadOnce(code)) return
      const segment = leadSegment(lead.customer_type)
      const params = {
        form_name: lead.form_name,
        lead_segment: segment,
        customer_type: lead.customer_type || 'not_specified',
        job_type: lead.job_type,
        service_selection: lead.service_selection || 'not_specified',
        service_category: lead.service_category,
        has_photos: lead.has_photos,
        submission_status: queued ? 'queued' : 'saved',
      }
      track('form_submit', params)
      track('generate_lead', params)
      if (segment === 'commercial') track('commercial_inquiry', params)
    }, 150)
    return () => clearTimeout(t)
  }, [code, queued])
  return null
}
