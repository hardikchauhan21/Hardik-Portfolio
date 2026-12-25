/** Shows the part between ** as highlighted text. */
export default function Result({ text, className }: { text: string; className?: string }) {
  const [before, marked, after] = text.split('**')
  return (
    <p className={className}>
      {before}
      <mark className="marked">{marked}</mark>
      {after}
    </p>
  )
}
