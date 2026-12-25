import { useRef, useState, type PointerEvent } from 'react'
import { CATEGORIES, projects, type Category, type Project } from '../data/portfolio'
import Chart from './Chart'
import Critters from './Critters'
import Letters from './Letters'
import Result from './Result'

const ORDER = ['Prior Authorization Agent', 'MedCite', 'NeuroScan AI', 'Clinical Summarization', 'Fed-Derma', 'FL-DermaBench']
const all = [...projects].sort((a, b) => ORDER.indexOf(a.title) - ORDER.indexOf(b.title))

/** Pictures that come out beside a project when the mouse is on it. */
function Peek({ project }: { project: Project }) {
  const card = 'pointer-events-none absolute z-10 hidden rounded-xl bg-white p-3 opacity-0 shadow-[0_18px_40px_-14px_rgba(27,22,38,0.4)] transition duration-300 group-hover:opacity-100 group-focus-within:opacity-100 xl:block'
  return (
    <div aria-hidden="true" className="peek">
      <div className={`${card} -left-[15.5rem] top-2 w-56 translate-x-10 rotate-0 group-hover:translate-x-0 group-hover:-rotate-6 group-focus-within:translate-x-0`}>
        {project.figure ? (
          <img src={project.figure.src} alt="" width={project.figure.width} height={project.figure.height} loading="lazy" className="rounded-md" />
        ) : (
          <div className={project.chart === 'scan' ? 'rounded-md bg-night p-3' : 'p-1'}>
            <Chart kind={project.chart!} />
          </div>
        )}
      </div>
      <div className={`${card} -right-[14.5rem] top-10 w-52 -translate-x-10 group-hover:translate-x-0 group-hover:rotate-[5deg] group-focus-within:translate-x-0`}>
        <Result text={project.result} className="text-sm leading-relaxed" />
      </div>
    </div>
  )
}

function Row({ project }: { project: Project }) {
  return (
    <li className="rise group relative border-t border-line">
      <Peek project={project} />
      <a href={`#/${project.id}`} className="block py-10 sm:py-12">
        <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
          <h3 className="display text-3xl transition-transform duration-300 group-hover:translate-x-2 sm:text-[2.6rem]">{project.title}</h3>
          <span className="chip">{project.category}</span>
        </div>
        <p className="mt-4 max-w-[44em] text-soft">{project.description}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {project.technologies.slice(0, 5).map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>
        <p className="mt-5 font-semibold underline decoration-mark decoration-2 underline-offset-[5px] sm:hidden">See the project</p>
      </a>
    </li>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState<Category | 'All'>('All')
  const pill = useRef<HTMLDivElement>(null)
  const [over, setOver] = useState(false)

  const follow = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || !pill.current) return
    // The pictures beside a project lean with the mouse.
    e.currentTarget.style.setProperty('--x', ((e.clientX / window.innerWidth) * 2 - 1).toFixed(3))
    e.currentTarget.style.setProperty('--y', ((e.clientY / window.innerHeight) * 2 - 1).toFixed(3))
    pill.current.style.transform = `translate(${e.clientX + 16}px, ${e.clientY + 16}px)`
    setOver(!!(e.target as Element).closest('a'))
  }

  return (
    <section id="projects" className="mx-auto max-w-[820px] px-5 pt-24 sm:px-8 sm:pt-32">
      <div className="relative">
        <h2 className="display text-center text-6xl sm:text-7xl"><Letters text="Projects" /></h2>
        <Critters kinds={['bug']} gap={0} view={19} walk className="absolute -right-2 -top-14 h-24 w-24 cursor-pointer sm:-top-10 sm:h-36 sm:w-36 lg:-right-24" />
      </div>
      <div role="group" aria-label="Filter projects" className="mt-12 flex flex-wrap gap-2">
        {(['All', ...CATEGORIES] as const).map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={filter === c}
            onClick={() => setFilter(c)}
            className={`rounded-full border px-4 py-1.5 text-[15px] font-medium transition-colors ${filter === c ? 'border-mark bg-mark text-ink' : 'border-line bg-white text-soft hover:border-ink hover:text-ink'}`}
          >
            {c}
          </button>
        ))}
      </div>
      <ul className="mt-10" onPointerMove={follow} onPointerLeave={() => setOver(false)}>
        {all
          .filter((p) => filter === 'All' || p.category === filter)
          .map((p) => (
            <Row key={p.id} project={p} />
          ))}
      </ul>
      <div ref={pill} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-50">
        <span className={`display block rounded-full bg-ink px-4 py-2 text-sm text-white transition duration-200 ${over ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`}>View</span>
      </div>
    </section>
  )
}
