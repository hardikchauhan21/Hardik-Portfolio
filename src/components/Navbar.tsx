import { useEffect, useState } from 'react'
import { Menu, X, FileDown } from 'lucide-react'
import { useScrolled } from '../hooks/useScrolled'
import { personal } from '../data/portfolio'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const scrolled = useScrolled()
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const sections = links
      .map((l) => document.querySelector(l.href))
      .filter((el): el is Element => el !== null)
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        }
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-ink-950/80 backdrop-blur-2xl border-b border-white/10 shadow-lg shadow-black/50'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6" aria-label="Main navigation">
        <a href="#home" className="group text-sm font-bold tracking-tight text-white flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-accent animate-pulse" />
          <span>Hardik</span>
          <span className="gradient-text-vibrant">Chauhan</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-1.5 rounded-full border border-white/10 bg-ink-900/60 p-1.5 backdrop-blur-md">
          {links.map((link) => {
            const isActive = active === link.href
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-300 ${
                    isActive
                      ? 'text-accent bg-accent/15 border border-accent/30 shadow-[0_0_12px_rgba(56,189,248,0.2)]'
                      : 'text-zinc-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            )
          })}
        </ul>

        <div className="hidden lg:flex items-center gap-3.5">
          <span className="flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-1 text-[11px] font-bold text-emerald-400 shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse-dot" aria-hidden="true" />
            Open to Work
          </span>
          <a
            href={personal.resume}
            download
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent to-cyan-400 px-4 py-2 text-[13px] font-bold text-ink-950 shadow-[0_0_15px_rgba(56,189,248,0.3)] transition-all hover:shadow-[0_0_25px_rgba(56,189,248,0.5)] hover:scale-[1.03]"
          >
            <FileDown size={14} aria-hidden="true" />
            Resume
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="lg:hidden rounded-xl border border-white/10 p-2 text-zinc-300 hover:bg-white/10"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t border-white/10 bg-ink-950/95 backdrop-blur-2xl">
          <ul className="max-h-[75vh] overflow-y-auto px-6 py-4 space-y-1.5">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-xl px-4 py-3 text-sm font-semibold transition-all ${
                    active === link.href ? 'text-accent bg-accent/15 border border-accent/30' : 'text-zinc-300 hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-3">
              <a
                href={personal.resume}
                download
                className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent to-cyan-400 px-4 py-3 text-sm font-bold text-ink-950 shadow-lg"
              >
                <FileDown size={16} aria-hidden="true" />
                Resume
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
