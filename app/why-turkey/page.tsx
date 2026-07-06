import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FinalCTA from '@/components/FinalCTA';
import FloatingWhatsapp from '@/components/FloatingWhatsapp';
import PageHero from '@/components/PageHero';
import WhyTurkey from '@/components/WhyTurkey';
import MedicalDisclaimer from '@/components/MedicalDisclaimer';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Why Choose Turkey for Healthcare & Medical Travel | Truscares',
  description:
    'Why international patients choose Turkey for healthcare travel — experienced medical professionals, modern private clinics, competitive pricing, and strong patient infrastructure.',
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
          title="Why Patients Choose Turkey for Healthcare"
          intro={[
            'Turkey has become one of the world’s leading destinations for healthcare travel - combining experienced medical professionals, modern private clinics, competitive pricing, and a strong infrastructure built around international patients.',
            'Truscares helps patients from the USA, Europe, and beyond navigate that landscape with clear guidance before, during, and after care.',
          ]}
          source="why-turkey"
        />
        <WhyTurkey />
        <MedicalDisclaimer />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingWhatsapp />
    </>
  );
}
