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

  return paths.map((path) => ({
    url: path === '/' ? SITE_URL : `${SITE_URL}${path}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: path === '/' ? 1 : 0.8,
  }))
}
