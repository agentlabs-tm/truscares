import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { Inter } from 'next/font/google'
import './globals.css'
import ThemeRegistry from './ThemeRegistry'
import JsonLd from '@/components/JsonLd'
import {
  organizationSchema,
  medicalBusinessSchema,
  websiteSchema,
} from '@/lib/schema'
import {
  DEFAULT_TITLE,
  DEFAULT_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_NAME,
  SITE_URL,
  OG_IMAGE,
  OG_IMAGE_WIDTH,
  OG_IMAGE_HEIGHT,
} from '@/lib/seo'

// Load Inter as a variable font (no fixed weight list) so the theme's
// intermediate weights (550, 650, 750) render exactly instead of snapping to
// the nearest static instance. One variable file replaces four subset files.
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const THEME_INIT =`(function(){try{var k='truscares-color-mode',m=localStorage.getItem(k);if(m!=='light'&&m!=='dark'){m=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.style.colorScheme=m;}catch(e){}})();`

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: DEFAULT_TITLE, template: '%s | Truscares' },
  description: DEFAULT_DESCRIPTION,
  keywords: SITE_KEYWORDS,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: 'health',
  alternates: { canonical: '/' },
  formatDetection: { telephone: false, email: false, address: false },
  icons: {
    icon: [
      { url: '/PNG/favicon/truscares-icon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/PNG/favicon/truscares-icon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [{ url: '/PNG/icon/truscares-icon-180x180.png', sizes: '180x180' }],
  },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    locale: 'en_US',
    images: [{ url: OG_IMAGE, width: OG_IMAGE_WIDTH, height: OG_IMAGE_HEIGHT, alt: SITE_NAME }],
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#20125B' },
    { media: '(prefers-color-scheme: dark)', color: '#080A14' },
  ],
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
        <JsonLd
          data={[organizationSchema(), medicalBusinessSchema(), websiteSchema()]}
        />
        <ThemeRegistry>
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          {children}
        </ThemeRegistry>
      </body>
    </html>
  )
}
