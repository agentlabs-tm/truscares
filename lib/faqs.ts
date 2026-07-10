export interface Faq {
  q: string;
  a: string;
  /** Surfaced in the shorter homepage FAQ block. */
  featured?: boolean;
}

export interface FaqCategory {
  category: string;
  items: Faq[];
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    category: 'About Truscares',
    items: [
      {
        q: 'Is Truscares a clinic?',
        a: 'No. Truscares is a healthcare coordination and patient guidance platform. We help patients from abroad understand their options and connect with vetted clinics in Turkey. Diagnosis and treatment are provided by the licensed medical professionals at the clinic.',
        featured: true,
      },
      {
        q: 'Who makes the medical diagnosis?',
        a: 'The licensed medical professionals at the clinic, after an appropriate assessment. Truscares does not diagnose, prescribe, or provide medical advice — our role is coordination and guidance.',
        featured: true,
      },
      {
        q: 'What does Truscares actually do?',
        a: 'We help you understand your options, match you with suitable clinics, coordinate travel and appointments, and stay in touch for follow-up. The clinical care itself is delivered by the clinic.',
      },
      {
        q: 'What happens if I decide not to proceed?',
        a: 'Nothing — there is no obligation. A consultation is a conversation, and you are free to stop at any point.',
      },
    ],
  },
  {
    category: 'Treatment planning',
    items: [
      {
        q: 'Can I review a treatment estimate before traveling?',
        a: 'In most cases, yes. After you share your goals and any documents or photos, the matched clinic can prepare a proposed plan and estimate for you to review before you commit to travelling.',
        featured: true,
      },
      {
        q: 'What information is needed for an initial review?',
        a: 'Usually a description of your goal and, depending on the treatment, photos, past records, or recent scans. The clinic will tell you what is helpful for your case.',
      },
      {
        q: 'Can treatment plans change after an in-person examination?',
        a: 'Yes. An initial plan is based on information shared remotely. The clinic confirms or adjusts it after examining you in person.',
      },
      {
        q: 'Does Truscares guarantee treatment outcomes?',
        a: 'No. No clinic or coordinator can guarantee medical outcomes. The treating provider will explain what is realistic for your individual case.',
        featured: true,
      },
    ],
  },
  {
    category: 'Clinics and providers',
    items: [
      {
        q: 'How are clinic partners evaluated?',
        a: 'We review provider licensing, facility standards, relevant treatment experience, diagnostics and planning capability, international patient support, communication, and documentation. These are the criteria described in our clinic selection standards.',
        featured: true,
      },
      {
        q: 'Do I choose the clinic myself?',
        a: 'We match you with suitable clinics from our network based on your needs, but the final choice is always yours. Our role is to inform your decision, not make it for you.',
      },
      {
        q: 'Can I speak directly with the clinic?',
        a: 'Yes. Once you are matched, we help arrange direct communication with the clinic where it is useful.',
      },
    ],
  },
  {
    category: 'Travel and accommodation',
    items: [
      {
        q: 'Are flights and hotels included?',
        a: 'Flights and hotels are not part of treatment costs, but we help coordinate airport transfers and accommodation near the clinic so the trip is easier to arrange.',
        featured: true,
      },
      {
        q: 'How long will I need to stay?',
        a: 'It depends on the treatment. Your proposed plan sets out the expected length of stay and any follow-up visits.',
      },
      {
        q: 'Do you help with visas or travel documents?',
        a: 'We can point you to what is typically required, but passports, visas, and travel insurance remain your responsibility.',
      },
    ],
  },
  {
    category: 'Cost and payment',
    items: [
      {
        q: 'How much will treatment cost?',
        a: 'Cost depends on the treatment and the clinic. You receive an estimate to review before you travel, and the clinic confirms final costs.',
      },
      {
        q: 'When and how do I pay?',
        a: 'Payment terms are set by the clinic and shared with your estimate. Truscares does not take payment on behalf of clinics.',
      },
    ],
  },
  {
    category: 'Privacy and medical information',
    items: [
      {
        q: 'How is my personal information handled?',
        a: 'We share only what is needed with a matched clinic to assess your case, and we handle your details confidentially. Full detail is set out in our Privacy Policy.',
        featured: true,
      },
      {
        q: 'Should I send detailed medical records through the website?',
        a: 'Please do not send detailed medical records through the website. A coordinator will guide you on how to share information securely when the clinic needs it.',
      },
    ],
  },
  {
    category: 'Aftercare',
    items: [
      {
        q: 'What happens after treatment?',
        a: 'You receive recovery instructions from your clinic, and Truscares stays in touch for follow-up questions once you are back home.',
      },
      {
        q: 'Who handles complications or follow-up questions?',
        a: 'Your treating clinic is responsible for medical follow-up. Truscares helps you stay connected with them and coordinate any further steps.',
        featured: true,
      },
    ],
  },
];

export const ALL_FAQS: Faq[] = FAQ_CATEGORIES.flatMap((c) => c.items);

export const HOME_FAQS: Faq[] = ALL_FAQS.filter((f) => f.featured);
