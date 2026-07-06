/**
 * WhatsApp link + action helpers.
 *
 * Every WhatsApp interaction in the app funnels through `openWhatsapp`, giving
 * us one place to (a) build the destination and (b) fire analytics. Phase 2 can
 * swap `buildWhatsappLink` (Business API, deep links) and enrich
 * `trackWhatsappClick` (GA4 / Meta Pixel / CRM) without touching any component.
 */
import { DEFAULT_MESSAGE } from '../config/whatsapp';
import { CONTACT } from '../site';

const WA_BASE = 'https://wa.me';

/** Known click origins for analytics — extensible without breaking callers. */
export type WhatsappSource =
  | 'hero'
  | 'navbar'
  | 'floating'
  | 'sticky'
  | 'final-cta'
  | 'faq'
  | 'footer'
  | `treatment-${string}`
  | (string & {});

export interface OpenWhatsappOptions {
  /** Where the click originated — logged for conversion analytics. */
  source: WhatsappSource;
  /** Optional context-specific message; falls back to DEFAULT_MESSAGE. */
  message?: string;
}

const sanitizeNumber = (raw: string): string => raw.replace(/\D/g, '');

/**
 * Builds an official WhatsApp Click-to-Chat URL:
 * `https://wa.me/<number>?text=<url-encoded-message>`
 */
export const buildWhatsappLink = (message: string = DEFAULT_MESSAGE): string => {
  const number = sanitizeNumber(CONTACT.whatsappNumber);
  const text = encodeURIComponent(message);
  return `${WA_BASE}/${number}?text=${text}`;
};

/**
 * Analytics seam. Phase 2: forward to GA4 (`gtag`), Meta Pixel (`fbq`),
 * a `dataLayer` push, or a CRM lead endpoint here.
 */
const trackWhatsappClick = (source: WhatsappSource): void => {
  // eslint-disable-next-line no-console
  console.log('[whatsapp] click', source);
};

/**
 * The single, reusable WhatsApp action: track the source, then open the chat
 * in a new tab. User-initiated only — never call this automatically.
 */
export const openWhatsapp = ({ source, message }: OpenWhatsappOptions): void => {
  trackWhatsappClick(source);
  window.open(buildWhatsappLink(message), '_blank', 'noopener,noreferrer');
};
