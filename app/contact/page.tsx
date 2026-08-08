import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsapp from '@/components/FloatingWhatsapp';
import PageHero from '@/components/PageHero';
import ContactForm from '@/components/ContactForm';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Contact Us | Truscares',
  description:
    'Contact Truscares about medical treatment in Turkey. Send a few details and a patient coordinator will get back to you — no obligation.',
  path: '/contact',
  keywords: ['contact Truscares', 'medical travel Turkey enquiry', 'Truscares consultation'],
});

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <PageHero
          eyebrow="Contact"
          title="Get in touch"
          intro={[
            'Tell us what you’re considering and a Truscares coordinator will help you understand the next steps. There’s no obligation, and your details are only used to respond to your enquiry.',
          ]}
          source="contact"
          secondaryCta={null}
        />
        <ContactForm showHeading={false} tinted={false} />
      </main>
      <Footer />
      <FloatingWhatsapp />
    </>
  );
}
