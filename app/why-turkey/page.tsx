import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FinalCTA from '@/components/FinalCTA';
import FloatingWhatsapp from '@/components/FloatingWhatsapp';
import PageHero from '@/components/PageHero';
import WhyTurkey from '@/components/WhyTurkey';
import MedicalDisclaimer from '@/components/MedicalDisclaimer';
import JsonLd from '@/components/JsonLd';
import { breadcrumbSchema } from '@/lib/schema';
import { pageMetadata } from '@/lib/seo';

const BREADCRUMB = [
  { name: 'Home', path: '/' },
  { name: 'Why Turkey', path: '/why-turkey' },
];

export const metadata: Metadata = pageMetadata({
  title: 'Why Choose Turkey for Healthcare & Medical Travel | Truscares',
  description:
    'Why international patients choose Turkey for healthcare travel - experienced medical professionals, modern private clinics, competitive pricing, and strong patient infrastructure.',
  path: '/why-turkey',
  keywords: [
    'why Turkey healthcare',
    'Turkey medical travel',
    'medical tourism Turkey',
    'healthcare in Turkey',
    'trusted clinics in Turkey',
  ],
});

export default function WhyTurkeyPage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <PageHero
          title="Why patients consider Turkey for treatment"
          breadcrumb={BREADCRUMB.map((b) => ({ name: b.name, href: b.path }))}
          intro={[
            'Turkey is a well-established destination for medical travel, with experienced providers, modern private facilities, and infrastructure built around patients arriving from abroad.',
            'Truscares helps patients from the USA, Europe, and beyond weigh that landscape and decide with clear, practical guidance.',
          ]}
          source="why-turkey"
        />
        <WhyTurkey />
        <MedicalDisclaimer />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingWhatsapp />
      <JsonLd data={breadcrumbSchema(BREADCRUMB)} />
    </>
  );
}
