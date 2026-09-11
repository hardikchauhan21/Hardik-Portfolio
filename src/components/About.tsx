import { MapPin, Briefcase } from 'lucide-react'
import Section from './Section'
import Reveal from './Reveal'
import { personal } from '../data/portfolio'

export default function About() {
  return (
    <Section id="about" label="About Me" heading="Building intelligent systems with purpose.">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        {/* Portrait + profile card */}
        <Reveal variant="scale">
          <div className="relative mx-auto max-w-sm">
            <div className="group relative overflow-hidden rounded-3xl border border-accent/30 p-1.5 bg-gradient-to-br from-accent/30 via-cyan-400/10 to-indigo-500/30 shadow-[0_10px_35px_rgba(56,189,248,0.15)] transition-transform duration-500 hover:scale-[1.02]">
              <div className="overflow-hidden rounded-2xl bg-ink-950">
                <img
                  src={personal.portrait}
                  alt={`Portrait of ${personal.name}`}
                  className="aspect-[5/6] w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                  onError={(e) => {
                    ;(e.target as HTMLImageElement).style.display = 'none'
                    ;(e.target as HTMLImageElement).parentElement!.classList.add(
                      'flex', 'items-center', 'justify-center', 'bg-ink-800', 'aspect-[5/6]',
                    )
                  }}
                />
              </div>
            </div>

            <div className="card card-hover mt-6 p-6 backdrop-blur-xl">
              <p className="text-xl font-extrabold text-white">{personal.name}</p>
              <p className="mt-0.5 text-sm font-semibold text-accent">{personal.title}</p>
              <dl className="mt-5 space-y-3.5 text-sm">
                <div className="flex justify-between gap-4 border-b border-white/5 pb-2">
                  <dt className="text-zinc-400 font-mono text-xs uppercase">Degree</dt>
                  <dd className="text-right text-zinc-200 font-medium">B.Tech CSE (AI/ML)</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/5 pb-2">
                  <dt className="text-zinc-400 font-mono text-xs uppercase">University</dt>
                  <dd className="text-right text-zinc-200 font-medium">UPES Dehradun</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/5 pb-2">
                  <dt className="text-zinc-400 font-mono text-xs uppercase">Class of</dt>
                  <dd className="text-right text-zinc-200 font-medium">2027 · 7th Semester</dd>
                </div>
                <div className="flex items-start justify-between gap-4 border-b border-white/5 pb-2">
                  <dt className="flex items-center gap-1.5 text-zinc-400 font-mono text-xs uppercase">
                    <MapPin size={13} className="text-accent" aria-hidden="true" /> Location
                  </dt>
                  <dd className="text-right text-zinc-200 font-medium">{personal.location.join(' / ')}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 pt-1">
                  <dt className="flex items-center gap-1.5 text-zinc-400 font-mono text-xs uppercase">
                    <Briefcase size={13} className="text-emerald-400" aria-hidden="true" /> Availability
                  </dt>
                  <dd className="flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-bold text-emerald-400 shadow-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse-dot" aria-hidden="true" />
                    Open to Work
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </Reveal>

        {/* Bio + target roles */}
        <div className="flex flex-col justify-center">
          <Reveal delay={100}>
            <p className="text-lg sm:text-xl leading-relaxed text-zinc-200 font-normal">{personal.bio}</p>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-10">
              <p className="font-mono text-xs tracking-[0.25em] text-accent uppercase font-bold">Target Roles</p>
              <ul className="mt-4 flex flex-wrap gap-3">
                {personal.targetRoles.map((role) => (
                  <li
                    key={role}
                    className="rounded-xl border border-accent/30 bg-accent/10 px-4 py-2 text-sm font-semibold text-accent shadow-sm transition-all duration-300 hover:scale-105 hover:bg-accent/20"
                  >
                    {role}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={300}>
            <blockquote className="mt-10 border-l-4 border-accent bg-accent/5 rounded-r-2xl p-5 shadow-inner">
              <p className="font-mono text-base italic text-cyan-200">&ldquo;{personal.tagline}&rdquo;</p>
            </blockquote>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
