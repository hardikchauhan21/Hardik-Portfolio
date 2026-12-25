import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Github, ArrowUpRight, X } from 'lucide-react'
import Section from './Section'
import Reveal from './Reveal'
import ProjectVisual from './ProjectVisual'
import { moreProjects, projects, type Project } from '../data/portfolio'

function ArchitectureFlow({ steps }: { steps: string[] }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {steps.map((step, i) => (
        <span key={step} className="flex items-center gap-2">
          <span className="rounded-md border border-accent/25 bg-accent/5 px-3 py-1.5 font-mono text-xs text-accent">
            {step}
          </span>
          {i < steps.length - 1 && (
            <span className="text-zinc-600" aria-hidden="true">→</span>
          )}
        </span>
      ))}
    </div>
  )
}

function CaseStudy({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  // Rendered in <body> so that the navigation bar cannot cover it.
  return createPortal(
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-ink-950/85 backdrop-blur-md p-0 sm:p-6 sm:items-center animate-fade-up"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} case study`}
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-accent/30 bg-ink-900/95 shadow-[0_0_50px_rgba(0,0,0,0.8)] backdrop-blur-2xl sm:rounded-3xl animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-ink-900/90 px-6 py-4 backdrop-blur-xl">
          <div>
            <h3 className="text-xl font-extrabold text-white">{project.title}</h3>
            <p className="text-xs font-semibold text-accent">{project.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="rounded-xl border border-white/10 p-2 text-zinc-400 transition hover:border-accent/40 hover:bg-white/10 hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        <div className="space-y-8 px-6 py-6 sm:px-8">
          <div>
            <p className="section-label">Overview</p>
            <p className="mt-3 text-zinc-300">{project.description}</p>
          </div>

          <div>
            <p className="section-label">Problem</p>
            <p className="mt-3 leading-relaxed text-zinc-400">{project.problem}</p>
          </div>

          <div>
            <p className="section-label">Approach</p>
            <p className="mt-3 leading-relaxed text-zinc-400">{project.approach}</p>
          </div>

          <div>
            <p className="section-label">Architecture</p>
            <div className="mt-4">
              <ArchitectureFlow steps={project.architecture} />
            </div>
          </div>

          <div>
            <p className="section-label">Key Features</p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {project.features.map((f) => (
                <li key={f} className="flex gap-2.5 text-sm text-zinc-300">
                  <span className="mt-[7px] h-1 w-3 shrink-0 rounded-full bg-accent/50" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="section-label">Technologies</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.technologies.map((t) => (
                <span key={t} className="rounded-md border border-white/10 bg-white/[0.02] px-2.5 py-1 font-mono text-xs text-zinc-300">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {project.keyResults.map((r) => (
              <div key={r.label} className="rounded-xl border border-accent/20 bg-accent/5 px-5 py-4">
                <p className="font-mono text-2xl font-semibold text-accent">{r.value}</p>
                <p className="mt-1 text-xs text-zinc-400">{r.label}</p>
              </div>
            ))}
          </div>

          <div>
            <p className="section-label">What I Learned</p>
            <p className="mt-3 leading-relaxed text-zinc-400">{project.learned}</p>
          </div>

          {project.disclaimer && (
            <p className="rounded-lg border border-amber-400/20 bg-amber-400/5 px-4 py-3 text-xs text-amber-200/80">
              {project.disclaimer}
            </p>
          )}
          {project.scopeNote && (
            <p className="rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-xs text-zinc-500">
              {project.scopeNote}
            </p>
          )}

          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-accent/50 hover:text-accent"
          >
            <Github size={15} aria-hidden="true" />
            View on GitHub
          </a>
        </div>
      </div>
    </div>,
    document.body,
  )
}

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null)
  const featured = projects.filter((p) => p.featured)
  const research = projects.filter((p) => !p.featured)

  return (
    <Section
      id="projects"
      label="Portfolio"
      heading="Selected Work"
      subheading="Healthcare AI that shows its evidence. Each project comes with tests, results and known limits."
    >
      <div className="space-y-10">
        {featured.map((project, i) => (
          <Reveal key={project.id} delay={i * 120} variant="scale">
            <article className="group relative overflow-hidden rounded-3xl border border-white/10 bg-ink-850/80 backdrop-blur-xl transition-all duration-500 hover:border-accent/40 hover:bg-ink-800/90 hover:shadow-[0_15px_40px_rgba(56,189,248,0.15)] hover:-translate-y-1.5">
              {/* Card top ambient gradient glow on hover */}
              <div className="pointer-events-none absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-accent/20 via-cyan-400/20 to-indigo-500/20 opacity-0 blur-lg transition duration-500 group-hover:opacity-100" />

              <div className="relative grid lg:grid-cols-[0.95fr_1.05fr]">
                {/* visual side */}
                <div className="relative flex flex-col justify-between border-b border-white/10 bg-ink-950/90 p-6 sm:p-7 lg:border-b-0 lg:border-r">
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="font-mono text-[11px] tracking-wider text-accent font-semibold uppercase">
                        {project.category}
                      </span>
                      <span className="rounded-full border border-emerald-400/40 bg-emerald-400/10 px-3 py-0.5 font-mono text-[11px] font-bold text-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.2)]">
                        {project.badge}
                      </span>
                    </div>
                    <div className="flex flex-1 items-center transition-transform duration-500 group-hover:scale-[1.02]">
                      <ProjectVisual variant={project.visual} />
                    </div>
                  </div>

                  {/* Inline architecture pipeline preview */}
                  <div className="mt-5 rounded-2xl border border-white/10 bg-ink-900/80 p-4 shadow-inner">
                    <p className="font-mono text-[10px] tracking-wider text-zinc-400 uppercase mb-2 font-bold">
                      Pipeline Architecture
                    </p>
                    <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
                      {project.architecture.map((step, idx) => (
                        <span key={step} className="flex items-center gap-1.5">
                          <span className="rounded-lg bg-accent/10 border border-accent/30 px-2.5 py-1 text-accent font-semibold shadow-sm">
                            {step}
                          </span>
                          {idx < project.architecture.length - 1 && (
                            <span className="text-zinc-500 text-xs">→</span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* content side */}
                <div className="p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="text-2xl sm:text-3xl font-extrabold text-white transition-colors duration-300 group-hover:text-cyan-200">
                          {project.title}
                        </h3>
                        <p className="mt-1.5 text-sm font-semibold text-accent">{project.subtitle}</p>
                      </div>
                    </div>

                    <p className="mt-4 leading-relaxed text-zinc-300 text-sm sm:text-base">{project.description}</p>

                    {/* Key metrics grid */}
                    <div className="mt-6 grid grid-cols-2 gap-3">
                      {project.keyResults.map((r) => (
                        <div key={r.label} className="rounded-2xl border border-accent/30 bg-accent/10 px-4 py-3 shadow-inner">
                          <p className="font-mono text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-accent to-cyan-200">{r.value}</p>
                          <p className="text-xs text-zinc-300 font-semibold mt-0.5">{r.label}</p>
                        </div>
                      ))}
                    </div>

                    {/* Key features preview */}
                    <div className="mt-6">
                      <p className="font-mono text-[10px] tracking-wider text-zinc-400 uppercase mb-2.5 font-bold">
                        Key Capabilities
                      </p>
                      <ul className="grid gap-2 sm:grid-cols-2 text-xs sm:text-sm text-zinc-300">
                        {project.features.slice(0, 4).map((f) => (
                          <li key={f} className="flex items-start gap-2">
                            <span className="mt-[7px] h-1.5 w-1.5 rounded-full bg-accent shrink-0 shadow-[0_0_8px_rgba(56,189,248,0.6)]" aria-hidden="true" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tech stack tags */}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.technologies.map((t) => (
                        <span key={t} className="rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-xs text-zinc-300 transition-colors group-hover:border-accent/30">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                    {project.disclaimer && (
                      <p className="text-xs text-amber-300/90 font-medium">
                        {project.disclaimer}
                      </p>
                    )}
                    {project.scopeNote && (
                      <p className="text-xs text-zinc-400 font-mono">
                        {project.scopeNote}
                      </p>
                    )}
                    <div className="flex items-center gap-3 ml-auto">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-secondary-glow inline-flex items-center gap-2 text-xs py-2.5 px-4"
                      >
                        <Github size={15} aria-hidden="true" />
                        GitHub
                      </a>
                      <button
                        type="button"
                        onClick={() => setSelected(project)}
                        className="btn-gradient inline-flex items-center gap-2 text-xs py-2.5 px-4"
                      >
                        Case Study
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {/* research: smaller cards, same case study */}
      <h3 className="mt-20 text-2xl font-bold text-white">Research</h3>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {research.map((project, i) => (
          <Reveal key={project.id} delay={i * 80} variant="scale" className="h-full">
            <article className="flex h-full flex-col rounded-3xl border border-white/10 bg-ink-850/80 p-6 backdrop-blur-xl transition-colors duration-300 hover:border-accent/40">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">{project.category}</p>
              <h4 className="mt-2 text-xl font-bold text-white">{project.title}</h4>
              <div className="mt-4 rounded-2xl border border-white/10 bg-ink-950/90 p-3">
                <ProjectVisual variant={project.visual} />
              </div>
              <p className="mt-4 text-sm leading-relaxed text-zinc-300">{project.description}</p>
              <div className="mt-auto flex items-center gap-3 pt-6">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title} on GitHub`}
                  className="btn-secondary-glow inline-flex items-center gap-2 text-xs py-2.5 px-4"
                >
                  <Github size={15} aria-hidden="true" />
                  GitHub
                </a>
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  aria-label={`${project.title} case study`}
                  className="btn-secondary-glow inline-flex items-center gap-2 text-xs py-2.5 px-4"
                >
                  Case Study
                  <ArrowUpRight size={15} aria-hidden="true" />
                </button>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <h3 className="mt-20 text-2xl font-bold text-white">More projects</h3>
      <ul className="mt-6 grid gap-x-10 sm:grid-cols-2">
        {moreProjects.map((project) => (
          <li key={project.title} className="border-t border-white/10">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="group flex items-start justify-between gap-4 py-5"
            >
              <span>
                <span className="block font-bold text-white transition-colors group-hover:text-accent">{project.title}</span>
                <span className="mt-1 block text-sm text-zinc-400">{project.description}</span>
              </span>
              <ArrowUpRight size={18} className="mt-1 shrink-0 text-zinc-500 transition-colors group-hover:text-accent" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-10 text-sm text-zinc-500">
        I built most of these with help from Claude, an AI assistant.
      </p>

      {selected && <CaseStudy project={selected} onClose={() => setSelected(null)} />}
    </Section>
  )
}
