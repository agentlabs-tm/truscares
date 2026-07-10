import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FinalCTA from '@/components/FinalCTA';
import FloatingWhatsapp from '@/components/FloatingWhatsapp';
import PageHero from '@/components/PageHero';
import FAQ from '@/components/FAQ';
import JsonLd from '@/components/JsonLd';
import { faqPageSchema, breadcrumbSchema } from '@/lib/schema';
import { FAQ_CATEGORIES, ALL_FAQS } from '@/lib/faqs';
import { pageMetadata } from '@/lib/seo';

const BREADCRUMB = [
  { name: 'Home', path: '/' },
  { name: 'FAQ', path: '/faq' },
];

export const metadata: Metadata = pageMetadata({
  title: 'Frequently Asked Questions | Medical Travel to Turkey | Truscares',
  description:
    'Answers to common questions about medical travel to Turkey with Truscares - how we help international patients, estimates before travel, choosing a clinic, and aftercare.',
  path: '/faq',
  keywords: [
    'Truscares FAQ',
    'medical travel Turkey questions',
    'healthcare Turkey international patients',
    'medical tourism Turkey FAQ',
  ],
});

export default function FaqPage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <PageHero
          eyebrow="FAQ"
          title="Frequently asked questions"
          breadcrumb={BREADCRUMB.map((b) => ({ name: b.name, href: b.path }))}
          intro={[
            'Clear answers about how Truscares supports international patients seeking healthcare and medical travel in Turkey. If something isn’t covered here, a quick consultation is the best way to get specifics for your situation.',
          ]}
          source="faq"
        />
        <FAQ categories={FAQ_CATEGORIES} showHeading={false} />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingWhatsapp />
      <JsonLd data={[faqPageSchema(ALL_FAQS), breadcrumbSchema(BREADCRUMB)]} />
    </>
  );
}
