import { useRef, useState, type PointerEvent } from 'react'
import { CATEGORIES, moreProjects, projects, type Category, type Project, type SmallProject } from '../data/portfolio'
import Chart from './Chart'
import Critters from './Critters'
import Result from './Result'

type Item = (Project | SmallProject) & { id?: string }

const ORDER = ['Prior Authorization Agent', 'MedCite', 'Fake News Detector', 'NeuroScan AI', 'AI Image Detector', 'Clinical Summarization', 'Fed-Derma', 'DocQA-RAG', 'FL-DermaBench', 'FactLens']
const all: Item[] = [...projects, ...moreProjects].sort((a, b) => ORDER.indexOf(a.title) - ORDER.indexOf(b.title))

/** Pictures that come out beside a project when the mouse is on it. */
function Peek({ project }: { project: Project }) {
  const card = 'pointer-events-none absolute z-10 hidden rounded-xl bg-white p-3 opacity-0 shadow-[0_18px_40px_-14px_rgba(27,22,38,0.4)] transition duration-300 group-hover:opacity-100 group-focus-within:opacity-100 xl:block'
  return (
    <div aria-hidden="true">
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

function Row({ item }: { item: Item }) {
  const page = 'steps' in item
  return (
    <li className="rise group relative border-t border-line">
      {page && <Peek project={item} />}
      <a
        href={page ? `#/${item.id}` : item.github}
        {...(page ? {} : { target: '_blank', rel: 'noreferrer' })}
        className="block py-10 sm:py-12"
      >
        <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
          <h3 className="display text-3xl transition-transform duration-300 group-hover:translate-x-2 sm:text-[2.6rem]">{item.title}</h3>
          <span className="chip">{item.category}</span>
        </div>
        <p className="mt-4 max-w-[44em] text-soft">{item.description}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {item.technologies.slice(0, 5).map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>
        <p className="mt-5 font-semibold underline decoration-mark decoration-2 underline-offset-[5px] sm:hidden">{page ? 'See the project' : 'Code on GitHub'}</p>
      </a>
    </li>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState<Category | 'All'>('All')
  const pill = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState('')

  const follow = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse' || !pill.current) return
    pill.current.style.transform = `translate(${e.clientX + 16}px, ${e.clientY + 16}px)`
    const link = (e.target as Element).closest('a')
    setLabel(link ? (link.target ? 'Code on GitHub' : 'View') : '')
  }

  return (
    <section id="projects" className="mx-auto max-w-[820px] px-5 pt-24 sm:px-8 sm:pt-32">
      <div className="relative">
        <h2 className="display text-center text-6xl sm:text-7xl">Projects</h2>
        <Critters kinds={['bug']} gap={0} view={19} walk className="absolute -top-6 right-0 h-28 w-28 cursor-pointer sm:-top-10 sm:h-36 sm:w-36 lg:-right-24" />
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
      <ul className="mt-10" onPointerMove={follow} onPointerLeave={() => setLabel('')}>
        {all
          .filter((p) => filter === 'All' || p.category === filter)
          .map((p) => (
            <Row key={p.title} item={p} />
          ))}
      </ul>
      <p className="border-t border-line pt-6 text-[15px] text-soft">Every number comes from a saved result in the project’s repository. I built most of these with help from Claude, an AI assistant.</p>
      <div ref={pill} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-50">
        <span className={`display block rounded-full bg-ink px-4 py-2 text-sm text-white transition duration-200 ${label ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`}>{label || 'View'}</span>
      </div>
    </section>
  )
}
