export const WHATSAPP_GREEN = '#25D366';
export const WHATSAPP_GREEN_HOVER = '#1EBE5B';

export const DEFAULT_MESSAGE = [
  'Hello Truscares,',
  '',
  'I would like to receive a free consultation.',
  '',
  'Thank you.',
].join('\n');

export const treatmentMessage = (treatment: string): string =>
  [
    'Hello Truscares,',
    '',
    `I am interested in ${treatment}.`,
    '',
    'Could you provide more information?',
  ].join('\n');
