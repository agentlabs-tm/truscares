import Navbar from './Navbar'
import Footer from './Footer'
import FinalCTA from './FinalCTA'
import FloatingWhatsapp from './FloatingWhatsapp'
import ServicePageView from './ServicePageView'
import JsonLd from './JsonLd'
import { serviceSchema } from '@/lib/schema'
import type { ServiceContent } from '@/lib/services'

/**
 * Server Component shell for a service route. Composes the (client) chrome and
 * content and emits the page's Service JSON-LD into the initial HTML.
 */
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
      <JsonLd data={serviceSchema(service)} />
    </>
  )
}
