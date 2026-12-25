import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Nav from './components/Nav'
import ProjectPage from './components/ProjectPage'
import Projects from './components/Projects'
import Strips from './components/Strips'
import Wipe from './components/Wipe'
import { personal, projects } from './data/portfolio'
import { calm } from './motion'

/** `#/medcite` is a project page. Any other hash is a place on the home page. */
const read = () => window.location.hash
const page = (hash: string) => (hash.startsWith('#/') ? hash : '')

export default function App() {
  const [hash, setHash] = useState(read)
  const [wipe, setWipe] = useState<'cover' | 'open'>()
  const shown = useRef(hash)
  shown.current = hash
  useEffect(() => {
    let timer = 0
    const change = () => {
      window.clearTimeout(timer)
      if (calm() || page(read()) === page(shown.current)) {
        setWipe(undefined)
        return setHash(read())
      }
      // Blocks cover the screen, the page changes behind them, and they leave.
      setWipe('cover')
      timer = window.setTimeout(() => {
        setHash(read())
        setWipe('open')
        timer = window.setTimeout(() => setWipe(undefined), 700)
      }, 560)
    }
    window.addEventListener('hashchange', change)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('hashchange', change)
    }
  }, [])

  const project = hash.startsWith('#/') ? projects.find((p) => p.id === hash.slice(2)) : undefined

  const last = useRef('')
  useLayoutEffect(() => {
    const samePage = last.current === page(hash)
    last.current = page(hash)
    document.title = project ? `${project.title}, ${personal.name}` : `${personal.name}, AI/ML Engineer`
    const place = !project && hash.length > 1 && !hash.startsWith('#/') ? document.getElementById(hash.slice(1)) : null
    if (project) window.scrollTo({ top: 0, behavior: 'instant' })
    else if (place) place.scrollIntoView({ behavior: samePage ? 'auto' : 'instant' })
  }, [hash, project])

  return (
    <>
      <a href="#projects" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
        Skip to projects
      </a>
      <Nav />
      <main>
        {project ? (
          <ProjectPage key={project.id} project={project} />
        ) : (
          <>
            <Hero />
            <Strips />
            <Projects />
            <About />
          </>
        )}
        <Contact />
      </main>
      <Footer />
      {wipe && <Wipe phase={wipe} />}
    </>
  )
}
