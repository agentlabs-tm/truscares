import type { Metadata } from 'next';

/**
 * Single source of truth for site-wide SEO constants and a helper to build
 * per-page metadata (canonical + Open Graph + Twitter) consistently.
 */

export const SITE_URL = 'https://truscares.com';
export const SITE_NAME = 'Truscares';

export const DEFAULT_TITLE = 'Truscares - Your Health Care Partner';

export const DEFAULT_DESCRIPTION =
  'Truscares helps international patients connect with trusted clinics in Turkey for dental care, orthodontics, hair restoration, checkups, surgeries, and personalized treatment journeys.';

export const SITE_KEYWORDS = [
  'medical tourism Turkey',
  'healthcare in Turkey',
  'dental treatment Turkey',
  'hair transplant Turkey',
  'orthodontics Turkey',
  'Turkey clinics for international patients',
  'full health checkup Turkey',
  'medical travel Turkey',
];

/** Social share image (~1.9:1 branded lifestyle image). */
export const OG_IMAGE = '/content-img/SocialShare-OGImage.png';
export const OG_IMAGE_WIDTH = 1731;
export const OG_IMAGE_HEIGHT = 909;

interface PageMetaInput {
  title: string;
  description: string;
  /** Route path beginning with "/" - used for canonical + OG url. */
  path: string;
  keywords?: string[];
}

/**
 * Builds a complete, canonicalized Metadata object for a page.
 * `title` is passed as the absolute title (bypasses the layout template).
 */
export function pageMetadata({ title, description, path, keywords }: PageMetaInput): Metadata {
  const url = path === '/' ? SITE_URL : `${SITE_URL}${path}`;
  return {
    title: { absolute: title },
    description,
    keywords: keywords ?? SITE_KEYWORDS,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      url,
      siteName: SITE_NAME,
      title,
      description,
      images: [{ url: OG_IMAGE, width: OG_IMAGE_WIDTH, height: OG_IMAGE_HEIGHT, alt: SITE_NAME }],
      locale: 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [OG_IMAGE],
    },
  };
}
