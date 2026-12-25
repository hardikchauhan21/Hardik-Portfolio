import Chart from './Chart'
import { moreProjects, projects, type Project } from '../data/portfolio'

/** Shows the part between ** as highlighted text. */
function Result({ text }: { text: string }) {
  const [before, marked, after] = text.split('**')
  return (
    <p>
      {before}
      <mark className="marked">{marked}</mark>
      {after}
    </p>
  )
}

function Details({ project }: { project: Project }) {
  return (
    <details className="group mt-6 border-t border-line">
      <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-semibold [&::-webkit-details-marker]:hidden">
        How it works and what I learned
        <span aria-hidden="true" className="text-2xl font-normal leading-none transition-transform group-open:rotate-45">
          +
        </span>
      </summary>
      <div className="grid gap-x-12 gap-y-8 pb-8 pt-2 text-base md:grid-cols-3">
        <div>
          <h4 className="font-bold">Problem</h4>
          <p className="mt-2 text-soft">{project.problem}</p>
        </div>
        <div>
          <h4 className="font-bold">Approach</h4>
          <p className="mt-2 text-soft">{project.approach}</p>
        </div>
        <div>
          <h4 className="font-bold">What I learned</h4>
          <p className="mt-2 text-soft">{project.learned}</p>
        </div>
        <div className="md:col-span-3">
          <h4 className="font-bold">Steps</h4>
          <p className="mt-2 text-soft">{project.steps.join(' → ')}</p>
        </div>
      </div>
    </details>
  )
}

function CodeLink({ project }: { project: Project }) {
  return (
    <a href={project.github} target="_blank" rel="noreferrer" className="link font-semibold">
      Code<span className="sr-only"> of {project.title}</span> on GitHub
    </a>
  )
}

function MainProject({ project }: { project: Project }) {
  return (
    <article className="border-t border-ink pt-8 sm:pt-10">
      <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[5fr_7fr]">
        <div>
          <h3 className="text-3xl sm:text-4xl">{project.title}</h3>
          <p className="mt-5 text-soft">{project.description}</p>
          <div className="mt-5">
            <Result text={project.result} />
          </div>
          <p className="mt-5 text-[15px] text-soft">{project.technologies.join(', ')}</p>
          {project.note && <p className="mt-1 text-[15px] text-soft">{project.note}</p>}
          <p className="mt-6">
            <CodeLink project={project} />
          </p>
        </div>
        {project.figure && (
          <figure>
            <a
              href={project.figure.src}
              target="_blank"
              rel="noreferrer"
              className={`block p-3 sm:p-10 ${project.figure.field === 'sea' ? 'bg-sea' : 'bg-sunset'}`}
            >
              <img
                src={project.figure.src}
                width={project.figure.width}
                height={project.figure.height}
                alt={project.figure.alt}
                loading="lazy"
                className="h-auto w-full"
              />
            </a>
            <figcaption className="mt-3 text-[15px] text-soft">{project.figure.caption}</figcaption>
          </figure>
        )}
        {project.chart && (
          <div className="flex items-center self-start bg-night p-5 sm:p-10">
            <Chart kind={project.chart} />
          </div>
        )}
      </div>
      <Details project={project} />
    </article>
  )
}

function ResearchProject({ project }: { project: Project }) {
  return (
    <article className="border-t border-line pt-8">
      <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[7fr_5fr] lg:items-center">
        <div>
          <h3 className="text-2xl">{project.title}</h3>
          <p className="mt-3 text-soft">{project.description}</p>
          <div className="mt-3">
            <Result text={project.result} />
          </div>
          <p className="mt-4">
            <CodeLink project={project} />
          </p>
        </div>
        {project.chart && (
          <div className="max-w-lg lg:max-w-none">
            <Chart kind={project.chart} />
          </div>
        )}
      </div>
      <Details project={project} />
    </article>
  )
}

export default function Projects() {
  return (
    <>
      <section id="projects" className="wrap pt-20 sm:pt-28">
        <h2 className="text-4xl sm:text-5xl">Projects</h2>
        <div className="mt-10 space-y-16 sm:space-y-20">
          {projects
            .filter((p) => p.featured)
            .map((p) => (
              <MainProject key={p.id} project={p} />
            ))}
        </div>
      </section>

      <section id="research" className="wrap pt-20 sm:pt-28">
        <h2 className="text-4xl sm:text-5xl">Research</h2>
        <div className="mt-10 space-y-8">
          {projects
            .filter((p) => !p.featured)
            .map((p) => (
              <ResearchProject key={p.id} project={p} />
            ))}
        </div>
      </section>

      <section className="wrap pt-20 sm:pt-28">
        <h2 className="text-3xl">Smaller projects</h2>
        <ul className="mt-6 grid gap-x-16 md:grid-cols-2">
          {moreProjects.map((p) => (
            <li key={p.title} className="border-t border-line py-5">
              <a href={p.github} target="_blank" rel="noreferrer" className="link font-semibold">
                {p.title}
              </a>
              <p className="mt-1 text-soft">{p.description}</p>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[15px] text-soft">I built most of these projects with help from Claude, an AI assistant.</p>
      </section>
    </>
  )
}
