import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import NotFoundView from '@/components/NotFoundView'

export const metadata: Metadata = {
  title: 'Page Not Found',
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <NotFoundView />
      </main>
      <Footer />
    </>
  )
}
