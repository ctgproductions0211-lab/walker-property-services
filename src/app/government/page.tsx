import type { Metadata } from 'next'
import AudiencePage from '@/components/AudiencePage'
import { AUDIENCE_PAGES } from '@/lib/audiences'

const data = AUDIENCE_PAGES.government

export const metadata: Metadata = {
  title: data.title,
  description: data.description,
  alternates: { canonical: data.path },
}

export default function Page() {
  return <AudiencePage data={data} />
}
