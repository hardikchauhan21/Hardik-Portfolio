import { GraduationCap } from 'lucide-react'
import Section from './Section'
import Reveal from './Reveal'
import { education } from '../data/portfolio'

export default function Education() {
  return (
    <Section id="education" label="Academics" heading="Education">
      <Reveal variant="scale">
        <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-ink-850/80 p-8 sm:p-10 backdrop-blur-xl transition-all duration-500 hover:border-accent/40 hover:bg-ink-800/90 hover:shadow-[0_15px_40px_rgba(56,189,248,0.15)]">
          <div
            aria-hidden="true"
            className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/10 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
          />
          <div className="flex flex-wrap items-start gap-6">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-accent/30 bg-gradient-to-br from-accent/20 to-indigo-500/20 text-accent shadow-md transition-transform duration-500 group-hover:scale-110">
              <GraduationCap size={30} aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">{education.university}</h3>
              <p className="mt-2 text-base font-medium text-accent">{education.degree}</p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <span className="rounded-xl border border-accent/30 bg-accent/10 px-4 py-1.5 text-xs font-semibold text-accent shadow-sm">
                  {education.graduation}
                </span>
                <span className="rounded-xl border border-white/15 bg-white/[0.04] px-4 py-1.5 text-xs font-semibold text-zinc-200">
                  {education.semester}
                </span>
                <span className="rounded-xl border border-white/15 bg-white/[0.04] px-4 py-1.5 font-mono text-xs text-zinc-400">
                  {education.period}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
