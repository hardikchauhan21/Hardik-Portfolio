import type { CSSProperties } from 'react'
import { personal, social } from '../data/portfolio'
import Critters from './Critters'

/** "Build." stacks up, "Break." falls apart and "Fix." turns back into place under the mouse. */
function Word({ text, act }: { text: string; act: string }) {
  return (
    <span className={`act act-${act}`}>
      <span className="sr-only">{text}</span>
      {[...text].map((letter, i) => (
        <span key={i} aria-hidden="true" style={{ '--i': i, '--turn': `${[-24, 15, -11, 28, -17, 60][i % 6]}deg`, '--fall': `${[0.1, 0.03, 0.14, 0.06, 0.11, 0.02][i % 6]}em` } as CSSProperties}>
          {letter}
        </span>
      ))}
    </span>
  )
}

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-night text-white">
      <div className="wrap grid gap-10 pt-16 sm:grid-cols-[2fr_1fr_1fr] sm:pt-20">
        <div>
          <a href={`mailto:${personal.email}`} className="break-words text-xl font-semibold underline decoration-mark decoration-2 underline-offset-[6px] sm:text-2xl">
            {personal.email}
          </a>
          <p className="mt-3 text-[#bdb5cc]">{personal.location}, India</p>
        </div>
        <ul className="space-y-2">
          {[
            ['Home', '#home'],
            ['Projects', '#projects'],
            ['About', '#about'],
          ].map(([label, href]) => (
            <li key={href}>
              <a href={href} className="underline-offset-[5px] hover:underline">
                {label}
              </a>
            </li>
          ))}
        </ul>
        <ul className="space-y-2">
          {social.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noreferrer" className="underline-offset-[5px] hover:underline">
                {s.label}
              </a>
            </li>
          ))}
          <li>
            <a href={personal.resume} download className="underline-offset-[5px] hover:underline">
              Resume
            </a>
          </li>
        </ul>
      </div>
      <div className="mx-auto mt-12 max-w-[1500px] px-3">
        <Critters kinds={['dog', 'redpanda', 'robot', 'yak', 'monal', 'cat']} gap={18} view={112} className="relative z-10 mx-auto -mb-[1.1vw] block aspect-[5.2/1] w-[86%] cursor-pointer" />
        <p className="display whitespace-nowrap text-center text-[13.7vw] leading-[0.95] min-[1500px]:text-[12.8rem]">
          <Word text="Build." act="build" />{' '}
          <span className="text-mark">
            <Word text="Break." act="break" />
          </span>{' '}
          <Word text="Fix." act="fix" />
        </p>
      </div>
    </footer>
  )
}
