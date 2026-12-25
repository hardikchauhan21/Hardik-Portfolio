import { useState, type FormEvent } from 'react'
import { personal } from '../data/portfolio'
import Letters from './Letters'

const SUBJECTS = ['A job or an internship', 'One of your projects', 'Working together', 'Just saying hello']

export default function Contact() {
  const [copied, setCopied] = useState(false)

  // The site has no server, so the message opens in the visitor's own email app.
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const body = `${f.get('message')}\n\n${f.get('name')}`
    window.location.href = `mailto:${personal.email}?subject=${encodeURIComponent(String(f.get('subject')))}&body=${encodeURIComponent(body)}`
  }
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(personal.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2500)
    } catch {
      /* The address is on the page, so it can still be selected. */
    }
  }

  return (
    <section id="contact" className="mx-auto max-w-[640px] px-5 pb-24 pt-28 sm:px-8 sm:pb-32 sm:pt-40">
      <h2 className="display text-center text-6xl sm:text-7xl"><Letters text="Contact" /></h2>
      <p className="mt-5 text-center text-lg text-soft">
        Write to{' '}
        <a href={`mailto:${personal.email}`} className="link text-ink">
          {personal.email}
        </a>{' '}
        or start your message here.
      </p>
      <form onSubmit={send} className="mt-12 space-y-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <label className="block font-semibold">
            Your name
            <input name="name" required autoComplete="name" className="field font-normal" />
          </label>
          <label className="block font-semibold">
            It’s about
            <select name="subject" className="field h-[3.2rem] font-normal">
              {SUBJECTS.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
        </div>
        <label className="block font-semibold">
          Message
          <textarea name="message" required rows={6} className="field resize-y font-normal" />
        </label>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          <button type="submit" className="btn">
            Continue in email
          </button>
          <button type="button" onClick={copy} className="link py-2">
            {copied ? 'Address copied' : 'Copy the address'}
          </button>
        </div>
      </form>
    </section>
  )
}
