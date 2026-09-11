interface ProjectVisualProps {
  variant: 'medical' | 'forensics'
}

/**
 * Abstract technical visualizations for project cards.
 * Purely decorative SVG — no stock imagery, no real patient data.
 */
export default function ProjectVisual({ variant }: ProjectVisualProps) {
  if (variant === 'medical') {
    return (
      <svg viewBox="0 0 400 220" className="h-full w-full" aria-hidden="true" fill="none">
        {/* scan frame */}
        <rect x="30" y="30" width="160" height="160" rx="12" stroke="#27272a" strokeWidth="1.5" fill="#101216" />
        {/* abstract MRI slice */}
        <circle cx="110" cy="110" r="58" stroke="#3f3f46" strokeWidth="1.5" />
        <circle cx="110" cy="110" r="40" stroke="#3f3f46" strokeWidth="1" strokeDasharray="4 4" />
        <path d="M 78 95 Q 110 70 142 95 Q 150 125 128 140 Q 110 148 92 140 Q 70 125 78 95 Z" stroke="#52525b" strokeWidth="1.5" fill="#18181b" />
        {/* Grad-CAM heat region */}
        <ellipse cx="96" cy="118" rx="20" ry="14" fill="url(#heat)" opacity="0.55" />
        <ellipse cx="96" cy="118" rx="10" ry="7" fill="#38bdf8" opacity="0.25" />
        {/* crosshairs */}
        <line x1="110" y1="46" x2="110" y2="74" stroke="#38bdf8" strokeOpacity="0.5" strokeWidth="1" />
        <line x1="110" y1="146" x2="110" y2="174" stroke="#38bdf8" strokeOpacity="0.5" strokeWidth="1" />
        {/* prediction card */}
        <g fontFamily="JetBrains Mono, monospace">
          <rect x="220" y="45" width="150" height="52" rx="8" stroke="#27272a" fill="#101216" />
          <text x="234" y="68" fill="#71717a" fontSize="9">prediction</text>
          <text x="234" y="86" fill="#38bdf8" fontSize="13" fontWeight="600">TUMOR · 0.98</text>
          <rect x="220" y="110" width="150" height="80" rx="8" stroke="#27272a" fill="#101216" />
          <text x="234" y="132" fill="#71717a" fontSize="9">grad-cam region</text>
          <rect x="234" y="144" width="120" height="6" rx="3" fill="#27272a" />
          <rect x="234" y="144" width="104" height="6" rx="3" fill="url(#heatbar)" />
          <text x="234" y="172" fill="#a1a1aa" fontSize="9">activation: high confidence</text>
        </g>
        {/* pipeline hint */}
        <path d="M 190 110 L 220 71" stroke="#38bdf8" strokeOpacity="0.4" strokeDasharray="4 4" />
        <defs>
          <radialGradient id="heat">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="60%" stopColor="#0ea5e9" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="heatbar" x1="0" x2="1">
            <stop offset="0%" stopColor="#0ea5e9" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
        </defs>
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 400 220" className="h-full w-full" aria-hidden="true" fill="none">
      {/* input image */}
      <rect x="24" y="40" width="90" height="140" rx="10" stroke="#27272a" strokeWidth="1.5" fill="#101216" />
      <circle cx="69" cy="95" r="26" stroke="#52525b" strokeWidth="1.5" />
      <path d="M 40 155 L 62 128 L 78 145 L 90 132 L 98 155 Z" stroke="#52525b" strokeWidth="1.5" fill="#18181b" />
      {/* frequency spectrum */}
      <rect x="138" y="40" width="90" height="65" rx="10" stroke="#27272a" fill="#101216" />
      <g stroke="#38bdf8" strokeOpacity="0.55">
        <line x1="150" y1="90" x2="150" y2="72" /><line x1="158" y1="90" x2="158" y2="60" />
        <line x1="166" y1="90" x2="166" y2="80" /><line x1="174" y1="90" x2="174" y2="52" />
        <line x1="182" y1="90" x2="182" y2="68" /><line x1="190" y1="90" x2="190" y2="58" />
        <line x1="198" y1="90" x2="198" y2="78" /><line x1="206" y1="90" x2="206" y2="62" />
        <line x1="214" y1="90" x2="214" y2="84" />
      </g>
      {/* texture / edges */}
      <rect x="138" y="115" width="90" height="65" rx="10" stroke="#27272a" fill="#101216" />
      <g stroke="#52525b" strokeWidth="1">
        <path d="M 150 165 L 165 140 L 180 160 L 195 138 L 212 158" />
        <path d="M 150 175 L 168 152 L 184 170 L 200 150 L 216 168" strokeOpacity="0.5" />
      </g>
      {/* binary network */}
      <g stroke="#38bdf8" strokeOpacity="0.3">
        <line x1="252" y1="70" x2="290" y2="55" /><line x1="252" y1="70" x2="290" y2="110" />
        <line x1="252" y1="165" x2="290" y2="125" /><line x1="252" y1="165" x2="290" y2="180" />
        <line x1="290" y1="55" x2="330" y2="105" /><line x1="290" y1="110" x2="330" y2="115" />
        <line x1="290" y1="125" x2="330" y2="125" /><line x1="290" y1="180" x2="330" y2="135" />
      </g>
      {[[252,70],[252,165],[290,55],[290,110],[290,125],[290,180]].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="4" fill="#0e1014" stroke="#38bdf8" strokeOpacity="0.6" />
      ))}
      {/* output */}
      <rect x="316" y="92" width="68" height="56" rx="10" stroke="#38bdf8" strokeOpacity="0.5" fill="#0e1420" />
      <text x="350" y="117" textAnchor="middle" fill="#38bdf8" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">AI-GEN</text>
      <text x="350" y="133" textAnchor="middle" fill="#71717a" fontSize="8" fontFamily="JetBrains Mono, monospace">0.86</text>
      {/* feature labels */}
      <g fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#71717a">
        <text x="138" y="34">FFT</text>
        <text x="138" y="192">LBP · SOBEL</text>
        <text x="252" y="34">BNext-S · BNN</text>
      </g>
      {/* arrows */}
      <g stroke="#3f3f46" strokeWidth="1.5">
        <line x1="114" y1="110" x2="134" y2="72" /><path d="M 134 72 l -6 1 m 6 -1 l -3 5" />
        <line x1="114" y1="110" x2="134" y2="148" /><path d="M 134 148 l -6 -1 m 6 1 l -3 -5" />
        <line x1="228" y1="110" x2="248" y2="110" /><path d="M 248 110 l -5 -3 m 5 3 l -5 3" />
      </g>
    </svg>
  )
}
