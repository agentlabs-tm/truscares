/**
 * JSON-LD structured data builders (schema.org).
 *
 * Rendered as <script type="application/ld+json"> in Server Components so the
 * markup is present in the initial HTML for crawlers. Claims are kept realistic:
 * Truscares is a medical-travel coordination business, not a clinic, and we do
 * not assert reviews, ratings, awards, or medical outcomes.
 */
import { SITE_NAME, SITE_URL, DEFAULT_DESCRIPTION, OG_IMAGE } from './seo'
import { CONTACT } from './site'
import { FAQS } from './faqs'
import { SERVICES, type ServiceContent } from './services'

const LOGO = `${SITE_URL}/PNG/icon/truscares-icon-512x512.png`
const sanitizePhone = (raw: string) => raw.replace(/[^\d+]/g, '')

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    logo: LOGO,
    description: DEFAULT_DESCRIPTION,
    email: CONTACT.email,
    areaServed: 'Worldwide',
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        telephone: sanitizePhone(CONTACT.whatsappNumber),
        email: CONTACT.email,
        availableLanguage: ['en'],
      },
    ],
  }
}

export function medicalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalBusiness',
    '@id': `${SITE_URL}/#medicalbusiness`,
    name: SITE_NAME,
    url: SITE_URL,
    logo: LOGO,
    image: `${SITE_URL}${OG_IMAGE}`,
    description:
      'Truscares is a medical-travel coordination and patient guidance service connecting international patients with trusted clinics in Turkey.',
    email: CONTACT.email,
    telephone: sanitizePhone(CONTACT.whatsappNumber),
    areaServed: ['United States', 'Europe', 'Worldwide'],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Istanbul',
      addressCountry: 'TR',
    },
    availableService: SERVICES.map((s) => ({
      '@type': 'MedicalProcedure',
      name: s.name,
    })),
  }
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    description: DEFAULT_DESCRIPTION,
    publisher: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en',
  }
}

export function faqPageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}

export function serviceSchema(service: ServiceContent) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.h1,
    serviceType: service.serviceType,
    url: `${SITE_URL}${service.path}`,
    description: service.metaDescription,
    areaServed: ['United States', 'Europe', 'Worldwide'],
    provider: { '@id': `${SITE_URL}/#organization` },
  }
}

/** Renders one or more JSON-LD objects. Usage: {jsonLd(organizationSchema())} */
export function jsonLdScript(data: object) {
  return {
    type: 'application/ld+json' as const,
    text: JSON.stringify(data),
  }
}
