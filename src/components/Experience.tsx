import { ShieldAlert } from 'lucide-react'
import Section from './Section'
import Reveal from './Reveal'
import { experience } from '../data/portfolio'

export default function Experience() {
  return (
    <Section id="experience" label="Career" heading="Experience">
      <ol className="relative space-y-12 border-l border-white/10 pl-8 sm:pl-12">
        {experience.map((exp, i) => (
          <li key={exp.id} className="relative">
            {/* timeline node */}
            <span
              aria-hidden="true"
              className={`absolute -left-[41px] sm:-left-[57px] top-1.5 h-4 w-4 rounded-full border-2 ${
                exp.id === 'ibm'
                  ? 'border-accent bg-accent shadow-[0_0_14px_rgba(56,189,248,0.6)]'
                  : exp.id === 'quibble'
                  ? 'border-sky-400 bg-ink-950 shadow-[0_0_8px_rgba(56,189,248,0.3)]'
                  : 'border-zinc-700 bg-ink-950'
              }`}
            />
            <Reveal delay={i * 100}>
              <article
                className={`card p-6 sm:p-8 transition-all ${
                  exp.id === 'ibm'
                    ? 'border-accent/30 bg-gradient-to-br from-ink-850 to-ink-900 shadow-lg shadow-accent/5'
                    : exp.id === 'quibble'
                    ? 'border-white/10 bg-ink-850 hover:border-accent/20'
                    : 'border-white/5 bg-ink-900/60 opacity-80'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      {exp.id === 'ibm' && (
                        <span className="rounded-full border border-accent/40 bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-accent uppercase">
                          Featured AI Engineering Internship
                        </span>
                      )}
                      {exp.id === 'quibble' && (
                        <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] font-medium text-zinc-400 uppercase">
                          ML &amp; GenAI Internship
                        </span>
                      )}
                    </div>
                    <h3 className={`${exp.id === 'ibm' ? 'text-2xl font-extrabold text-white' : 'text-xl font-bold text-white'}`}>
                      {exp.role}
                    </h3>
                    <p className="mt-0.5 text-base font-semibold text-accent">{exp.company}</p>
                  </div>
                  <time className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1 font-mono text-xs text-zinc-300">
                    {exp.period}
                  </time>
                </div>

                <p className="mt-4 max-w-3xl leading-relaxed text-zinc-300 text-sm">{exp.description}</p>

                {/* Impact / Metric Callout Box for IBM */}
                {exp.id === 'ibm' && (
                  <div className="mt-5 rounded-xl border border-accent/20 bg-accent/5 p-4 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="font-mono text-[11px] tracking-wider text-accent uppercase font-semibold">
                        Key Project Impact — NeuroScan AI
                      </p>
                      <p className="text-xs text-zinc-300 mt-0.5">
                        Deep Learning Medical Tumor Detection System (Brain MRI &amp; Breast Ultrasound)
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <span className="font-mono text-2xl font-extrabold text-accent">98%</span>
                        <span className="block text-[10px] font-mono text-zinc-400 uppercase">Test Accuracy</span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="mt-6">
                  <p className="font-mono text-xs tracking-[0.2em] text-zinc-500 uppercase font-semibold">
                    {exp.highlights.title}
                  </p>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {exp.highlights.items.map((item) => (
                      <li key={item} className="flex gap-2.5 text-xs sm:text-sm text-zinc-200">
                        <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className={`rounded-md border px-2.5 py-1 font-mono text-xs ${
                        exp.id === 'ibm'
                          ? 'border-accent/30 bg-accent/10 text-accent font-medium'
                          : 'border-white/10 bg-white/[0.03] text-zinc-300'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {exp.outcome && (
                  <p className="mt-5 rounded-lg border border-accent/15 bg-accent/5 px-4 py-3 text-xs sm:text-sm text-zinc-300 leading-relaxed">
                    <strong className="text-accent font-semibold">Outcome: </strong>
                    {exp.outcome}
                  </p>
                )}

                {exp.disclaimer && (
                  <p className="mt-4 flex items-center gap-2 text-xs text-amber-300/80">
                    <ShieldAlert size={14} className="text-amber-400 shrink-0" aria-hidden="true" />
                    {exp.disclaimer}
                  </p>
                )}
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
