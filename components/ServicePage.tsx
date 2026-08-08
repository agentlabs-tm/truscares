import Navbar from './Navbar'
import Footer from './Footer'
import FinalCTA from './FinalCTA'
import FloatingWhatsapp from './FloatingWhatsapp'
import ServicePageView from './ServicePageView'
import JsonLd from './JsonLd'
import { serviceSchema, breadcrumbSchema } from '@/lib/schema'
import type { ServiceContent } from '@/lib/services'

export default function ServicePage({ service }: { service: ServiceContent }) {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <ServicePageView service={service} />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingWhatsapp />
      <JsonLd
        data={[
          serviceSchema(service),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Treatments', path: '/treatments' },
            { name: service.name, path: service.path },
          ]),
        ]}
      />
    </>
  )
}
