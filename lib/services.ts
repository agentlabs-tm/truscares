export interface ServiceContent {
  path: string;
  name: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  serviceType: string;
  image: string;
  intro: string[];
  highlights: { title: string; desc: string }[];
  /** Non-diagnostic prompts describing people who commonly explore this. */
  considerations: string[];
  /** Questions a patient can bring to their consultation with the clinic. */
  questions: string[];
}

export const SERVICES: ServiceContent[] = [
  {
    path: '/dental',
    name: 'Dental & Smile Design',
    h1: 'Dental Treatment in Turkey',
    metaTitle: 'Dental Treatment in Turkey | Implants, Veneers & Smile Design | Truscares',
    metaDescription:
      'Explore dental treatment in Turkey for international patients - implants, crowns, veneers, and full smile makeovers, planned around a natural, healthy result with Truscares.',
    keywords: [
      'dental treatment Turkey',
      'dental implants Turkey',
      'veneers Turkey',
      'smile design Turkey',
      'dentist Turkey international patients',
    ],
    serviceType: 'Dental care',
    image: '/content-img/service-dental.webp',
    considerations: [
      'You want to replace missing or damaged teeth, or improve the look of your smile.',
      'You are comparing options such as implants, crowns, or veneers and want a clear plan.',
      'You would like a written estimate to review before deciding to travel.',
    ],
    questions: [
      'Which treatment options suit my case, and what are the trade-offs?',
      'How many visits, and how long should I plan to stay in Turkey?',
      'What materials are used, and what guarantee or warranty applies?',
      'What does aftercare involve once I return home?',
    ],
    intro: [
      'Turkey is one of the most established destinations for international patients seeking dental care. Truscares helps you understand your options and connect with carefully selected clinics for restorative and cosmetic dentistry - planned around a natural, healthy, long-lasting result.',
      'From a single crown to a full smile makeover, we help you review the proposed approach and an estimate before you travel, so you can make an informed decision with no pressure.',
    ],
    highlights: [
      {
        title: 'Implants',
        desc: 'Single or multiple dental implants to replace missing teeth, coordinated with experienced clinics.',
      },
      {
        title: 'Veneers & crowns',
        desc: 'Cosmetic and restorative options matched to a natural look and a healthy bite.',
      },
      {
        title: 'Full smile makeovers',
        desc: 'Comprehensive smile design planned across multiple procedures on a clear timeline.',
      },
      {
        title: 'Digital planning',
        desc: 'Imaging and digital treatment planning that inform clearer, more predictable decisions.',
      },
    ],
  },
  {
    path: '/orthodontics',
    name: 'Orthodontics',
    h1: 'Orthodontic Treatment in Turkey',
    metaTitle: 'Orthodontic Treatment in Turkey | Braces & Clear Aligners | Truscares',
    metaDescription:
      'Orthodontic treatment in Turkey for international patients - clear aligners, braces, and bite correction for adults and teens, matched to your goals with Truscares.',
    keywords: [
      'orthodontic treatment Turkey',
      'orthodontics Turkey',
      'braces Turkey',
      'clear aligners Turkey',
      'Invisalign Turkey',
    ],
    serviceType: 'Orthodontics',
    image: '/content-img/service-orthodontics.webp',
    considerations: [
      'You want to straighten your teeth or correct your bite, as an adult or teen.',
      'You are weighing clear aligners against braces for your situation.',
      'You need a plan that works around remote check-ins and travel.',
    ],
    questions: [
      'Am I a suitable candidate for aligners, braces, or another approach?',
      'How long is the full treatment, and how are check-ins handled remotely?',
      'How many in-person visits will I need in Turkey?',
      'What happens if adjustments are needed after I return home?',
    ],
    intro: [
      'Truscares connects international patients with clinics in Turkey offering modern orthodontic care for adults and teens. We help you understand which alignment options fit your goals, timeline, and lifestyle.',
      'Because orthodontics often spans several months, we help you plan around remote check-ins and coordinated visits so treatment fits your travel.',
    ],
    highlights: [
      {
        title: 'Clear aligners',
        desc: 'Discreet, removable alignment for suitable cases, planned with digital scans.',
      },
      { title: 'Braces', desc: 'Fixed appliances for more complex alignment and bite issues.' },
      {
        title: 'Bite correction',
        desc: 'Treatment planned to improve function as well as appearance.',
      },
      {
        title: 'Remote-friendly planning',
        desc: 'Coordinated scheduling designed around international patients and follow-ups.',
      },
    ],
  },
  {
    path: '/hair-transplant',
    name: 'Hair Restoration',
    h1: 'Hair Transplant in Turkey',
    metaTitle: 'Hair Transplant in Turkey | FUE Hair Restoration | Truscares',
    metaDescription:
      'Hair transplant in Turkey for international patients - modern FUE hair restoration focused on density and a natural hairline, coordinated end to end by Truscares.',
    keywords: [
      'hair transplant Turkey',
      'FUE hair transplant Turkey',
      'hair restoration Turkey',
      'hairline design Turkey',
      'beard transplant Turkey',
    ],
    serviceType: 'Hair restoration',
    image: '/content-img/service-hair-transplant.webp',
    considerations: [
      'You are considering hair restoration and want to understand realistic results.',
      'You want a hairline and density plan suited to your age and goals.',
      'You would like an initial assessment from photos before travelling.',
    ],
    questions: [
      'Based on my photos, what result is realistic for my case?',
      'Which technique is recommended, and how many grafts are planned?',
      'How long is the visit, and what is the recovery timeline?',
      'What aftercare and follow-up do you provide?',
    ],
    intro: [
      'Turkey is a globally recognized destination for hair restoration. Truscares helps you connect with clinics using modern implantation techniques focused on natural density and hairline design - with guidance before, during, and after your visit.',
      'We help you share photos for an initial assessment and understand a realistic plan and estimate before you travel.',
    ],
    highlights: [
      {
        title: 'FUE technique',
        desc: 'Follicular unit extraction focused on natural-looking density and minimal disruption.',
      },
      {
        title: 'Hairline design',
        desc: 'A hairline planned to suit your face, age, and long-term expectations.',
      },
      { title: 'Beard & eyebrow', desc: 'Restoration options beyond the scalp, where suitable.' },
      {
        title: 'Aftercare guidance',
        desc: 'Clear recovery instructions and follow-up support once you are home.',
      },
    ],
  },
  {
    path: '/health-checkups',
    name: 'Full Health Checkups',
    h1: 'Full Health Checkups in Turkey',
    metaTitle: 'Full Health Checkup in Turkey | Screening & Diagnostics | Truscares',
    metaDescription:
      'Comprehensive health checkups in Turkey for international patients - diagnostic imaging, lab panels, and specialist review to understand your health with clarity.',
    keywords: [
      'full health checkup Turkey',
      'health screening Turkey',
      'medical checkup Turkey',
      'diagnostics Turkey',
      'executive health checkup Turkey',
    ],
    serviceType: 'Preventive health screening',
    image: '/content-img/service-health-checkups.webp',
    considerations: [
      'You want a comprehensive picture of your health in a single visit.',
      'You are due for screening and want organised diagnostics and specialist review.',
      'You would like your results explained clearly to discuss with your own doctor.',
    ],
    questions: [
      'What tests and screenings does the package include?',
      'How long does the checkup take, and can it fit into one visit?',
      'How and when will I receive my results and their explanation?',
      'What follow-up is recommended based on the findings?',
    ],
    intro: [
      'A full health checkup is a clear way to understand your health. Truscares helps international patients connect with clinics and hospitals in Turkey offering comprehensive screening packages, coordinated to fit a single visit.',
      'We help you understand what a package includes and what the results mean for your next steps, alongside your own doctor at home.',
    ],
    highlights: [
      {
        title: 'Diagnostic imaging',
        desc: 'Access to modern imaging as part of a structured screening package.',
      },
      { title: 'Lab panels', desc: 'Comprehensive blood work and laboratory testing.' },
      {
        title: 'Specialist review',
        desc: 'Results reviewed by licensed specialists, with clear explanations.',
      },
      {
        title: 'Coordinated in one visit',
        desc: 'Appointments scheduled efficiently around your travel dates.',
      },
    ],
  },
  {
    path: '/surgery',
    name: 'Surgical Treatments',
    h1: 'Surgical Treatment in Turkey',
    metaTitle: 'Surgical Treatment in Turkey | Hospitals & Specialists | Truscares',
    metaDescription:
      'Planned surgical treatment in Turkey for international patients - coordination with hospitals and specialists for reconstructive, general, and specialty procedures via Truscares.',
    keywords: [
      'surgery Turkey',
      'surgical treatment Turkey',
      'hospitals Turkey international patients',
      'plastic surgery Turkey',
      'specialist surgery Turkey',
    ],
    serviceType: 'Surgical care coordination',
    image: '/content-img/service-surgery.webp',
    considerations: [
      'You have a planned procedure and want coordination with hospitals and specialists.',
      'You want to understand the plan, timing, and logistics before travelling.',
      'You need support arranging the details around your procedure and recovery.',
    ],
    questions: [
      'Who will perform the procedure, and what is their experience with it?',
      'What does the procedure involve, and what are the risks and recovery needs?',
      'How long should I plan to stay for treatment and recovery?',
      'What follow-up and support are available after I return home?',
    ],
    intro: [
      'For planned surgical care, Truscares helps international patients connect with established hospitals and specialists in Turkey. We coordinate the steps around your procedure so your focus stays on your health.',
      'Every surgical decision is made by licensed medical professionals after appropriate assessment. Our role is to help you prepare, understand the plan, and stay supported throughout.',
    ],
    highlights: [
      {
        title: 'Plastic & reconstructive',
        desc: 'Coordination with specialists for planned reconstructive and aesthetic procedures.',
      },
      {
        title: 'General surgery',
        desc: 'Access to hospitals for a range of planned general surgical care.',
      },
      {
        title: 'Specialty procedures',
        desc: 'Connections to specialists across a broad range of fields.',
      },
      {
        title: 'End-to-end coordination',
        desc: 'Support with timing, logistics, and aftercare around your procedure.',
      },
    ],
  },
  {
    path: '/aesthetics',
    name: 'Aesthetic & Wellness Care',
    h1: 'Aesthetic & Wellness Care in Turkey',
    metaTitle: 'Aesthetic & Wellness Care in Turkey | Skin & Non-Surgical | Truscares',
    metaDescription:
      'Aesthetic and wellness care in Turkey for international patients - skin treatments, non-surgical options, and recovery-focused wellness, coordinated by Truscares.',
    keywords: [
      'aesthetic treatments Turkey',
      'wellness Turkey',
      'skin treatments Turkey',
      'non-surgical treatments Turkey',
      'medical aesthetics Turkey',
    ],
    serviceType: 'Aesthetic and wellness care',
    image: '/content-img/service-aesthetics.webp',
    considerations: [
      'You are exploring skin, non-surgical, or wellness options during your visit.',
      'You want considered options that fit alongside other treatment or recovery.',
      'You would like to understand what is suitable before committing.',
    ],
    questions: [
      'Which options are suitable for my goals and skin type?',
      'What does each option involve, and is there any downtime?',
      'How many sessions are needed, and over what timeframe?',
      'What aftercare should I follow at home?',
    ],
    intro: [
      'Truscares helps international patients explore considered aesthetic and wellness options in Turkey - supporting how you look and feel, alongside your wider treatment journey.',
      'We help you understand suitable, non-surgical and recovery-focused options and connect with clinics experienced in caring for patients from abroad.',
    ],
    highlights: [
      {
        title: 'Skin treatments',
        desc: 'Modern skin and dermatology-led options planned around your goals.',
      },
      { title: 'Non-surgical care', desc: 'Minimally invasive aesthetic options where suitable.' },
      {
        title: 'Recovery & wellness',
        desc: 'Wellness support that complements a treatment or recovery plan.',
      },
      {
        title: 'Coordinated with your visit',
        desc: 'Aesthetic and wellness care planned around your other appointments.',
      },
    ],
  },
];

export const getService = (path: string): ServiceContent | undefined =>
  SERVICES.find((s) => s.path === path);
