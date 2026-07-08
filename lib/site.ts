/**
 * Central content + config for the Truscares marketing site.
 * Editable copy lives here so the page stays free of hard-coded strings.
 * Placeholders (e.g. WhatsApp number) are clearly marked for later wiring.
 */

// TODO: replace with the real WhatsApp business number when available.
export const CONTACT = {
  whatsappNumber: '+15344000483',
  email: 'hello@truscares.com',
  consultationHref: '/#consultation',
};

// Root-relative hrefs (leading "/") so the nav works from any route, not just
// the homepage - "/#treatments" scrolls the homepage section, "/faq" is a page.
export const NAV_LINKS = [
  { label: 'Treatments', href: '/treatments' },
  { label: 'How It Works', href: '/#how-it-works' },
  { label: 'Clinics', href: '/#clinics' },
  { label: 'Patient Journey', href: '/#journey' },
  { label: 'Why Turkey', href: '/why-turkey' },
  { label: 'FAQ', href: '/faq' },
];
