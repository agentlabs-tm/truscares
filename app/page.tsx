import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import TrustBar from '@/components/TrustBar'
import Treatments from '@/components/Treatments'
import WhyTruscares from '@/components/WhyTruscares'
import Team from '@/components/Team'
import HowItWorks from '@/components/HowItWorks'
import ClinicExperience from '@/components/ClinicExperience'
import ClinicStandards from '@/components/ClinicStandards'
import PatientJourney from '@/components/PatientJourney'
import WhyTurkey from '@/components/WhyTurkey'
import FAQ from '@/components/FAQ'
import ContactForm from '@/components/ContactForm'
import FinalCTA from '@/components/FinalCTA'
import Footer from '@/components/Footer'
import FloatingWhatsapp from '@/components/FloatingWhatsapp'
import JsonLd from '@/components/JsonLd'
import { faqPageSchema } from '@/lib/schema'
import { HOME_FAQS } from '@/lib/faqs'

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <TrustBar />
        <Treatments />
        <HowItWorks />
        <WhyTruscares />
        <ClinicExperience />
        <ClinicStandards />
        <PatientJourney />
        <Team />
        <WhyTurkey />
        <FAQ />
        <ContactForm />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingWhatsapp />
      <JsonLd data={faqPageSchema(HOME_FAQS)} />
    </>
  )
}
