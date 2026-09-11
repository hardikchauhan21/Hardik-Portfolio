import { Code2, ExternalLink } from 'lucide-react'
import Section from './Section'
import Reveal from './Reveal'
import { coding } from '../data/portfolio'

export default function CodingStats() {
  return (
    <Section id="problem-solving" label="Practice" heading="Problem Solving">
      <Reveal variant="scale">
        <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-ink-850/80 p-8 sm:p-10 backdrop-blur-xl transition-all duration-500 hover:border-accent/40 hover:bg-ink-800/90 hover:shadow-[0_15px_40px_rgba(56,189,248,0.15)] flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-accent/30 bg-gradient-to-br from-accent/20 to-indigo-500/20 text-accent shadow-md transition-transform duration-500 group-hover:scale-110">
              <Code2 size={30} aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-accent via-cyan-300 to-indigo-400">{coding.leetcodeProblems}</p>
              <p className="mt-1 text-sm font-semibold text-zinc-300">LeetCode Problems Solved</p>
            </div>
          </div>
          <a
            href={coding.leetcode}
            target="_blank"
            rel="noreferrer"
            className="btn-secondary-glow inline-flex items-center gap-2 text-sm font-semibold py-3 px-6"
          >
            View LeetCode
            <ExternalLink size={15} aria-hidden="true" />
          </a>
        </div>
      </Reveal>
    </Section>
  )
}
