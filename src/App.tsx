import { useEffect, useLayoutEffect, useState } from 'react'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Nav from './components/Nav'
import ProjectPage from './components/ProjectPage'
import Projects from './components/Projects'
import { personal, projects } from './data/portfolio'

/** `#/medcite` is a project page. Any other hash is a place on the home page. */
const read = () => window.location.hash

export default function App() {
  const [hash, setHash] = useState(read)
  useEffect(() => {
    const change = () => setHash(read())
    window.addEventListener('hashchange', change)
    return () => window.removeEventListener('hashchange', change)
  }, [])

  const project = hash.startsWith('#/') ? projects.find((p) => p.id === hash.slice(2)) : undefined

  useLayoutEffect(() => {
    document.title = project ? `${project.title}, ${personal.name}` : `${personal.name}, AI/ML Engineer`
    const place = !project && hash.length > 1 && !hash.startsWith('#/') ? document.getElementById(hash.slice(1)) : null
    if (project) window.scrollTo({ top: 0, behavior: 'instant' })
    else if (place) place.scrollIntoView()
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
            <Projects />
            <About />
          </>
        )}
        <Contact />
      </main>
      <Footer />
    </>
  )
}
