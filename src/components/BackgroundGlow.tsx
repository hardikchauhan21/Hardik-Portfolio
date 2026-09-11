import { useEffect, useState } from 'react'

/**
 * Interactive Ambient Background Glow with mouse follow micro-parallax & drifting blobs.
 * High-performance, lightweight, and respects prefers-reduced-motion.
 */
export default function BackgroundGlow() {
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.3 })

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    let rafId: number
    const handleMouseMove = (e: MouseEvent) => {
      rafId = requestAnimationFrame(() => {
        setMousePos({
          x: e.clientX / window.innerWidth,
          y: e.clientY / window.innerHeight,
        })
      })
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Drifting cyan ambient blob top-left */}
      <div
        className="absolute -left-[10vw] -top-[10vh] h-[50vw] max-h-[600px] w-[50vw] max-w-[600px] rounded-full bg-accent/15 blur-[120px] transition-transform duration-1000 ease-out animate-float-slow"
        style={{
          transform: `translate(${mousePos.x * 30}px, ${mousePos.y * 30}px)`,
        }}
      />

      {/* Drifting indigo/purple ambient blob mid-right */}
      <div
        className="absolute -right-[15vw] top-[30vh] h-[45vw] max-h-[550px] w-[45vw] max-w-[550px] rounded-full bg-indigo-500/10 blur-[130px] transition-transform duration-1000 ease-out animate-float-delayed"
        style={{
          transform: `translate(${-mousePos.x * 25}px, ${mousePos.y * 25}px)`,
        }}
      />

      {/* Drifting emerald/teal ambient blob bottom-left */}
      <div
        className="absolute left-[20vw] top-[75vh] h-[40vw] max-h-[500px] w-[40vw] max-w-[500px] rounded-full bg-emerald-500/8 blur-[140px] transition-transform duration-1000 ease-out animate-pulse-glow"
        style={{
          transform: `translate(${mousePos.x * 20}px, ${-mousePos.y * 20}px)`,
        }}
      />

      {/* Soft interactive cursor highlight */}
      <div
        className="absolute h-[350px] w-[350px] rounded-full bg-gradient-to-r from-accent/10 to-indigo-500/5 blur-[80px] transition-all duration-300 ease-out opacity-60"
        style={{
          left: `calc(${mousePos.x * 100}% - 175px)`,
          top: `calc(${mousePos.y * 100}% - 175px)`,
        }}
      />

      {/* Tech grid overlay pattern with radial mask */}
      <div
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(56,189,248,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.08) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse 90% 80% at 50% 30%, black 20%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 90% 80% at 50% 30%, black 20%, transparent 100%)',
        }}
      />
    </div>
  )
}
