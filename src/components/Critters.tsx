import { useEffect, useRef } from 'react'
import type { Kind } from '../world/critters'

/** Block animals that look at the mouse. Click one to make it jump. */
export default function Critters({ kinds, gap, view, walk, className }: { kinds: Kind[]; gap: number; view: number; walk?: boolean; className: string }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    let gone = false
    let clean = () => {}
    const el = canvas.current!
    // Loaded only when it is almost on the screen.
    const seen = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !stage && !asked) {
          asked = true
          import('../world/CritterStage')
            .then(({ CritterStage }) => {
              if (gone) return
              const s = new CritterStage(el, kinds, { gap, view, walk, calm: window.matchMedia('(prefers-reduced-motion: reduce)').matches })
              stage = s
              s.start()
              const size = new ResizeObserver(() => s.resize())
              size.observe(el)
              clean = () => {
                size.disconnect()
                s.dispose()
              }
            })
            .catch(() => {})
        } else if (stage) e.isIntersecting ? stage.start() : stage.stop()
      },
      { rootMargin: '200px' },
    )
    let asked = false
    let stage: { start(): void; stop(): void } | undefined
    seen.observe(el)
    return () => {
      gone = true
      seen.disconnect()
      clean()
    }
    // The props never change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return <canvas ref={canvas} aria-hidden="true" className={className} />
}
