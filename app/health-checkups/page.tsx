import type { Metadata } from 'next'
import ServicePage from '@/components/ServicePage'
import { getService } from '@/lib/services'
import { pageMetadata } from '@/lib/seo'

const service = getService('/health-checkups')!

export const metadata: Metadata = pageMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: service.path,
  keywords: service.keywords,
})

export default function Page() {
  return <ServicePage service={service} />
}
