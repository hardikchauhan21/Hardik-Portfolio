import { projects, type Project } from '../data/portfolio'
import Chart from './Chart'
import Grow from './Grow'
import Letters from './Letters'
import Result from './Result'
import { useSeen } from '../motion'

function Picture({ project }: { project: Project }) {
  if (project.figure)
    return (
      <figure className="relative mx-auto max-w-[760px]">
        <div className="relative">
          <div aria-hidden="true" className="absolute inset-0 -rotate-3 rounded-2xl bg-mark" />
          <a href={project.figure.src} target="_blank" rel="noreferrer" className="relative block rotate-1 rounded-2xl bg-white p-3 shadow-[0_30px_60px_-24px_rgba(27,22,38,0.45)] transition-transform duration-300 hover:rotate-0 sm:p-7">
            <img src={project.figure.src} width={project.figure.width} height={project.figure.height} alt={project.figure.alt} className="h-auto w-full" />
          </a>
        </div>
        <figcaption className="mt-12 text-center text-[15px] text-soft">{project.figure.caption}</figcaption>
      </figure>
    )
  const dark = project.chart === 'scan'
  return (
    <div className="relative mx-auto max-w-[760px]">
      <div aria-hidden="true" className="absolute inset-0 -rotate-2 rounded-2xl bg-mark" />
      <div className={`relative rounded-2xl p-6 shadow-[0_30px_60px_-24px_rgba(27,22,38,0.45)] sm:p-12 ${dark ? 'bg-night' : 'bg-white'}`}>
        <Grow>
          <Chart kind={project.chart!} />
        </Grow>
      </div>
    </div>
  )
}

export default function ProjectPage({ project }: { project: Project }) {
  const [steps, seen] = useSeen<HTMLOListElement>()
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  return (
    <article className="pt-28 sm:pt-36">
      <div className="wrap">
        <a href="#projects" className="link">
          All projects
        </a>
        <h1 className="display mt-8 text-center text-[clamp(3rem,10.5vw,8.5rem)]"><Letters text={project.title} drop /></h1>
        <p className="mt-4 text-center text-xl text-soft sm:text-2xl">{project.kind}</p>
        <div className="mt-14 sm:mt-16">
          <Picture project={project} />
        </div>

        <div className="mx-auto mt-20 max-w-[760px]">
          <Result live text={project.result} className="text-2xl font-medium leading-snug sm:text-[2rem] sm:leading-[1.35]" />
          <p className="mt-6 text-lg text-soft">{project.description}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href={project.github} target="_blank" rel="noreferrer" className="btn">
              Code on GitHub
            </a>
            <ul className="flex flex-wrap gap-2">
              {project.technologies.map((t) => (
                <li key={t} className="chip">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-20 grid gap-x-16 gap-y-12 md:grid-cols-3">
          {(
            [
              ['The problem', project.problem],
              ['What I built', project.approach],
              ['What I learned', project.learned],
            ] as const
          ).map(([title, text]) => (
            <section key={title} className="rise">
              <h2 className="display text-3xl">
                <Letters text={title} />
              </h2>
              <p className="mt-4 text-soft">{text}</p>
            </section>
          ))}
        </div>

        <section className="mt-20">
          <h2 className="display text-3xl"><Letters text="How it runs" /></h2>
          <ol ref={steps} className={`run ${seen ? 'in' : ''} mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6`}>
            {project.steps.map((s, i) => (
              <li key={s} className="rounded-xl border border-line bg-white p-4" style={{ animationDelay: `${i * 0.55}s` }}>
                <span className="display block text-xl text-[#b4552a]">{i + 1}</span>
                <span className="mt-2 block font-semibold leading-snug">{s}</span>
              </li>
            ))}
          </ol>
          {project.note && <p className="mt-6 text-[15px] text-soft">{project.note}</p>}
        </section>
      </div>

      <a href={`#/${next.id}`} className="group mt-24 block bg-mark py-16 text-center text-ink sm:py-20">
        <span className="font-semibold">Next project</span>
        <span className="display mt-2 block px-5 text-5xl transition-transform duration-300 group-hover:scale-[1.03] sm:text-7xl">{next.title}</span>
      </a>
    </article>
  )
}
