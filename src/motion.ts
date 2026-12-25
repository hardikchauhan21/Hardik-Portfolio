import { useEffect, useRef, useState, type RefObject } from 'react'

export const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** True once the element has come into view. */
export function useSeen<T extends Element>(): [RefObject<T>, boolean] {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(calm)
  useEffect(() => {
    if (seen || !ref.current) return
    const watch = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { rootMargin: '0px 0px -12% 0px' })
    watch.observe(ref.current)
    return () => watch.disconnect()
  }, [seen])
  return [ref, seen]
}

/** Runs once now, and then at most once per frame while the page scrolls or changes size. */
export function useScroll(run: () => void) {
  const latest = useRef(run)
  latest.current = run
  useEffect(() => {
    let frame = 0
    const ask = () => {
      frame ||= requestAnimationFrame(() => {
        frame = 0
        latest.current()
      })
    }
    ask()
    window.addEventListener('scroll', ask, { passive: true })
    window.addEventListener('resize', ask)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', ask)
      window.removeEventListener('resize', ask)
    }
  }, [])
}
