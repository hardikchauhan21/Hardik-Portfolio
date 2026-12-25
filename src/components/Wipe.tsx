const COLUMNS = 8
const SHADES = ['#ffb27a', '#ff9a5c', '#ffc79c']

/** Columns of blocks that cover the screen between two pages. */
export default function Wipe({ phase }: { phase: 'cover' | 'open' }) {
  return (
    <div aria-hidden="true" className={`wipe wipe-${phase} pointer-events-none fixed inset-0 z-[60] flex`}>
      {Array.from({ length: COLUMNS }, (_, i) => (
        <span key={i} className="-mr-px h-full flex-1" style={{ background: SHADES[(i * 2) % 3], animationDelay: `${((i * 3) % COLUMNS) * 28}ms` }} />
      ))}
    </div>
  )
}
