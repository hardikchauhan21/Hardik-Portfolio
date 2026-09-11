import { Users, Trophy } from 'lucide-react'
import Section from './Section'
import Reveal from './Reveal'
import { leadership } from '../data/portfolio'

const icons = [Trophy, Users]

export default function Leadership() {
  return (
    <Section id="leadership" label="Beyond Code" heading="Leadership & Activities">
      <div className="grid gap-6 md:grid-cols-2">
        {leadership.map((item, i) => {
          const Icon = icons[i % icons.length]
          return (
            <Reveal key={item.title} delay={i * 100} variant="scale">
              <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-ink-850/80 p-7 backdrop-blur-xl transition-all duration-500 hover:border-accent/40 hover:bg-ink-800/90 hover:shadow-[0_10px_35px_rgba(56,189,248,0.15)] hover:-translate-y-1.5 h-full">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-accent/30 bg-gradient-to-br from-accent/20 to-indigo-500/20 text-accent transition-transform duration-500 group-hover:scale-110">
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white transition-colors duration-300 group-hover:text-cyan-200">{item.title}</h3>
                    <p className="text-sm font-semibold text-accent">{item.role}</p>
                  </div>
                </div>
                {item.details && (
                  <ul className="mt-6 space-y-2.5">
                    {item.details.map((d) => (
                      <li key={d} className="flex items-center gap-3 text-sm text-zinc-300">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                        {d}
                      </li>
                    ))}
                  </ul>
                )}
                {item.note && <p className="mt-5 text-sm leading-relaxed text-zinc-300 font-normal">{item.note}</p>}
              </div>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
