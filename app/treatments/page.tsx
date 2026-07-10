import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FinalCTA from '@/components/FinalCTA';
import FloatingWhatsapp from '@/components/FloatingWhatsapp';
import PageHero from '@/components/PageHero';
import Treatments from '@/components/Treatments';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Treatments in Turkey | Dental, Hair, Checkups & Surgery | Truscares',
  description:
    'Explore healthcare and treatment options in Turkey for international patients - dental care, orthodontics, hair restoration, health checkups, and surgical treatments with Truscares.',
  path: '/treatments',
  keywords: [
    'treatments Turkey',
    'medical treatment Turkey',
    'dental hair checkup surgery Turkey',
    'healthcare services Turkey international patients',
  ],
});

export default function TreatmentsPage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <PageHero
          eyebrow="Treatments"
          title="Healthcare and Treatment Options in Turkey"
          intro={[
            'From a single procedure to a complete treatment plan, Truscares helps international patients understand their options and connect with clinics in Turkey suited to their needs.',
            'Explore the treatments below, then start a free consultation to find the right path for your health goals.',
          ]}
          source="treatments"
          secondaryCta={{ label: 'Browse Treatments', href: '#treatments' }}
        />
        <Treatments />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingWhatsapp />
    </>
  );
}
