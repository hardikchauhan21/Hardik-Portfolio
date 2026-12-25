import { useEffect, useRef, useState } from 'react'
import { personal } from '../data/portfolio'
import { calm, useScroll } from '../motion'
import type { Tool, World } from '../world/World'
import type { Biome } from '../world/terrain'
import Letters from './Letters'

const SKY: Record<Biome, { from: string; to: string; dark?: boolean; name: string }> = {
  sunset: { from: '#ffc79c', to: '#fbe9e4', name: 'Autumn sunset' },
  blossom: { from: '#bfe0f2', to: '#fdeef2', name: 'Spring blossom' },
  snow: { from: '#b9cdea', to: '#eef3fa', name: 'Snowy hills' },
  night: { from: '#1c1a3d', to: '#4a3f7a', dark: true, name: 'Night lamps' },
}

export default function Hero() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const world = useRef<World>()
  const [biome, setBiome] = useState<Biome>('sunset')
  const [tool, setTool] = useState<Tool>('break')
  const [count, setCount] = useState({ broken: 0, built: 0 })
  const [state, setState] = useState<'loading' | 'ready' | 'none'>('loading')

  useEffect(() => {
    let gone = false
    let clean = () => {}
    import('../world/World')
      .then(({ World }) => {
        if (gone || !canvas.current) return
        const w = new World(canvas.current, { onChange: (broken, built) => setCount({ broken, built }) }, calm())
        world.current = w
        w.resize()
        w.load(2027, 'sunset', true)
        w.start()
        if (import.meta.env.DEV) (window as unknown as { world: World }).world = w
        setState('ready')
        const size = new ResizeObserver(() => w.resize())
        size.observe(canvas.current)
        const seen = new IntersectionObserver(([e]) => (e.isIntersecting ? w.start() : w.stop()))
        seen.observe(canvas.current)
        clean = () => {
          size.disconnect()
          seen.disconnect()
          w.dispose()
        }
      })
      // No WebGL: the text still works on the plain sky.
      .catch(() => setState('none'))
    return () => {
      gone = true
      clean()
    }
  }, [])

  // The text leaves faster than the island, and the camera rises over it.
  const words = useRef<HTMLDivElement>(null)
  useScroll(() => {
    if (calm() || !words.current) return
    const p = Math.min(1, window.scrollY / window.innerHeight)
    if (world.current) world.current.scrolled = p
    words.current.style.transform = `translateY(${(p * -90).toFixed(1)}px)`
    words.current.style.opacity = String(Math.max(0, 1 - p * 1.5))
  })

  const regenerate = async () => {
    const { nextBiome } = await import('../world/World')
    const next = nextBiome(biome)
    setBiome(next)
    world.current?.load(Math.floor(Math.random() * 1e9), next)
  }
  const choose = (t: Tool) => {
    setTool(t)
    if (world.current) world.current.tool = t
  }

  const sky = SKY[biome]
  const changed = count.broken + count.built > 0
  const said = [count.broken && `${count.broken} broken`, count.built && `${count.built} built`].filter(Boolean).join(', ')

  return (
    <section
      id="home"
      className={`relative isolate h-[max(100svh,680px)] overflow-hidden rounded-b-[2rem] transition-colors duration-700 sm:h-[max(100svh,620px)] sm:rounded-b-[3rem] ${sky.dark ? 'text-white' : 'text-ink'}`}
    >
      {(Object.keys(SKY) as Biome[]).map((b) => (
        <div
          key={b}
          aria-hidden="true"
          className="absolute inset-0 -z-10 transition-opacity duration-1000"
          style={{ opacity: b === biome ? 1 : 0, background: `linear-gradient(${SKY[b].from}, ${SKY[b].to})` }}
        />
      ))}
      <canvas
        ref={canvas}
        role="img"
        aria-label={`A floating island made of blocks: ${sky.name}. Animals walk on it and jump when you click them. You can break or place blocks with the mouse.`}
        className={`absolute inset-0 h-full w-full cursor-grab touch-pan-y transition-opacity duration-500 ${state === 'ready' ? 'opacity-100' : 'opacity-0'}`}
      />

      <div ref={words} className="wrap pointer-events-none relative flex h-full flex-col pt-28 sm:pt-32 lg:justify-center lg:pt-0">
        <h1 className="display text-[clamp(3.6rem,15vw,5.5rem)] lg:text-[clamp(5.5rem,8.6vw,8rem)]">
          <Letters text="Hi, I’m" drop />
          <br />
          <Letters text="Hardik" drop />
          <span aria-hidden="true" className="dot ml-2 inline-block h-[0.17em] w-[0.17em] bg-[#f2703d]" />
        </h1>
        <p className="come mt-4 max-w-[13em] text-xl font-medium leading-snug sm:text-2xl lg:mt-6">{personal.headline}</p>
        <div className="come come-2 pointer-events-auto mt-6 flex w-fit flex-wrap items-center gap-x-6 gap-y-3 lg:mt-8">
          <a href="#contact" className={`btn ${sky.dark ? '' : '!bg-ink !text-white'}`}>
            Let’s talk
          </a>
          <a href={personal.resume} download className="font-semibold underline decoration-2 underline-offset-[6px]">
            Resume
          </a>
        </div>
      </div>

      {state === 'ready' && (
        <div className="absolute inset-x-0 bottom-5 z-10 sm:bottom-8">
          <div className="wrap flex flex-wrap items-center justify-center gap-2 lg:justify-end">
            <div role="group" aria-label="Change the island" className="flex rounded-full bg-white p-1 font-display text-sm uppercase tracking-wide text-ink shadow-lg">
              {(['break', 'build'] as const).map((t) => (
                <button key={t} type="button" aria-pressed={tool === t} onClick={() => choose(t)} className={`rounded-full px-4 py-2.5 uppercase leading-none transition-colors ${tool === t ? 'bg-ink text-white' : 'hover:bg-line'}`}>
                  {t}
                </button>
              ))}
              <button type="button" disabled={!changed} onClick={() => world.current?.fix()} className="rounded-full px-4 py-2.5 uppercase leading-none transition-colors enabled:hover:bg-line disabled:text-[#8d8699]">
                Fix
              </button>
            </div>
            <button type="button" onClick={regenerate} className="btn !px-5 !text-sm shadow-lg">
              New world
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.4">
                <path d="M13.5 8A5.5 5.5 0 1 1 11.6 3.8M13.6 1v3.6H10" />
              </svg>
            </button>
            <p aria-live="polite" className="w-full text-center text-[15px] font-medium lg:order-first lg:mr-3 lg:w-auto">
              {said || `${window.matchMedia('(pointer: coarse)').matches ? 'Tap' : 'Click'} a block to ${tool === 'break' ? 'break it' : 'build on it'}`}
            </p>
          </div>
        </div>
      )}
    </section>
  )
}
