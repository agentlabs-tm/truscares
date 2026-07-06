import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import FloatingWhatsapp from '@/components/FloatingWhatsapp'
import LegalPageView from '@/components/LegalPageView'
import { pageMetadata } from '@/lib/seo'
import { CONTACT } from '@/lib/site'

const EFFECTIVE_DATE = 'July 6, 2026'
const ADDRESS = 'Istanbul, Türkiye'

export const metadata: Metadata = pageMetadata({
  title: 'Terms of Service | Truscares',
  description:
    'The Terms of Service governing your access to and use of the Truscares website and patient coordination services for medical travel to Turkey.',
  path: '/terms',
  keywords: ['Truscares terms of service', 'medical travel terms', 'patient coordination terms'],
})

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <LegalPageView
          title="Terms of Service"
          effectiveDate={EFFECTIVE_DATE}
          breadcrumbLabel="Terms of Service"
        >
          <p>
            Welcome to Truscares.com (“Website”). These Terms of Service (“Terms”) govern your
            access to and use of the Truscares website and related services.
          </p>
          <p>
            By accessing or using our website, you agree to these Terms. If you do not agree,
            please do not use our website or services.
          </p>

          <h2>1. About Truscares</h2>
          <p>
            Truscares is a healthcare coordination and patient guidance platform that helps
            individuals connect with healthcare providers and clinics in Turkey.
          </p>
          <p>
            Truscares is <strong>not</strong> a hospital, medical clinic, physician, healthcare
            provider, or insurance company.
          </p>
          <p>
            We do not provide medical diagnoses, treatment recommendations, prescriptions, or
            medical advice.
          </p>
          <p>
            All medical evaluations, diagnoses, treatment plans, procedures, and follow-up care
            are provided solely by licensed healthcare professionals.
          </p>

          <h2>2. Eligibility</h2>
          <p>
            You must be at least 18 years old or have the consent of a parent or legal guardian
            to use our services.
          </p>
          <p>
            By using this website, you represent that you have the legal capacity to enter into
            these Terms.
          </p>

          <h2>3. Services</h2>
          <p>Truscares may provide services including:</p>
          <ul>
            <li>Patient coordination</li>
            <li>Treatment information</li>
            <li>Clinic matching</li>
            <li>Consultation scheduling</li>
            <li>Travel guidance</li>
            <li>General healthcare information</li>
            <li>Customer support</li>
          </ul>
          <p>The availability of services may change without notice.</p>

          <h2>4. No Medical Advice</h2>
          <p>Information on this website is provided for general informational purposes only.</p>
          <p>Nothing on this website should be interpreted as:</p>
          <ul>
            <li>Medical advice</li>
            <li>Medical diagnosis</li>
            <li>Treatment recommendations</li>
            <li>Emergency healthcare</li>
          </ul>
          <p>You should always consult licensed healthcare professionals regarding medical decisions.</p>
          <p>
            If you are experiencing a medical emergency, contact your local emergency services
            immediately.
          </p>

          <h2>5. Partner Clinics</h2>
          <p>
            Truscares may introduce users to independent clinics, hospitals, physicians, or
            healthcare providers.
          </p>
          <p>Medical providers operate independently.</p>
          <p>Healthcare providers are solely responsible for:</p>
          <ul>
            <li>Medical evaluation</li>
            <li>Diagnosis</li>
            <li>Treatment plans</li>
            <li>Surgical procedures</li>
            <li>Follow-up care</li>
            <li>Medical outcomes</li>
          </ul>
          <p>Truscares does not control medical decisions made by healthcare providers.</p>

          <h2>6. User Responsibilities</h2>
          <p>You agree to:</p>
          <ul>
            <li>Provide accurate information</li>
            <li>Use the website lawfully</li>
            <li>Respect intellectual property rights</li>
            <li>Avoid submitting fraudulent information</li>
            <li>Keep your contact information current</li>
          </ul>
          <p>You agree not to:</p>
          <ul>
            <li>Attempt unauthorized access</li>
            <li>Interfere with website operation</li>
            <li>Upload malicious software</li>
            <li>Misrepresent your identity</li>
            <li>Use the website for unlawful purposes</li>
          </ul>

          <h2>7. Quotes and Estimates</h2>
          <p>
            Any treatment estimates, pricing, or timelines provided through Truscares are
            preliminary and informational.
          </p>
          <p>
            Final pricing, treatment recommendations, and medical decisions are determined solely
            by the healthcare provider.
          </p>

          <h2>8. International Medical Travel</h2>
          <p>Traveling internationally for healthcare involves risks and responsibilities.</p>
          <p>Users are responsible for:</p>
          <ul>
            <li>Travel documents</li>
            <li>Passports</li>
            <li>Visas</li>
            <li>Travel insurance</li>
            <li>Accommodation</li>
            <li>Flights</li>
            <li>Compliance with applicable laws</li>
          </ul>
          <p>Truscares cannot guarantee travel approvals or immigration decisions.</p>

          <h2>9. Payments</h2>
          <p>
            Unless expressly stated otherwise, payments for medical services are made directly to
            the healthcare provider or clinic.
          </p>
          <p>
            Truscares may facilitate communication regarding payment processes but is not
            responsible for clinic pricing, billing practices, refunds, or payment disputes unless
            specifically acting as the contracting party.
          </p>

          <h2>10. Intellectual Property</h2>
          <p>
            All website content, including text, graphics, logos, icons, layouts, branding, and
            software, is owned by Truscares or its licensors and is protected by applicable
            intellectual property laws.
          </p>
          <p>
            You may not reproduce, distribute, or modify our content without prior written
            permission.
          </p>

          <h2>11. Third-Party Websites</h2>
          <p>
            Our website may contain links to third-party websites, clinics, or external services.
          </p>
          <p>We are not responsible for their content, security, availability, or privacy practices.</p>

          <h2>12. Limitation of Liability</h2>
          <p>
            To the fullest extent permitted by applicable law, Truscares shall not be liable for
            indirect, incidental, special, consequential, or punitive damages arising from the use
            of our website or services.
          </p>
          <p>Nothing in these Terms limits liability where such limitation is prohibited by law.</p>

          <h2>13. No Guarantee</h2>
          <p>Truscares does not guarantee:</p>
          <ul>
            <li>Medical outcomes</li>
            <li>Treatment success</li>
            <li>Recovery time</li>
            <li>Clinic availability</li>
            <li>Appointment availability</li>
            <li>Pricing</li>
            <li>Visa approval</li>
            <li>Travel arrangements</li>
          </ul>
          <p>Each patient’s circumstances are unique.</p>

          <h2>14. Privacy</h2>
          <p>Your use of the website is also governed by our Privacy Policy.</p>
          <p>
            Please review our <a href="/privacy">Privacy Policy</a> to understand how your
            information is collected and used.
          </p>

          <h2>15. Changes</h2>
          <p>We may update these Terms from time to time.</p>
          <p>The revised version becomes effective when published on this page.</p>
          <p>Continued use of the website constitutes acceptance of the updated Terms.</p>

          <h2>16. Governing Law</h2>
          <p>
            These Terms are governed by the laws applicable to the entity operating Truscares,
            without regard to conflict of law principles.
          </p>
          <p>
            Any disputes shall be resolved in the appropriate courts of the applicable
            jurisdiction, unless otherwise required by law.
          </p>

          <h2>17. Contact</h2>
          <p>For questions regarding these Terms, please contact:</p>
          <p className="note">
            <strong>Truscares</strong>
            <br />
            Website: Truscares.com
            <br />
            Email: <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <br />
            Business Address: {ADDRESS}
          </p>
        </LegalPageView>
      </main>
      <Footer />
      <FloatingWhatsapp />
    </>
  )
}
