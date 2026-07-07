/**
 * Canonical FAQ content - consumed by the FAQ component (visible, indexable
 * accordion) AND by the FAQPage JSON-LD builder, so the structured data always
 * matches the on-page text (a Google rich-result requirement).
 *
 * Answers are intentionally conservative: Truscares is a coordination/guidance
 * platform, not a clinic. No medical guarantees, no invented claims.
 */
export interface Faq {
  q: string;
  a: string;
}

export const FAQS: Faq[] = [
  {
    q: 'Is Truscares a clinic?',
    a: 'No. Truscares is a healthcare coordination and patient guidance platform. We help international patients understand their options and connect with trusted, carefully selected clinics in Turkey. Diagnosis and treatment are provided by the licensed medical professionals at the clinic.',
  },
  {
    q: 'How does Truscares help international patients?',
    a: 'We guide you from the first question to aftercare: understanding your goals, sharing initial guidance on your options, matching you with suitable clinics in Turkey, helping you review a proposed treatment plan, coordinating travel logistics, and staying in touch for follow-up once you are back home.',
  },
  {
    q: 'Can I get an estimate before traveling to Turkey?',
    a: 'In most cases, yes. After you share your goals and any documents or photos, the matched clinic can prepare a treatment estimate so you understand the proposed plan, timeline, and approximate cost before you commit to traveling.',
  },
  {
    q: 'Which treatments can Truscares help with?',
    a: 'We help with dental and smile design, orthodontics, hair restoration, full health checkups, planned surgical treatments, and a range of aesthetic and wellness care. If you are unsure where to begin, a free consultation helps you find the right direction.',
  },
  {
    q: 'Do I choose the clinic myself?',
    a: 'Yes. We match you with suitable clinics from our network based on your needs and preferences, but the final choice is always yours. Our role is to inform your decision, not to make it for you.',
  },
  {
    q: 'Does Truscares provide medical advice?',
    a: 'Truscares provides general guidance and helps you connect with clinics. Medical advice, diagnosis, and treatment decisions are made by licensed healthcare professionals at the clinic, and do not replace an in-person assessment.',
  },
  {
    q: 'What happens after treatment?',
    a: 'You receive recovery instructions from your clinic and continued follow-up support from Truscares. We help you stay connected with your provider for long-term care guidance once you have returned home.',
  },
];
