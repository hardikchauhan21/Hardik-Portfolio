import type { ReactNode } from 'react'
import { useSeen } from '../motion'

/** The bars of a chart inside grow when it comes into view. */
export default function Grow({ children }: { children: ReactNode }) {
  const [ref, seen] = useSeen<HTMLDivElement>()
  return (
    <div ref={ref} className={`grow-bars ${seen ? 'in' : ''}`}>
      {children}
    </div>
  )
}
