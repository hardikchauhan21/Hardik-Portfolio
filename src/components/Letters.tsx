import { useSeen } from '../motion'

/** Text whose letters come in one after another. Screen readers get the plain text. */
export default function Letters({ text, drop }: { text: string; drop?: boolean }) {
  const [ref, seen] = useSeen<HTMLSpanElement>()
  let i = 0
  return (
    <span ref={ref} className={`letters ${drop ? 'letters-drop' : ''} ${seen ? 'in' : ''}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(' ').map((word, w) => (
          <span key={w}>
            {w > 0 && ' '}
            <span className="word">
              {[...word].map((letter, k) => (
                <span key={k} className="letter" style={{ transitionDelay: `${i++ * 32}ms` }}>
                  {letter}
                </span>
              ))}
            </span>
          </span>
        ))}
      </span>
    </span>
  )
}
