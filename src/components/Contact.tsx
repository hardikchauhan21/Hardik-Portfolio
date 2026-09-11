import { useState, type FormEvent } from 'react'
import { Mail, Linkedin, Github, Code2, Send, CheckCircle2 } from 'lucide-react'
import Section from './Section'
import Reveal from './Reveal'
import { personal, social } from '../data/portfolio'

const channels = [
  { label: 'Email', value: personal.email, href: social.email, icon: Mail },
  { label: 'LinkedIn', value: 'linkedin.com/in/hardik-chauhan21', href: social.linkedin, icon: Linkedin },
  { label: 'GitHub', value: 'github.com/hardikchauhan21', href: social.github, icon: Github },
  { label: 'LeetCode', value: 'leetcode.com/u/hxrdikchauhan', href: social.leetcode, icon: Code2 },
]

interface FormState {
  name: string
  email: string
  message: string
}

export default function Contact() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<Partial<FormState>>({})
  const [sent, setSent] = useState(false)

  const validate = (): boolean => {
    const next: Partial<FormState> = {}
    if (form.name.trim().length < 2) next.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Please enter a valid email address.'
    if (form.message.trim().length < 10) next.message = 'Message must be at least 10 characters.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    // ── Integration point ─────────────────────────────────────
    // No backend/email service is configured yet. Wire this to
    // your provider (e.g. Formspree, EmailJS, or your own API)
    // by POSTing `form` here. The UI is validation-ready.
    // For now, open the visitor's mail client as a fallback:
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`)
    const body = encodeURIComponent(`${form.message}

— ${form.name} (${form.email})`)
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  const inputClass = (hasError?: string) =>
    `w-full rounded-xl border bg-ink-950/90 px-4 py-3.5 text-sm text-white placeholder-zinc-500 transition-all duration-300 focus:border-accent focus:ring-2 focus:ring-accent/30 focus:outline-none ${
      hasError ? 'border-red-500/80 ring-2 ring-red-500/20' : 'border-white/15 hover:border-white/25'
    }`

  return (
    <Section
      id="contact"
      label="Contact"
      heading="Let's build something intelligent."
      subheading="If you're working on interesting problems in AI, machine learning, or software engineering, I'd be glad to connect."
    >
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        {/* Channels */}
        <Reveal variant="left">
          <ul className="space-y-4">
            {channels.map(({ label, value, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noreferrer"
                  className="group relative flex items-center gap-4.5 rounded-2xl border border-white/10 bg-ink-850/80 p-5 backdrop-blur-xl transition-all duration-300 hover:border-accent/40 hover:bg-ink-800/90 hover:shadow-[0_8px_25px_rgba(56,189,248,0.12)] hover:-translate-y-1"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-gradient-to-br from-accent/20 to-indigo-500/20 text-accent transition-transform duration-300 group-hover:scale-110">
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-xs uppercase tracking-wider text-zinc-400 font-semibold">{label}</p>
                    <p className="truncate text-sm sm:text-base font-semibold text-zinc-200 group-hover:text-cyan-200 transition-colors">{value}</p>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Form */}
        <Reveal delay={120} variant="right">
          <form onSubmit={onSubmit} noValidate className="rounded-3xl border border-white/10 bg-ink-850/80 p-7 sm:p-9 backdrop-blur-xl shadow-xl">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-2 block font-mono text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className={inputClass(errors.name)}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                />
                {errors.name && <p id="contact-name-error" className="mt-1.5 text-xs text-red-400 font-medium">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-2 block font-mono text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className={inputClass(errors.email)}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                />
                {errors.email && <p id="contact-email-error" className="mt-1.5 text-xs text-red-400 font-medium">{errors.email}</p>}
              </div>
            </div>
            <div className="mt-5">
              <label htmlFor="contact-message" className="mb-2 block font-mono text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about the role, project, or idea…"
                className={`${inputClass(errors.message)} resize-y`}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
              />
              {errors.message && <p id="contact-message-error" className="mt-1.5 text-xs text-red-400 font-medium">{errors.message}</p>}
            </div>
            <button
              type="submit"
              className="btn-gradient mt-7 inline-flex w-full items-center justify-center gap-2 py-4 text-sm"
            >
              <Send size={16} aria-hidden="true" />
              Send Message
            </button>
            {sent && (
              <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-emerald-400" role="status">
                <CheckCircle2 size={18} aria-hidden="true" />
                Your mail client should open with the message pre-filled. Thank you for reaching out!
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </Section>
  )
}
