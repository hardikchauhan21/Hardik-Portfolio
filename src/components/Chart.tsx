import type { ReactNode } from 'react'
import type { Project } from '../data/portfolio'

/**
 * Small charts of the main result. The numbers match the README of each repository.
 * Orange is the finding, grey is what it is compared with.
 */

type Kind = NonNullable<Project['chart']>

const INK = '#1b1626'
const SOFT = '#5a5366'
const GREY = '#9aa3af'
const TRACK = '#eceef1'
const MARK = '#ffb27a'

function Label({
  x,
  y,
  bold,
  end,
  light,
  children,
}: {
  x: number
  y: number
  bold?: boolean
  end?: boolean
  light?: boolean
  children: ReactNode
}) {
  return (
    <text
      x={x}
      y={y}
      fontSize={15}
      fill={light ? (bold ? '#fff' : '#c3cad3') : bold ? INK : SOFT}
      fontWeight={bold ? 700 : 400}
      textAnchor={end ? 'end' : 'start'}
    >
      {children}
    </text>
  )
}

function Row({
  y,
  x = 0,
  width = 440,
  label,
  value,
  share,
  fill,
  light,
}: {
  light?: boolean
  y: number
  x?: number
  width?: number
  label: string
  value: string
  share: number
  fill: string
}) {
  return (
    <>
      <Label light={light} x={x} y={y}>
        {label}
      </Label>
      <Label light={light} x={x + width} y={y} bold end>
        {value}
      </Label>
      <rect x={x} y={y + 10} width={width} height={16} fill={light ? '#2a323d' : TRACK} />
      <rect x={x} y={y + 10} width={width * share} height={16} fill={fill} className="bar" />
    </>
  )
}

/** The brain and the bars are separate pictures, so that they stack on a phone. */
function Scan({ label }: { label: string }) {
  return (
    <div role="img" aria-label={label} className="flex w-full flex-col items-center gap-8 sm:flex-row sm:gap-10">
      <svg viewBox="8 40 164 220" className="h-auto w-36 shrink-0 sm:w-[30%]">
        <ellipse cx={90} cy={150} rx={80} ry={108} fill="#3a4350" />
        <ellipse cx={90} cy={150} rx={72} ry={100} fill="#59636f" />
        <path d="M90 52V248" stroke="#3a4350" strokeWidth={4} />
        <path
          transform="translate(-25)"
          d="M88 74q-22 20-6 40t-14 42M64 178q22 12 12 38M99 118q-14 16 0 34M142 74q22 20 6 40M166 184q-22 10-12 34M131 176q14 12 0 34"
          fill="none"
          stroke="#7d8793"
          strokeWidth={5}
          strokeLinecap="round"
        />
        <rect x={109} y={112} width={56} height={56} fill="#171320" stroke={MARK} strokeWidth={3} strokeDasharray="7 5" />
      </svg>
      <svg viewBox="225 4 335 276" className="h-auto w-full">
        <Label light x={225} y={24} bold>
          Tumor covered.
        </Label>
        <Label light x={225} y={46} bold>
          Does the model still say “tumor”?
        </Label>
        <Row light x={225} width={335} y={116} label="First model" value="94%" share={0.945} fill={GREY} />
        <Row light x={225} width={335} y={186} label="After retraining" value="11%" share={0.109} fill={MARK} />
        <Label light x={225} y={272}>
          Same brain scans, tumor painted out
        </Label>
      </svg>
    </div>
  )
}

function Leak() {
  return (
    <>
      <Label x={0} y={18} bold>
        Balanced accuracy, same method
      </Label>
      <Row y={58} label="Usual split" value="64.1%" share={0.641} fill={GREY} />
      <Row y={118} label="Clean split" value="50.9%" share={0.509} fill={MARK} />
    </>
  )
}

function Federated() {
  return (
    <>
      <Label x={0} y={18} bold>
        AUC with very different, slow hospitals
      </Label>
      <Row y={58} label="FedAvg" value="0.862" share={0.862} fill={GREY} />
      <Row y={118} label="FedProx" value="0.919" share={0.919} fill={MARK} />
    </>
  )
}

function Length() {
  const zero = 200
  const unit = 32
  return (
    <>
      <Label x={0} y={18} bold>
        Llama lead over MedGemma, ROUGE-1 points
      </Label>
      <Label x={0} y={70}>
        As written
      </Label>
      <rect x={zero} y={56} width={5.8 * unit} height={20} fill={GREY} className="bar" />
      <Label x={zero + 5.8 * unit + 10} y={71} bold>
        +5.8
      </Label>
      <Label x={0} y={122}>
        Same length
      </Label>
      <rect x={zero - 1.1 * unit} y={108} width={1.1 * unit} height={20} fill={MARK} className="bar bar-left" />
      <Label x={zero - 1.1 * unit - 10} y={123} bold end>
        −1.1
      </Label>
      <line x1={zero} x2={zero} y1={46} y2={138} stroke={INK} strokeWidth={1.5} />
    </>
  )
}

const CHARTS: Record<Exclude<Kind, 'scan'>, { draw: () => JSX.Element; size: [number, number]; label: string }> = {
  leak: { draw: Leak, size: [440, 150], label: 'The same method scores 64.1% on the usual split and 50.9% on the clean split.' },
  federated: { draw: Federated, size: [440, 150], label: 'FedAvg reached 0.862 AUC and FedProx 0.919.' },
  length: {
    draw: Length,
    size: [440, 150],
    label: 'Llama leads MedGemma by 5.8 ROUGE-1 points as written and trails by 1.1 at the same length.',
  },
}

export default function Chart({ kind }: { kind: Kind }) {
  if (kind === 'scan') {
    return <Scan label="With the tumor covered, the first model still said tumor on 94% of brain scans. After retraining it is 11%." />
  }
  const { draw: Draw, size, label } = CHARTS[kind]
  return (
    <svg viewBox={`0 0 ${size[0]} ${size[1]}`} className="h-auto w-full" role="img" aria-label={label}>
      <Draw />
    </svg>
  )
}
