import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import FocusAreas from './components/FocusAreas'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Education from './components/Education'
import Certifications from './components/Certifications'
import Leadership from './components/Leadership'
import CodingStats from './components/CodingStats'
import OpenToWork from './components/OpenToWork'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BackgroundGlow from './components/BackgroundGlow'

export default function App() {
  return (
    <div className="relative min-h-screen bg-ink-950 text-zinc-100 selection:bg-accent/30 selection:text-cyan-200">
      <BackgroundGlow />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-xl focus:bg-gradient-to-r focus:from-accent focus:to-cyan-400 focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-ink-950 shadow-lg shadow-accent/20"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main" className="relative z-10">
        <Hero />

        <div className="mx-auto max-w-6xl px-6">
          <div className="glowing-divider" />
        </div>

        <Projects />

        <div className="mx-auto max-w-6xl px-6">
          <div className="glowing-divider" />
        </div>

        <Experience />

        <div className="mx-auto max-w-6xl px-6">
          <div className="glowing-divider" />
        </div>

        <Skills />

        <div className="mx-auto max-w-6xl px-6">
          <div className="glowing-divider" />
        </div>

        <About />

        <div className="mx-auto max-w-6xl px-6">
          <div className="glowing-divider" />
        </div>

        <FocusAreas />

        <div className="mx-auto max-w-6xl px-6">
          <div className="glowing-divider" />
        </div>

        <Education />
        <Certifications />
        <Leadership />
        <CodingStats />
        <OpenToWork />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}
