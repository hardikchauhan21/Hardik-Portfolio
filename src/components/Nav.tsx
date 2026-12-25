import { useRef, useState } from 'react'
import { personal } from '../data/portfolio'
import { useScroll } from '../motion'

const NAV = [
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Nav() {
  const bar = useRef<HTMLSpanElement>(null)
  const [here, setHere] = useState('')
  useScroll(() => {
    const long = document.documentElement.scrollHeight - window.innerHeight
    if (bar.current) bar.current.style.transform = `scaleX(${long > 0 ? Math.min(1, window.scrollY / long).toFixed(4) : 0})`
    const passed = NAV.filter((n) => (document.getElementById(n.href.slice(1))?.getBoundingClientRect().top ?? Infinity) < window.innerHeight * 0.45)
    setHere(passed[passed.length - 1]?.href ?? '')
  })
  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-40 sm:top-5">
      <div className="wrap">
        <div className="pointer-events-auto relative flex items-center overflow-hidden justify-between gap-4 rounded-full bg-white/95 py-2 pl-5 pr-2 shadow-[0_6px_24px_-8px_rgba(27,22,38,0.25)] sm:pl-7">
          <span ref={bar} aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-mark" />
          <a href="#home" className="display flex items-start gap-1 text-xl" aria-label={`${personal.name}, home`}>
            Hardik
            <span aria-hidden="true" className="mt-0.5 h-2 w-2 bg-mark" />
          </a>
          <nav aria-label="Main">
            <ul className="flex gap-4 font-display text-[13px] uppercase tracking-wide text-soft sm:gap-8 sm:text-[15px]">
              {NAV.map((n) => (
                <li key={n.href} className={n.label === 'Contact' ? 'hidden sm:block' : ''}>
                  <a href={n.href} aria-current={here === n.href ? 'true' : undefined} className={`relative inline-block py-2 transition-colors hover:text-ink ${here === n.href ? 'text-ink' : ''}`}>
                    {n.label}
                    <span aria-hidden="true" className={`absolute -right-2.5 top-2 h-1.5 w-1.5 bg-mark transition-transform duration-300 ${here === n.href ? 'scale-100' : 'scale-0'}`} />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a href="#contact" className="btn !px-4 !py-2.5 !text-[13px] sm:!px-5 sm:!text-sm">
            Let’s talk
          </a>
        </div>
      </div>
    </header>
  )
}
