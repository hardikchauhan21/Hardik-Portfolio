import { BadgeCheck } from 'lucide-react'
import Section from './Section'
import Reveal from './Reveal'
import { certifications } from '../data/portfolio'

export default function Certifications() {
  return (
    <Section id="certifications" label="Credentials" heading="Certifications & Learning">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert, i) => (
          <Reveal key={cert.title} delay={(i % 3) * 80} variant="scale">
            <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-ink-850/80 p-6 backdrop-blur-xl transition-all duration-500 hover:border-accent/40 hover:bg-ink-800/90 hover:shadow-[0_10px_30px_rgba(56,189,248,0.12)] hover:-translate-y-1.5">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent transition-transform duration-300 group-hover:scale-110">
                    <BadgeCheck size={22} aria-hidden="true" />
                  </div>
                  <time className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-zinc-400 font-medium">{cert.date}</time>
                </div>
                <h3 className="mt-5 text-lg font-bold leading-snug text-white transition-colors duration-300 group-hover:text-cyan-200">{cert.title}</h3>
                <p className="mt-1.5 text-sm font-semibold text-accent">{cert.issuer}</p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">{cert.description}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
