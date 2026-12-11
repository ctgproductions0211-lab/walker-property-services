'use client'

import { useEffect } from 'react'
import { markInternalBrowser } from '@/lib/analytics'

// Rendered only for signed-in staff: excludes this browser from public-site analytics
// (see src/lib/analytics.ts). Use ?wps_analytics=test on a public page to test tracking.
export default function MarkInternal() {
  useEffect(() => { markInternalBrowser() }, [])
  return null
}
