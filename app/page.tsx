import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import TrustBar from '@/components/TrustBar'
import Treatments from '@/components/Treatments'
import WhyTruscares from '@/components/WhyTruscares'
import HowItWorks from '@/components/HowItWorks'
import ClinicExperience from '@/components/ClinicExperience'
import PatientJourney from '@/components/PatientJourney'
import WhyTurkey from '@/components/WhyTurkey'
import Testimonials from '@/components/Testimonials'
import FAQ from '@/components/FAQ'
import FinalCTA from '@/components/FinalCTA'
import Footer from '@/components/Footer'
import FloatingWhatsapp from '@/components/FloatingWhatsapp'
import JsonLd from '@/components/JsonLd'
import { faqPageSchema } from '@/lib/schema'

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <TrustBar />
        <Treatments />
        <WhyTruscares />
        <HowItWorks />
        <ClinicExperience />
        <PatientJourney />
        <WhyTurkey />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingWhatsapp />
      <JsonLd data={faqPageSchema()} />
    </>
  )
}
