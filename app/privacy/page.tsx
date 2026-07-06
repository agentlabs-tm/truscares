import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsapp from '@/components/FloatingWhatsapp';
import LegalPageView from '@/components/LegalPageView';
import { pageMetadata } from '@/lib/seo';
import { CONTACT } from '@/lib/site';

const EFFECTIVE_DATE = 'July 6, 2026';
const ADDRESS = 'Istanbul, Türkiye';

export const metadata: Metadata = pageMetadata({
  title: 'Privacy Policy | Truscares',
  description:
    'How Truscares collects, uses, shares, and protects your personal and health-related information when you use our patient coordination services for medical travel to Turkey.',
  path: '/privacy',
  keywords: ['Truscares privacy policy', 'medical travel privacy', 'patient data protection'],
});

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <LegalPageView
          title="Privacy Policy"
          effectiveDate={EFFECTIVE_DATE}
          breadcrumbLabel="Privacy Policy"
        >
          <p>
            Truscares (“Truscares,” “we,” “our,” or “us”) respects your privacy and is committed to
            protecting your personal information. This Privacy Policy explains how we collect, use,
            share, and protect information when you visit Truscares.com, contact us, or use our
            patient coordination services.
          </p>
          <p>
            Truscares is a healthcare coordination and patient guidance platform. We help
            international patients connect with clinics and healthcare providers in Turkey. We do
            not provide medical diagnosis, treatment, or medical advice.
          </p>

          <h2>1. Information We Collect</h2>
          <p>We may collect information that you voluntarily provide, including:</p>
          <ul>
            <li>Name</li>
            <li>Email address</li>
            <li>Phone number</li>
            <li>Country or region</li>
            <li>Preferred language</li>
            <li>Treatment interest</li>
            <li>Travel preferences</li>
            <li>Messages sent through forms, email, or WhatsApp</li>
            <li>
              Health-related information you choose to share, such as photos, treatment history,
              medical documents, X-rays, or symptoms
            </li>
          </ul>

          <h2>2. How We Use Your Information</h2>
          <p>We may use your information to:</p>
          <ul>
            <li>Respond to your inquiry</li>
            <li>Understand your treatment goals</li>
            <li>Coordinate communication with clinics</li>
            <li>Help arrange consultations</li>
            <li>Provide patient guidance and support</li>
            <li>Improve our website and services</li>
            <li>Measure website performance</li>
            <li>Maintain security</li>
            <li>Comply with legal obligations</li>
          </ul>
          <p>We do not sell your personal information.</p>

          <h2>3. Health-Related Information</h2>
          <p>
            You may choose to share health-related information with us so we can better understand
            your request and help connect you with suitable clinics or healthcare providers.
          </p>
          <p>
            Truscares does not make medical decisions, provide diagnosis, or recommend specific
            treatment plans. Final diagnosis, treatment recommendations, and medical decisions are
            made only by licensed healthcare professionals.
          </p>

          <h2>4. Sharing Your Information</h2>
          <p>We may share your information with:</p>
          <ul>
            <li>
              Partner clinics and healthcare providers, when necessary to respond to your request
            </li>
            <li>Patient coordinators and support staff</li>
            <li>Technology, hosting, analytics, and communication service providers</li>
            <li>Legal or regulatory authorities if required by law</li>
          </ul>
          <p>
            We only share information as needed to provide our services, operate our website,
            protect our rights, or comply with the law.
          </p>

          <h2>5. WhatsApp and Third-Party Communication</h2>
          <p>
            If you contact us through WhatsApp, your communication is also subject to WhatsApp’s own
            privacy practices. Please avoid sending sensitive medical documents through WhatsApp
            unless you understand and accept the risks.
          </p>
          <p>
            We may also communicate through email, phone, or other messaging platforms based on your
            request.
          </p>

          <h2>6. Cookies and Analytics</h2>
          <p>
            Truscares.com may use cookies and similar technologies to improve website functionality,
            analyze traffic, and understand user behavior.
          </p>
          <p>
            We may use tools such as Google Analytics, Google Tag Manager, Meta Pixel, or similar
            services in the future. These tools may collect information about your device, browser,
            and website activity.
          </p>
          <p>You can control cookies through your browser settings.</p>

          <h2>7. International Data Transfers</h2>
          <p>
            Because Truscares serves international patients and works with clinics in Turkey, your
            information may be processed or transferred across countries, including the United
            States, Turkey, European countries, or other regions.
          </p>
          <p>
            By contacting us or using our services, you understand that your information may be
            transferred internationally.
          </p>

          <h2>8. Data Retention</h2>
          <p>
            We keep personal information only as long as necessary for the purposes described in
            this Privacy Policy, unless a longer retention period is required by law.
          </p>
          <p>
            You may request deletion of your information, subject to legal, medical, regulatory, or
            legitimate business requirements.
          </p>

          <h2>9. Data Security</h2>
          <p>
            We use reasonable technical and organizational measures to protect your information.
            However, no website, email, messaging platform, or internet transmission is completely
            secure.
          </p>
          <p>Please avoid sharing highly sensitive information unless necessary.</p>

          <h2>10. Your Privacy Rights</h2>
          <p>Depending on your location, you may have the right to:</p>
          <ul>
            <li>Access your personal information</li>
            <li>Correct inaccurate information</li>
            <li>Request deletion of your information</li>
            <li>Withdraw consent</li>
            <li>Object to certain processing</li>
            <li>Request a copy of your information</li>
            <li>Opt out of marketing communications</li>
          </ul>
          <p>
            To exercise these rights, contact us at:{' '}
            <strong>
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </strong>
          </p>

          <h2>11. European Privacy Rights</h2>
          <p>
            If you are located in the European Economic Area, United Kingdom, or Switzerland, you
            may have additional rights under applicable privacy laws, including the right to access,
            correct, erase, restrict, or object to processing of your personal data.
          </p>
          <p>
            Where required, we process your information based on consent, contractual necessity,
            legal obligation, or legitimate interests.
          </p>

          <h2>12. California Privacy Rights</h2>
          <p>
            If you are a California resident, you may have rights under California privacy laws,
            including the right to know what personal information we collect, request deletion,
            correct inaccurate information, and opt out of certain sharing.
          </p>
          <p>Truscares does not sell personal information.</p>

          <h2>13. Children’s Privacy</h2>
          <p>
            Our website and services are not intended for individuals under 18 years old. We do not
            knowingly collect personal information from children.
          </p>

          <h2>14. Third-Party Links</h2>
          <p>
            Our website may contain links to third-party websites, clinics, or service providers. We
            are not responsible for their privacy practices, content, or security.
          </p>

          <h2>15. Medical Disclaimer</h2>
          <p>
            Information on Truscares.com is for general informational purposes only and does not
            replace consultation with a licensed medical professional.
          </p>
          <p>
            Truscares is not a clinic, hospital, or medical provider. All medical evaluations,
            diagnoses, procedures, and treatment decisions are made by licensed healthcare
            professionals.
          </p>

          <h2>16. Changes to This Privacy Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. The updated version will be posted
            on this page with a revised effective date.
          </p>

          <h2>17. Contact Us</h2>
          <p>For privacy questions or requests, contact us at:</p>
          <p className="note">
            <strong>Truscares</strong>
            <br />
            Website: Truscares.com
            <br />
            Email: <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <br />
            Phone / WhatsApp: {CONTACT.whatsappNumber}
            <br />
            Business Address: {ADDRESS}
          </p>
        </LegalPageView>
      </main>
      <Footer />
      <FloatingWhatsapp />
    </>
  );
}
