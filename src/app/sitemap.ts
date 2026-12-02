import type { MetadataRoute } from 'next'
import { getSiteUrl } from '@/lib/site-url'
import { ALL_LOCATIONS } from '@/lib/locations'
import { SERVICE_CATEGORIES } from '@/lib/services'

const BASE_URL = getSiteUrl()

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE_URL,                         priority: 1.0, changeFrequency: 'monthly' },
    { url: `${BASE_URL}/services`,           priority: 0.9, changeFrequency: 'monthly' },
    { url: `${BASE_URL}/locations`,          priority: 0.9, changeFrequency: 'monthly' },
    { url: `${BASE_URL}/submit`,             priority: 0.8, changeFrequency: 'monthly' },
    { url: `${BASE_URL}/property-managers`,  priority: 0.8, changeFrequency: 'monthly' },
    { url: `${BASE_URL}/developers`,         priority: 0.8, changeFrequency: 'monthly' },
    { url: `${BASE_URL}/our-work`,           priority: 0.8, changeFrequency: 'weekly'  },
    { url: `${BASE_URL}/homeowners`,         priority: 0.8, changeFrequency: 'monthly' },
    { url: `${BASE_URL}/commercial`,         priority: 0.8, changeFrequency: 'monthly' },
    { url: `${BASE_URL}/government`,         priority: 0.7, changeFrequency: 'monthly' },
    { url: `${BASE_URL}/realtors`,           priority: 0.8, changeFrequency: 'monthly' },
    { url: `${BASE_URL}/about`,              priority: 0.7, changeFrequency: 'monthly' },
    { url: `${BASE_URL}/faq`,               priority: 0.7, changeFrequency: 'monthly' },
  ]

  const servicePages: MetadataRoute.Sitemap = SERVICE_CATEGORIES.map(category => ({
    url: `${BASE_URL}/services/${category.slug}`,
    priority: 0.8,
    changeFrequency: 'monthly',
  }))

  const locationPages: MetadataRoute.Sitemap = ALL_LOCATIONS.map(location => ({
    url: `${BASE_URL}/locations/${location.slug}`,
    priority: location.slug === 'northeast-philadelphia' ? 0.9 : 0.7,
    changeFrequency: 'monthly',
  }))

  return [...staticPages, ...servicePages, ...locationPages].map(entry => ({ ...entry, lastModified }))
}
