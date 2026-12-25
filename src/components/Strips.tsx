import { useRef } from 'react'
import { calm, useScroll } from '../motion'

const ROWS = [
  ['LLM agents', 'RAG', 'Computer vision', 'PyTorch', 'FastAPI', 'React'],
  ['Break it', 'Measure it', 'Fix it', 'Test it again', 'Ship it'],
]

/** Two bands of words that slide in opposite directions. They move only while the page scrolls. */
export default function Strips() {
  const box = useRef<HTMLDivElement>(null)
  useScroll(() => {
    const el = box.current
    if (!el || calm()) return
    const r = el.getBoundingClientRect()
    if (r.bottom < -100 || r.top > window.innerHeight + 100) return
    el.style.setProperty('--move', `${((window.innerHeight - r.top) * 0.45).toFixed(1)}px`)
  })
  return (
    <div ref={box} aria-hidden="true" className="overflow-hidden py-12 sm:py-16">
      {ROWS.map((words, row) => (
        <div
          key={row}
          className={`-mx-8 flex -rotate-[1.6deg] whitespace-nowrap py-3 font-display text-2xl uppercase leading-none tracking-wide sm:py-4 sm:text-4xl ${row ? 'bg-mark text-ink' : 'bg-ink text-white'}`}
        >
          <div className="flex will-change-transform" style={{ transform: row ? 'translateX(calc(var(--move, 0px) - 720px))' : 'translateX(calc(var(--move, 0px) * -1))' }}>
            {[0, 1, 2, 3].flatMap((n) =>
              words.map((w) => (
                <span key={`${n}${w}`} className="flex items-center">
                  <span className="px-6 sm:px-9">{w}</span>
                  <span className={`h-3 w-3 sm:h-4 sm:w-4 ${row ? 'bg-ink' : 'bg-mark'}`} />
                </span>
              )),
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
