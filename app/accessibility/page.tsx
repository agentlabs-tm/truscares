import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsapp from '@/components/FloatingWhatsapp';
import LegalPageView from '@/components/LegalPageView';
import { pageMetadata } from '@/lib/seo';
import { CONTACT } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Accessibility Statement | Truscares',
  description:
    'How Truscares works to keep its website usable for everyone, the accessibility measures in place, and how to reach us if you have trouble using any part of the site.',
  path: '/accessibility',
  keywords: ['Truscares accessibility', 'accessibility statement', 'WCAG'],
});

export default function AccessibilityPage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <LegalPageView title="Accessibility Statement" breadcrumbLabel="Accessibility">
          <p>
            We want everyone to be able to use the Truscares website, including people who rely on
            assistive technology. We work toward the{' '}
            <a href="https://www.w3.org/TR/WCAG22/" target="_blank" rel="noopener noreferrer">
              Web Content Accessibility Guidelines (WCAG) 2.2
            </a>{' '}
            at level AA, and we treat accessibility as ongoing rather than a one-off task.
          </p>

          <h2>Measures in place</h2>
          <ul>
            <li>A “skip to main content” link and a logical, keyboard-operable tab order.</li>
            <li>Visible focus indicators on links, buttons, form fields, and menus.</li>
            <li>Colour combinations checked for contrast against WCAG AA.</li>
            <li>Reduced-motion preferences are respected, including for in-page scrolling.</li>
            <li>Layouts that reflow and remain readable when text is enlarged or the page is zoomed.</li>
            <li>Descriptive alternative text on meaningful images; decorative graphics are hidden from screen readers.</li>
            <li>Semantic headings and landmarks so pages can be navigated by structure.</li>
            <li>Form fields with visible labels, clear error messages, and links that open a new tab announced as such.</li>
          </ul>

          <h2>Ongoing work</h2>
          <p>
            We review the site as it changes and fix issues we find. Accessibility is never
            “finished,” and some areas may not yet fully meet our target. If you come across
            something that is hard to use, we would like to know so we can put it right.
          </p>

          <h2>Contact us</h2>
          <p>
            If any part of this site is difficult to access, or you need information in a different
            format, email us at <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> and we will
            help or provide the information another way.
          </p>

          <div className="note">
            This statement reflects the current state of the site and our intentions; it is not a
            claim of full conformance. We update it as the site and our practices change.
          </div>
        </LegalPageView>
      </main>
      <Footer />
      <FloatingWhatsapp />
    </>
  );
}
