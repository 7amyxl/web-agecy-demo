import { useMemo, useState } from 'react'
import BackgroundDecor from './components/BackgroundDecor'
import ContactSection from './components/ContactSection'
import DemoTracksSection from './components/DemoTracksSection'
import HeroSection from './components/HeroSection'
import NicheSelectorSection from './components/NicheSelectorSection'
import ProcessTestimonialsSection from './components/ProcessTestimonialsSection'
import ServicesSection from './components/ServicesSection'
import SiteFooter from './components/SiteFooter'
import SiteHeader from './components/SiteHeader'
import {
  demoTracks,
  nicheDemos,
  processFlow,
  servicePillars,
  testimonials,
  trustStats,
} from './data/siteData'

function App() {
  const [activeNiche, setActiveNiche] = useState('restaurant')

  const selectedNiche = useMemo(() => {
    return nicheDemos.find((demo) => demo.id === activeNiche) ?? nicheDemos[0]
  }, [activeNiche])

  return (
    <div className="relative overflow-hidden text-ink-900">
      <BackgroundDecor />

      <SiteHeader />

      <main id="top" className="relative z-10">
        <HeroSection trustStats={trustStats} />
        <NicheSelectorSection
          nicheDemos={nicheDemos}
          activeNiche={activeNiche}
          onNicheChange={setActiveNiche}
          selectedNiche={selectedNiche}
        />
        <ServicesSection servicePillars={servicePillars} />
        <DemoTracksSection demoTracks={demoTracks} />
        <ProcessTestimonialsSection
          processFlow={processFlow}
          testimonials={testimonials}
        />
        <ContactSection />
      </main>

      <SiteFooter />
    </div>
  )
}

export default App
