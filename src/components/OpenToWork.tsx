import { ArrowRight } from 'lucide-react'
import Reveal from './Reveal'
import { openToWorkTags, personal } from '../data/portfolio'

export default function OpenToWork() {
  return (
    <section aria-label="Open to opportunities" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal variant="scale">
          <div className="group relative overflow-hidden rounded-3xl border border-accent/30 bg-gradient-to-br from-ink-850 via-ink-900 to-ink-850 p-8 sm:p-16 text-center shadow-[0_15px_50px_rgba(56,189,248,0.15)] backdrop-blur-xl">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-30"
              style={{
                backgroundImage: 'radial-gradient(circle at 30% 20%, rgba(56,189,248,0.25), transparent 50%), radial-gradient(circle at 80% 80%, rgba(129,140,248,0.2), transparent 50%)',
              }}
            />
            <div className="relative z-10">
              <div className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 text-xs font-bold text-emerald-400 shadow-sm mb-3">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse-dot" />
                Availability Status
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
                Open to <span className="gradient-text-vibrant">opportunities</span>
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-zinc-300">
                Currently open to AI/ML and Software Engineering opportunities where I can build,
                learn, and contribute to real-world systems.
              </p>
              <ul className="mt-8 flex flex-wrap justify-center gap-3">
                {openToWorkTags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-xl border border-accent/30 bg-accent/10 px-4 py-2 text-sm font-semibold text-accent shadow-sm transition-transform duration-300 hover:scale-105"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
              <a
                href={`mailto:${personal.email}`}
                className="btn-gradient group mt-10 inline-flex items-center gap-2.5 px-8 py-4 text-base"
              >
                Get in Touch
                <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
