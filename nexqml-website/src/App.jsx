import Navbar from './components/Navbar'
import ThreeResearchScene from './components/ThreeResearchScene'
import Hero from './components/Hero'
import MissionStrip from './components/MissionStrip'
import FocusAreas from './components/FocusAreas'
import Methodology from './components/Methodology'
import TechStack from './components/TechStack'
import Publications from './components/Publications'
import Activities from './components/Activities'
import Collaboration from './components/Collaboration'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { useEffect } from 'react'

export default function App() {
  // Intersection Observer for .fade-up elements
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    document.querySelectorAll('.fade-up').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <ThreeResearchScene />
      <Navbar />
      <main>
        <Hero />
        <MissionStrip />
        <FocusAreas />
        <Methodology />
        <TechStack />
        <Publications />
        <Activities />
        <Collaboration />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
