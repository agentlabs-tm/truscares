import { DEFAULT_MESSAGE } from '../config/whatsapp';
import { CONTACT } from '../site';

const WA_BASE = 'https://wa.me';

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
  source: WhatsappSource;
  message?: string;
}

const sanitizeNumber = (raw: string): string => raw.replace(/\D/g, '');

export const buildWhatsappLink = (message: string = DEFAULT_MESSAGE): string => {
  const number = sanitizeNumber(CONTACT.whatsappNumber);
  const text = encodeURIComponent(message);
  return `${WA_BASE}/${number}?text=${text}`;
};

const trackWhatsappClick = (source: WhatsappSource): void => {
  // eslint-disable-next-line no-console
  console.log('[whatsapp] click', source);
};

export const openWhatsapp = ({ source, message }: OpenWhatsappOptions): void => {
  trackWhatsappClick(source);
  window.open(buildWhatsappLink(message), '_blank', 'noopener,noreferrer');
};
