import { personal } from '../data/portfolio'
import { useSeen } from '../motion'

const COLUMNS = 8
const ROWS = 10
const SHADES = ['#ffb27a', '#ff9a5c', '#ffc79c', '#1b1626']

/** The photo is covered with blocks. They pop away in a mixed order when it comes into view. */
export default function Portrait() {
  const [ref, seen] = useSeen<HTMLDivElement>()
  return (
    <div ref={ref} className={`tiles relative ${seen ? 'in' : ''}`}>
      <img src={personal.portrait} alt={`Portrait of ${personal.name}`} width={550} height={700} loading="lazy" className="aspect-[4/5] w-full rounded-2xl object-cover object-top" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid overflow-hidden rounded-2xl" style={{ gridTemplateColumns: `repeat(${COLUMNS}, 1fr)` }}>
        {Array.from({ length: COLUMNS * ROWS }, (_, i) => {
          const mix = (i * 37) % 80
          return <span key={i} className="tile" style={{ background: SHADES[mix % 11 === 0 ? 3 : mix % 3], transitionDelay: `${Math.floor(i / COLUMNS) * 45 + mix * 7}ms` }} />
        })}
      </div>
    </div>
  )
}
