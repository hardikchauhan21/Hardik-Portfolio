import { activities, certifications, education, experience, personal, skills, type Job } from '../data/portfolio'

function Jobs({ jobs }: { jobs: Job[] }) {
  return (
    <ul>
      {jobs.map((job) => (
        <li key={job.company} className="rise grid gap-x-10 gap-y-2 border-t border-line py-8 sm:grid-cols-[13rem_1fr]">
          <p className="text-soft">{job.period}</p>
          <div>
            <h4 className="text-xl font-bold leading-snug">{job.role}</h4>
            <p className="font-medium text-soft">{job.company}</p>
            <ul className="mt-3 space-y-2 text-soft">
              {job.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ul>
  )
}

export default function About() {
  return (
    <section id="about" className="wrap pt-24 sm:pt-36">
      <div className="grid items-center gap-x-16 gap-y-12 md:grid-cols-[5fr_7fr]">
        <div className="relative mx-auto w-full max-w-[22rem]">
          <div aria-hidden="true" className="absolute inset-0 -rotate-[4deg] rounded-2xl bg-mark" />
          <img src={personal.portrait} alt={`Portrait of ${personal.name}`} width={550} height={700} loading="lazy" className="relative aspect-[4/5] w-full rounded-2xl object-cover object-top" />
        </div>
        <div>
          <h2 className="display text-6xl sm:text-7xl">About</h2>
          <p className="mt-6 text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">
            I like the part of AI that comes after a good demo: checking if the score is real, finding where the system breaks, and building the software around it.
          </p>
          <p className="mt-5 text-lg text-soft">
            {personal.intro} {personal.roles}
          </p>
        </div>
      </div>

      <h3 className="display mt-24 text-4xl">Experience</h3>
      <div className="mt-8">
        <Jobs jobs={[...experience, ...activities]} />
      </div>

      <h3 className="display mt-16 text-4xl">Skills</h3>
      <dl className="mt-8 grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g) => (
          <div key={g.title}>
            <dt className="text-lg font-bold">{g.title}</dt>
            <dd className="mt-1 text-soft">{g.items}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-20 grid gap-x-16 gap-y-14 md:grid-cols-[5fr_7fr]">
        <div>
          <h3 className="display text-4xl">Education</h3>
          <p className="mt-6 text-lg font-bold leading-snug">{education.degree}</p>
          <p className="mt-2 text-soft">{education.university}</p>
          <p className="text-soft">{education.period}</p>
        </div>
        <div>
          <h3 className="display text-4xl">Certificates</h3>
          <ul className="mt-6 space-y-4">
            {certifications.map((c) => (
              <li key={c.title}>
                <p className="font-semibold leading-snug">{c.title}</p>
                <p className="text-[15px] text-soft">
                  {c.issuer}, {c.date}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
