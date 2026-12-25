import type { ReactNode } from 'react'
import Projects from './components/Projects'
import { activities, certifications, education, experience, personal, skills, social, type Job } from './data/portfolio'

const NAV = [
  { label: 'Projects', href: '#projects' },
  { label: 'Research', href: '#research' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

function Header() {
  return (
    <header className="wrap flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 py-6">
      <a href="#main" className="font-bold">
        {personal.name}
      </a>
      <nav aria-label="Main">
        <ul className="flex flex-wrap gap-x-[1.1rem] gap-y-1 text-base sm:gap-x-6">
          {NAV.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="inline-block py-1 underline-offset-[5px] hover:underline">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="wrap grid items-end gap-x-16 gap-y-10 pt-6 md:grid-cols-[7fr_4fr] md:pt-10">
      <div className="md:pb-2">
        <h1 style={{ textWrap: 'pretty' }} className="text-[2.5rem] sm:text-5xl lg:text-[4rem] lg:leading-[1.05]">
          {personal.name} {personal.headline}
        </h1>
        <p className="mt-8 max-w-[34em] text-lg text-soft sm:text-xl">
          {personal.intro} {personal.roles}
        </p>
        <ul className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4 font-semibold">
          <li>
            <a href={personal.resume} download className="inline-block bg-ink px-6 py-3 text-white transition-colors hover:bg-black">
              Download resume
            </a>
          </li>
          {social.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noreferrer" className="link">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <img
        src={personal.portrait}
        alt={`Portrait of ${personal.name}`}
        width={550}
        height={700}
        className="aspect-[4/5] w-full object-cover object-top sm:max-w-sm md:max-w-none"
      />
    </section>
  )
}

/** Heading on the left, content on the right. */
function Section({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="wrap pt-16 sm:pt-20">
      <div className="grid gap-x-16 gap-y-8 border-t border-ink pt-8 md:grid-cols-[4fr_8fr]">
        <h2 className="text-3xl">{title}</h2>
        <div>{children}</div>
      </div>
    </section>
  )
}

function Jobs({ jobs }: { jobs: Job[] }) {
  return (
    <ul className="space-y-10">
      {jobs.map((job) => (
        <li key={job.company}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-6">
            <h3 className="text-xl">
              {job.role}, {job.company}
            </h3>
            <p className="text-soft">{job.period}</p>
          </div>
          <ul className="mt-3 space-y-2 text-soft">
            {job.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  )
}

export default function App() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Projects />

        <Section id="experience" title="Experience">
          <Jobs jobs={experience} />
        </Section>

        <Section title="Leadership">
          <Jobs jobs={activities} />
        </Section>

        <Section title="Skills">
          <dl className="space-y-4">
            {skills.map((group) => (
              <div key={group.title} className="grid gap-x-8 sm:grid-cols-[11rem_1fr]">
                <dt className="font-bold">{group.title}</dt>
                <dd className="text-soft">{group.items}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section title="Education">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6">
            <h3 className="max-w-[26em] text-xl leading-snug">{education.degree}</h3>
            <p className="text-soft">{education.period}</p>
          </div>
          <p className="mt-2 text-soft">{education.university}</p>
          <h3 className="mt-10 text-xl">Certifications</h3>
          <ul className="mt-3 space-y-3">
            {certifications.map((c) => (
              <li key={c.title} className="flex flex-wrap justify-between gap-x-6">
                <span>{c.title}</span>
                <span className="text-soft">
                  {c.issuer}, {c.date}
                </span>
              </li>
            ))}
          </ul>
        </Section>
      </main>

      <footer id="contact" className="mt-24 bg-ink text-white sm:mt-32">
        <div className="wrap py-16 sm:py-24">
          <h2 className="text-3xl sm:text-4xl">Hiring, or want to talk about one of these projects?</h2>
          <p className="mt-6">
            <a
              href={`mailto:${personal.email}`}
              className="break-words text-xl font-semibold text-mark underline decoration-2 underline-offset-[6px] hover:text-white sm:text-3xl"
            >
              {personal.email}
            </a>
          </p>
          <ul className="mt-12 flex flex-wrap gap-x-7 gap-y-3 font-semibold">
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
          <p className="mt-3 text-gray-300">{personal.location}, India</p>
        </div>
      </footer>
    </>
  )
}
