import type { ReactNode } from 'react'
import type { VisualKind } from '../data/portfolio'

/**
 * One small chart per project, drawn from its measured results.
 * The numbers match the README of each repository.
 */

const ACCENT = '#38bdf8'
const MUTED = '#64748b'
const TRACK = '#1e2a38'
const INK = '#f4f4f5'
const SOFT = '#a1a1aa'

interface LabelProps {
  x: number
  y: number
  children: ReactNode
  size?: number
  fill?: string
  weight?: number
  end?: boolean
}

function Label({ x, y, children, size = 14, fill = SOFT, weight = 400, end }: LabelProps) {
  return (
    <text x={x} y={y} fontSize={size} fill={fill} fontWeight={weight} textAnchor={end ? 'end' : 'start'}>
      {children}
    </text>
  )
}

function Bar({ x = 20, y, width, fill, height = 12 }: { x?: number; y: number; width: number; fill: string; height?: number }) {
  return <rect x={x} y={y} width={width} height={height} rx={3} fill={fill} />
}

/** A labelled share of a whole. */
function Row({ y, label, value, share, fill }: { y: number; label: string; value: string; share: number; fill: string }) {
  return (
    <>
      <Label x={20} y={y}>{label}</Label>
      <Label x={380} y={y} fill={INK} weight={600} end>{value}</Label>
      <Bar y={y + 9} width={360} fill={TRACK} />
      <Bar y={y + 9} width={360 * share} fill={fill} />
    </>
  )
}

function Cases() {
  const grid = (right: number, top: number, fill: string) =>
    Array.from({ length: 40 }, (_, i) => (
      <rect key={i} x={20 + (i % 20) * 18.1} y={top + Math.floor(i / 20) * 19} width={15} height={15} rx={3} fill={i < right ? fill : TRACK} />
    ))
  return (
    <>
      <Label x={20} y={40} fill={INK} weight={600}>The agent</Label>
      <Label x={380} y={40} fill={INK} weight={600} end>33 of 40 right</Label>
      {grid(33, 52, ACCENT)}
      <Label x={20} y={132}>Same model, one prompt</Label>
      <Label x={380} y={132} end>24 of 40 right</Label>
      {grid(24, 144, MUTED)}
    </>
  )
}

function Answers() {
  const parts = [
    { n: 21, name: 'correct', fill: ACCENT },
    { n: 19, name: 'partly correct', fill: '#0f6fa3' },
    { n: 3, name: 'wrong', fill: '#fb7185' },
    { n: 57, name: 'refused', fill: '#334155' },
  ]
  let x = 20
  return (
    <>
      <Label x={20} y={40} fill={INK} weight={600}>100 unseen questions</Label>
      {parts.map((p) => {
        const left = x
        x += p.n * 3.54 + 2
        return <Bar key={p.name} x={left} y={56} width={p.n * 3.54} height={34} fill={p.fill} />
      })}
      {parts.map((p, i) => {
        const left = 20 + (i % 2) * 180
        const top = 132 + Math.floor(i / 2) * 36
        return (
          <g key={p.name}>
            <rect x={left} y={top - 11} width={12} height={12} rx={3} fill={p.fill} />
            <Label x={left + 22} y={top} fill={INK} weight={600}>{p.n}</Label>
            <Label x={left + 46} y={top}>{p.name}</Label>
          </g>
        )
      })}
    </>
  )
}

