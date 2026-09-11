import { ArrowRight, FileDown, Mail, Sparkles, Brain, GraduationCap } from 'lucide-react'
import NeuralNetwork3D from './NeuralNetwork3D'
import { personal } from '../data/portfolio'

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-20 sm:pt-40 sm:pb-28">
      {/* 1. Live 3D Neural Network Background */}
      <NeuralNetwork3D />

      {/* Decorative floating gradient ambient blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/4 -z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-accent/20 via-cyan-400/15 to-indigo-500/20 blur-[130px] animate-pulse-glow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-10 top-1/3 -z-10 h-[380px] w-[380px] rounded-full bg-gradient-to-br from-rose-500/15 via-purple-500/15 to-accent/15 blur-[120px] animate-float-slow"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">

          {/* 2. Left Column: Personal Headlines, Intro & CTAs */}
          <div className="flex flex-col items-start">
            {/* Category / Status Pill */}
            <div className="animate-fade-up inline-flex items-center gap-2.5 rounded-full border border-accent/40 bg-ink-900/80 px-4 py-2 text-xs font-mono font-bold tracking-[0.2em] text-accent uppercase backdrop-blur-xl shadow-[0_0_20px_rgba(56,189,248,0.2)]">
              <Sparkles size={14} className="text-cyan-300 animate-pulse" />
              AI/ML ENGINEER &amp; SOFTWARE DEVELOPER
            </div>

            {/* Dominant Name */}
            <h1
              className="animate-fade-up mt-6 text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.05]"
              style={{ animationDelay: '100ms' }}
            >
              Hardik
              <br />
              <span className="gradient-text-vibrant drop-shadow-sm">Chauhan</span>
            </h1>

            {/* Tagline */}
            <p
              className="animate-fade-up mt-5 font-mono text-lg sm:text-xl text-cyan-200 font-semibold"
              style={{ animationDelay: '200ms' }}
            >
              &ldquo;{personal.tagline}&rdquo;
            </p>

            {/* Introduction */}
            <p
              className="animate-fade-up mt-4 max-w-xl text-base sm:text-lg leading-relaxed text-zinc-300 font-normal"
              style={{ animationDelay: '300ms' }}
            >
              Computer Science student specializing in AI/ML at UPES Dehradun. Building intelligent,
              practical machine learning systems, deep learning architectures, computer vision applications, and software engineering solutions.
            </p>

            {/* Availability Pill */}
            <div className="animate-fade-up mt-6 flex flex-wrap items-center gap-3" style={{ animationDelay: '400ms' }}>
              <span className="flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-4 py-2 text-xs font-bold text-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.25)] backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse-dot" aria-hidden="true" />
                Open to Work
              </span>
              <span className="text-xs font-mono text-zinc-400">AI/ML &amp; Software Engineering Roles</span>
            </div>

            {/* Action CTAs */}
            <div className="animate-fade-up mt-8 flex flex-wrap items-center gap-4" style={{ animationDelay: '500ms' }}>
              <a
                href="#projects"
                className="btn-gradient group inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-bold shadow-lg"
              >
                View My Work
                <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="btn-secondary-glow inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold"
              >
                <Mail size={16} aria-hidden="true" />
                Contact Me
              </a>

              <a
                href={personal.resume}
                download
                className="group relative inline-flex items-center gap-2 text-xs font-mono font-bold text-zinc-300 transition-colors hover:text-accent py-2 px-1"
              >
                <FileDown size={15} aria-hidden="true" />
                Download Resume
                <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-accent transition-all duration-300 group-hover:w-full" />
              </a>
            </div>
          </div>

          {/* 3. Right Column: Large Centerpiece Portrait with Graphic Badges */}
          <div className="animate-fade-up relative flex justify-center lg:justify-end" style={{ animationDelay: '350ms' }}>
            <div className="group relative w-full max-w-md">

              {/* Multi-layered Glowing Background Aura */}
              <div aria-hidden="true" className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-accent via-indigo-500 to-rose-500 opacity-30 blur-2xl transition duration-700 group-hover:opacity-50" />

              {/* Main Portrait Card Container */}
              <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-ink-900/90 p-2 backdrop-blur-2xl shadow-[0_20px_60px_rgba(0,0,0,0.8)] transition-all duration-500 hover:border-accent/60 hover:shadow-[0_0_60px_rgba(56,189,248,0.25)]">
                <div className="overflow-hidden rounded-2xl bg-ink-950">
                  <img
                    src={personal.portrait}
                    alt={`Portrait of ${personal.name}`}
                    className="aspect-[4/5] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    loading="eager"
                  />
                </div>
              </div>

              {/* Floating Graphic Badge 1: Top Right */}
              <div className="absolute -right-4 -top-4 hidden sm:flex items-center gap-2.5 rounded-2xl border border-accent/40 bg-ink-900/90 px-4 py-2.5 backdrop-blur-xl shadow-lg transition-transform duration-500 hover:scale-105">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent/20 text-accent">
                  <Brain size={18} />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-white leading-tight">AI/ML Specialist</p>
                  <p className="text-[10px] font-mono text-cyan-300">Deep Learning &amp; Vision</p>
                </div>
              </div>

              {/* Floating Graphic Badge 2: Bottom Left */}
              <div className="absolute -bottom-5 -left-4 hidden sm:flex items-center gap-2.5 rounded-2xl border border-indigo-400/40 bg-ink-900/90 px-4 py-2.5 backdrop-blur-xl shadow-lg transition-transform duration-500 hover:scale-105">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-300">
                  <GraduationCap size={18} />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-white leading-tight">UPES Dehradun</p>
                  <p className="text-[10px] font-mono text-indigo-300">B.Tech CSE (AI/ML) &apos;27</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

