import { Github, Linkedin, Mail, Code2 } from 'lucide-react'
import { personal, social } from '../data/portfolio'

const socials = [
  { label: 'GitHub', href: social.github, icon: Github },
  { label: 'LinkedIn', href: social.linkedin, icon: Linkedin },
  { label: 'LeetCode', href: social.leetcode, icon: Code2 },
  { label: 'Email', href: social.email, icon: Mail },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-ink-950/80 py-16 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-7 px-6 text-center">
        <div>
          <p className="text-xl font-extrabold text-white flex items-center justify-center gap-2">
            <span>{personal.name}</span>
            <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
          </p>
          <p className="mt-1 text-sm font-semibold text-accent">{personal.title}</p>
          <p className="mt-2 font-mono text-xs text-zinc-400">&ldquo;{personal.tagline}&rdquo;</p>
        </div>
        <ul className="flex items-center gap-4">
          {socials.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel="noreferrer"
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.03] text-zinc-300 transition-all duration-300 hover:border-accent/50 hover:bg-accent/15 hover:text-accent hover:shadow-[0_0_20px_rgba(56,189,248,0.3)] hover:scale-110"
              >
                <Icon size={18} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
        <p className="font-mono text-xs text-zinc-500">© 2026 Hardik Chauhan. All rights reserved.</p>
      </div>
    </footer>
  )
}
