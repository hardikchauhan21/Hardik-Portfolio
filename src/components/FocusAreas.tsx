import { Brain, Network, Eye, Sparkles, MessageSquareCode, Cpu } from 'lucide-react'
import Section from './Section'
import Reveal from './Reveal'
import { focusAreas } from '../data/portfolio'

const icons = [Brain, Network, Eye, Sparkles, MessageSquareCode, Cpu]

export default function FocusAreas() {
  return (
    <Section id="focus" label="Focus" heading="Areas of Focus">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {focusAreas.map((area, i) => {
          const Icon = icons[i % icons.length]
          return (
            <Reveal key={area.title} delay={i * 80} variant="scale">
              <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-ink-850/80 p-7 backdrop-blur-xl transition-all duration-500 hover:border-accent/40 hover:bg-ink-800/90 hover:shadow-[0_10px_35px_rgba(56,189,248,0.15)] hover:-translate-y-1.5 h-full">
                {/* Gradient icon box */}
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-accent/30 bg-gradient-to-br from-accent/20 to-indigo-500/20 text-accent transition-all duration-500 group-hover:scale-110 group-hover:border-accent/60 group-hover:shadow-[0_0_20px_rgba(56,189,248,0.4)]">
                  <Icon size={22} aria-hidden="true" />
                </div>
                <h3 className="mt-6 text-xl font-bold text-white transition-colors duration-300 group-hover:text-cyan-200">{area.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">{area.description}</p>
              </div>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
