/**
 * WhatsApp Click-to-Chat configuration (Phase 1: wa.me, no backend required).
 *
 * This is the single source of truth for the WhatsApp destination and message
 * copy. Phase 2 (WhatsApp Business / Meta Cloud API, CRM, lead tracking) only
 * needs to change the transport in `utils/whatsapp.ts` - no component edits.
 */

/** Official WhatsApp brand greens - used only for WhatsApp-specific affordances. */
export const WHATSAPP_GREEN = '#25D366';
export const WHATSAPP_GREEN_HOVER = '#1EBE5B';

/** Default enquiry message when no context-specific message is supplied. */
export const DEFAULT_MESSAGE = [
  'Hello Truscares,',
  '',
  'I would like to receive a free consultation.',
  '',
  'Thank you.',
].join('\n');

/** Builds a contextual enquiry message for a specific treatment. */
export const treatmentMessage = (treatment: string): string =>
  [
    'Hello Truscares,',
    '',
    `I am interested in ${treatment}.`,
    '',
    'Could you provide more information?',
  ].join('\n');
