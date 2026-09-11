import { type ReactNode } from 'react'
import Reveal from './Reveal'

interface SectionProps {
  id: string
  label: string
  heading: string
  subheading?: string
  children: ReactNode
}

export default function Section({ id, label, heading, subheading, children }: SectionProps) {
  return (
    <section id={id} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="section-label">{label}</p>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            {heading}
          </h2>
          {subheading && (
            <p className="mt-4 max-w-2xl text-zinc-400 leading-relaxed">{subheading}</p>
          )}
        </Reveal>
        <div className="mt-12 sm:mt-16">{children}</div>
      </div>
    </section>
  )
}
