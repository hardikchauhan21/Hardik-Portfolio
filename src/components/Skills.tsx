import Section from './Section'
import Reveal from './Reveal'
import { skillCategories } from '../data/portfolio'

export default function Skills() {
  return (
    <Section
      id="skills"
      label="Capabilities"
      heading="Technical Arsenal"
      subheading="Technologies and areas I have worked with, studied, or explored — from model development to deployment."
    >
      {/* Primary AI/ML Stack Featured Callout for Hiring Managers */}
      <Reveal>
        <div className="mb-8 rounded-2xl border border-accent/30 bg-gradient-to-r from-ink-850 via-ink-900 to-ink-850 p-6 shadow-lg shadow-accent/5">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-accent animate-pulse-dot" />
              <p className="font-mono text-xs tracking-wider text-accent uppercase font-bold">
                Core AI/ML &amp; Systems Stack
              </p>
            </div>
            <span className="text-xs text-zinc-400 font-mono">Primary Engineering Toolkit</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              'Python (Primary)',
              'PyTorch',
              'TensorFlow',
              'Scikit-learn',
              'Computer Vision',
              'Deep Learning',
              'Grad-CAM',
              'LLMs & RAG',
              'FastAPI',
              'React',
              'Docker',
            ].map((coreTech) => (
              <span
                key={coreTech}
                className="rounded-lg border border-accent/40 bg-accent/10 px-3 py-1.5 font-mono text-xs font-semibold text-accent shadow-sm"
              >
                {coreTech}
              </span>
            ))}
          </div>
        </div>
      </Reveal>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((cat, i) => {
          const isPrimaryGroup =
            cat.title === 'Machine Learning & AI' ||
            cat.title === 'AI/ML Frameworks & Libraries' ||
            cat.title === 'Generative AI' ||
            cat.title === 'Programming Languages'

          return (
            <Reveal key={cat.title} delay={(i % 3) * 80}>
              <div
                className={`card card-hover h-full p-6 transition-all ${
                  isPrimaryGroup ? 'border-accent/20 bg-ink-850/90' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className={`font-bold ${isPrimaryGroup ? 'text-accent' : 'text-white'}`}>
                    {cat.title}
                  </h3>
                  {isPrimaryGroup && (
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  )}
                </div>
                {cat.note && <p className="mt-1 text-xs italic text-zinc-500">{cat.note}</p>}
                <ul className="mt-4 flex flex-wrap gap-2">
                  {cat.skills.map((skill) => {
                    const isKeySkill =
                      skill === 'Python' ||
                      skill === 'PyTorch' ||
                      skill === 'Deep Learning' ||
                      skill === 'Computer Vision' ||
                      skill === 'Generative AI' ||
                      skill === 'LLMs' ||
                      skill === 'RAG' ||
                      skill === 'FastAPI'

                    return (
                      <li
                        key={skill}
                        className={`rounded-md border px-2.5 py-1 font-mono text-xs transition-colors ${
                          isKeySkill
                            ? 'border-accent/40 bg-accent/10 text-accent font-medium'
                            : 'border-white/10 bg-white/[0.02] text-zinc-300 hover:border-accent/30 hover:text-accent'
                        }`}
                      >
                        {skill}
                      </li>
                    )
                  })}
                </ul>
              </div>
            </Reveal>
          )
        })}
      </div>
      <Reveal delay={200}>
        <p className="mt-8 text-xs text-zinc-500 font-mono">
          Technologies are listed as areas of practical work and academic study — not as expert-level proficiency claims.
        </p>
      </Reveal>
    </Section>
  )
}
