/**
 * Subtle neural-network / data-pipeline SVG used in the hero.
 * Purely decorative — marked aria-hidden.
 */
export default function NeuralVisual() {
  // Layer x-positions, neuron y-positions
  const layers = [
    { x: 40, neurons: [40, 110, 180, 250] },
    { x: 150, neurons: [75, 145, 215] },
    { x: 260, neurons: [40, 110, 180, 250] },
    { x: 370, neurons: [145] },
  ]

  const connections: string[] = []
  for (let i = 0; i < layers.length - 1; i++) {
    for (const y1 of layers[i].neurons) {
      for (const y2 of layers[i + 1].neurons) {
        connections.push(`M ${layers[i].x} ${y1} L ${layers[i + 1].x} ${y2}`)
      }
    }
  }

  return (
    <svg
      viewBox="0 0 410 290"
      className="w-full h-auto"
      aria-hidden="true"
      fill="none"
    >
      <defs>
        <linearGradient id="conn" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.3" />
        </linearGradient>
      </defs>

      {/* connections */}
      {connections.map((d, i) => (
        <path key={i} d={d} stroke="url(#conn)" strokeWidth="1" />
      ))}

      {/* animated signal paths */}
      <path
        d="M 40 110 L 150 75 L 260 40 L 370 145"
        stroke="#38bdf8"
        strokeWidth="1.5"
        strokeDasharray="6 18"
        className="animate-flow-dash"
        strokeLinecap="round"
        opacity="0.8"
      />
      <path
        d="M 40 250 L 150 215 L 260 250 L 370 145"
        stroke="#0ea5e9"
        strokeWidth="1.5"
        strokeDasharray="6 18"
        className="animate-flow-dash"
        strokeLinecap="round"
        opacity="0.5"
        style={{ animationDelay: '-1.5s' }}
      />

      {/* neurons */}
      {layers.map((layer, li) =>
        layer.neurons.map((y, ni) => (
          <g key={`${li}-${ni}`}>
            <circle cx={layer.x} cy={y} r="4.5" fill="#0e1014" stroke="#38bdf8" strokeOpacity="0.55" strokeWidth="1.25" />
            <circle cx={layer.x} cy={y} r="1.5" fill="#38bdf8" opacity="0.9" />
          </g>
        )),
      )}

      {/* labels */}
      <text x="40" y="282" fill="#52525b" fontSize="9" fontFamily="JetBrains Mono, monospace">input</text>
      <text x="130" y="282" fill="#52525b" fontSize="9" fontFamily="JetBrains Mono, monospace">features</text>
      <text x="230" y="282" fill="#52525b" fontSize="9" fontFamily="JetBrains Mono, monospace">layers</text>
      <text x="345" y="282" fill="#52525b" fontSize="9" fontFamily="JetBrains Mono, monospace">output</text>
    </svg>
  )
}
