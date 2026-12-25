import { personal } from '../data/portfolio'

const NAV = [
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Nav() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-40 sm:top-5">
      <div className="wrap">
        <div className="pointer-events-auto flex items-center justify-between gap-4 rounded-full bg-white/95 py-2 pl-5 pr-2 shadow-[0_6px_24px_-8px_rgba(27,22,38,0.25)] sm:pl-7">
          <a href="#home" className="display flex items-start gap-1 text-xl" aria-label={`${personal.name}, home`}>
            Hardik
            <span aria-hidden="true" className="mt-0.5 h-2 w-2 bg-mark" />
          </a>
          <nav aria-label="Main">
            <ul className="flex gap-4 font-display text-[13px] uppercase tracking-wide text-soft sm:gap-8 sm:text-[15px]">
              {NAV.map((n) => (
                <li key={n.href} className={n.label === 'Contact' ? 'hidden sm:block' : ''}>
                  <a href={n.href} className="inline-block py-2 transition-colors hover:text-ink">
                    {n.label}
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
