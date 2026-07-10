import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';
import { SERVICES } from '@/lib/services';

export const dynamic = 'force-static';

// Trailing slashes to match next.config `trailingSlash: true` and the page
// canonicals, so the sitemap lists the final URLs rather than ones that redirect.
const url = (path: string) => `${SITE_URL}${path === '/' ? '/' : `${path}/`}`;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const services: MetadataRoute.Sitemap = SERVICES.map((s) => ({
    url: url(s.path),
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [
    { url: url('/'), lastModified, changeFrequency: 'weekly', priority: 1 },
    { url: url('/treatments'), lastModified, changeFrequency: 'weekly', priority: 0.9 },
    ...services,
    { url: url('/why-turkey'), lastModified, changeFrequency: 'monthly', priority: 0.7 },
    { url: url('/faq'), lastModified, changeFrequency: 'monthly', priority: 0.6 },
    { url: url('/privacy'), lastModified, changeFrequency: 'yearly', priority: 0.2 },
    { url: url('/terms'), lastModified, changeFrequency: 'yearly', priority: 0.2 },
    { url: url('/accessibility'), lastModified, changeFrequency: 'yearly', priority: 0.2 },
  ];
}
