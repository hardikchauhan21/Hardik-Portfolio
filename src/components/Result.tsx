import { useEffect, useState } from 'react'
import { calm, useSeen } from '../motion'

/** Counts from 0 to the first number in the text. */
function Count({ text, go }: { text: string; go: boolean }) {
  const [, before, number, after] = text.match(/^(\D*)([\d.]+)(.*)$/s) ?? []
  const [share, setShare] = useState(calm() ? 1 : 0)
  useEffect(() => {
    if (!go || calm()) return
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 1100)
      setShare(1 - (1 - t) ** 3)
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [go])
  if (!number) return <>{text}</>
  const digits = number.split('.')[1]?.length ?? 0
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="tabular-nums">
        {before}
        {share < 1 ? (Number(number) * share).toFixed(digits) : number}
        {after}
      </span>
    </>
  )
}

/** Shows the part between ** as highlighted text. With `live`, the pen draws and the number counts up. */
export default function Result({ text, className, live }: { text: string; className?: string; live?: boolean }) {
  const [ref, seen] = useSeen<HTMLParagraphElement>()
  const [before, marked, after] = text.split('**')
  return (
    <p ref={ref} className={className}>
      {before}
      <mark className={`marked ${live ? `marked-live ${seen ? 'in' : ''}` : ''}`}>{live ? <Count text={marked} go={seen} /> : marked}</mark>
      {after}
    </p>
  )
}
