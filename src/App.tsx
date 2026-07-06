import { useEffect, useMemo, useState } from 'react'
import { ThemeProvider, CssBaseline } from '@mui/material'
import { getTheme } from './theme'
import { ColorModeContext } from './ColorModeContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustBar from './components/TrustBar'
import Treatments from './components/Treatments'
import WhyTruscares from './components/WhyTruscares'
import HowItWorks from './components/HowItWorks'
import ClinicExperience from './components/ClinicExperience'
import PatientJourney from './components/PatientJourney'
import WhyTurkey from './components/WhyTurkey'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'
import FloatingWhatsapp from './components/FloatingWhatsapp'

const STORAGE_KEY = 'truscares-color-mode'

function getInitialMode(): 'light' | 'dark' {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored === 'light' || stored === 'dark') return stored
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export default function App() {
  const [mode, setMode] = useState<'light' | 'dark'>(getInitialMode)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, mode)
    document.documentElement.style.colorScheme = mode
  }, [mode])

  const colorMode = useMemo(
    () => ({
      mode,
      toggle: () => setMode((m) => (m === 'light' ? 'dark' : 'light')),
    }),
    [mode],
  )

  const theme = useMemo(() => getTheme(mode), [mode])

  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Navbar />
        <main>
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
      </ThemeProvider>
    </ColorModeContext.Provider>
  )
}
