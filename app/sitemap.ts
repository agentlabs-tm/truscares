import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/seo'
import { SERVICES } from '@/lib/services'

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  // Homepage + hub/info pages + one page per service. Keep in sync with the
  // routes that actually exist so the sitemap never lists a 404.
  const paths = [
    '/',
    '/treatments',
    '/why-turkey',
    '/faq',
    ...SERVICES.map((s) => s.path),
  ]
  const legalPaths = ['/privacy', '/terms']

  const content = paths.map((path) => ({
    url: path === '/' ? SITE_URL : `${SITE_URL}${path}`,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: path === '/' ? 1 : 0.8,
  }))

  const legal = legalPaths.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency: 'yearly' as const,
    priority: 0.3,
  }))

  return [...content, ...legal]
}