function Scan() {
  return (
    <>
      <rect x={20} y={20} width={120} height={180} rx={10} fill="#050c12" stroke={TRACK} />
      <ellipse cx={80} cy={110} rx={45} ry={60} fill="#1f3646" stroke="#40607a" strokeWidth={2.5} />
      <path
        d="M80 52V168M63 62q-14 12-4 24t-8 24M53 126q12 8 6 22M97 62q14 12 4 24M105 132q-12 6-6 20"
        fill="none" stroke="#40607a" strokeWidth={2.5} strokeLinecap="round"
      />
      <rect x={90} y={87} width={33} height={33} rx={4} fill="#050c12" stroke={ACCENT} strokeWidth={2} strokeDasharray="5 4" />
      <Label x={162} y={38} fill={INK} weight={600}>Tumor covered.</Label>
      <Label x={162} y={58} fill={INK} weight={600}>Does it still say “tumor”?</Label>
      <Label x={162} y={98}>First model</Label>
      <Label x={380} y={98} fill={INK} weight={600} end>94%</Label>
      <Bar x={162} y={107} width={218} fill={TRACK} />
      <Bar x={162} y={107} width={218 * 0.945} fill={MUTED} />
      <Label x={162} y={156}>Now</Label>
      <Label x={380} y={156} fill={INK} weight={600} end>11%</Label>
      <Bar x={162} y={165} width={218} fill={TRACK} />
      <Bar x={162} y={165} width={218 * 0.109} fill={ACCENT} />
    </>
  )
}

function Leak() {
  return (
    <>
      <Label x={20} y={36} fill={INK} weight={600}>Same method, balanced accuracy</Label>
      <Row y={78} label="Published split" value="64.1%" share={0.641} fill={MUTED} />
      <Row y={136} label="Clean split, no shared lesions" value="50.9%" share={0.509} fill={ACCENT} />
    </>
  )
}

function Federated() {
  return (
    <>
      <Label x={20} y={36} fill={INK} weight={600}>Very different hospitals, 80% slow</Label>
      <Row y={78} label="FedAvg" value="0.862 AUC" share={0.862} fill={MUTED} />
      <Row y={136} label="FedProx" value="0.919 AUC" share={0.919} fill={ACCENT} />
    </>
  )
}

function Length() {
  const zero = 200
  return (
    <>
      <Label x={20} y={36} fill={INK} weight={600}>Llama lead over MedGemma, ROUGE-1</Label>
      <Label x={20} y={88}>As written</Label>
      <Bar x={zero} y={75} width={5.8 * 22} height={18} fill={MUTED} />
      <Label x={zero + 5.8 * 22 + 8} y={89} fill={INK} weight={600}>+5.8</Label>
      <Label x={20} y={146}>Same length</Label>
      <Bar x={zero - 1.1 * 22} y={133} width={1.1 * 22} height={18} fill={ACCENT} />
      <Label x={zero - 1.1 * 22 - 8} y={147} fill={INK} weight={600} end>−1.1</Label>
      <line x1={zero} x2={zero} y1={64} y2={162} stroke={MUTED} />
    </>
  )
}

const VISUALS: Record<VisualKind, { draw: () => JSX.Element; height: number; label: string }> = {
  cases: { draw: Cases, height: 200, label: 'The agent got 33 of 40 hard cases right. The same model with one prompt got 24.' },
  answers: { draw: Answers, height: 200, label: 'Of 100 unseen questions, 21 answers were correct, 19 partly correct, 3 wrong and 57 refused.' },
  scan: { draw: Scan, height: 220, label: 'With the tumor covered, the first model still said tumor on 94% of brain scans. The current one does on 11%.' },
  leak: { draw: Leak, height: 175, label: 'The same method scores 64.1% on the published split and 50.9% on a clean split.' },
  federated: { draw: Federated, height: 175, label: 'FedAvg reached 0.862 AUC and FedProx 0.919.' },
  length: { draw: Length, height: 175, label: 'Llama leads MedGemma by 5.8 ROUGE-1 points as written and trails by 1.1 at the same length.' },
}

export default function ProjectVisual({ variant }: { variant: VisualKind }) {
  const { draw: Draw, height, label } = VISUALS[variant]
  return (
    <svg viewBox={`0 0 400 ${height}`} className="h-auto w-full" role="img" aria-label={label}>
      <Draw />
    </svg>
  )
}
