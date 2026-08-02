import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustedCompanies from './components/TrustedCompanies'
import ArchitectureOverview from './components/ArchitectureOverview'
import DataFlowDiagram from './components/DataFlowDiagram'
import PlatformModules from './components/PlatformModules'
import ConnectorsSection from './components/ConnectorsSection'
import EnterpriseFeatures from './components/EnterpriseFeatures'
import SecuritySection from './components/SecuritySection'
import PricingPreview from './components/PricingPreview'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'

export default function App() {
  useEffect(() => {
    // Smooth scroll behavior and mouse movement effects
    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX
      const y = e.clientY

      // Update cursor glow effect
      const elements = document.querySelectorAll('.glow-element')
      elements.forEach((el) => {
        const rect = (el as HTMLElement).getBoundingClientRect()
        const distance = Math.hypot(
          x - (rect.left + rect.width / 2),
          y - (rect.top + rect.height / 2)
        )

        if (distance < 300) {
          const glow = Math.max(0, 40 - distance / 10)
          (el as HTMLElement).style.boxShadow = `0 0 ${glow}px rgba(124, 58, 237, ${glow / 40})`
        } else {
          (el as HTMLElement).style.boxShadow = '0 0 20px rgba(124, 58, 237, 0.25)'
        }
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div className="bg-mei-bg text-mei-text overflow-x-hidden">
      <div className="animated-bg" />
      <Navbar />
      <Hero />
      <TrustedCompanies />
      <ArchitectureOverview />
      <DataFlowDiagram />
      <PlatformModules />
      <ConnectorsSection />
      <EnterpriseFeatures />
      <SecuritySection />
      <PricingPreview />
      <FinalCTA />
      <Footer />
    </div>
  )
}
