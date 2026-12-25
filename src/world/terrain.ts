/** Makes a small floating island out of blocks. Same seed, same island. */

export const SIZE = 46
export const HEIGHT = 40
const SEA = 17

export const B = {
  air: 0, grass: 1, dirt: 2, stone: 3, sand: 4, water: 5, trunk: 6, leafA: 7, leafB: 8, snow: 9, snowyLeaf: 10, lamp: 11, brick: 12, ore: 13, flower: 14,
} as const

export type Biome = 'sunset' | 'blossom' | 'snow' | 'night'
export const BIOMES: Biome[] = ['sunset', 'blossom', 'snow', 'night']

export interface Island {
  blocks: Uint8Array
  /** Height of the ground (without trees) in each column, or -1 outside the island. */
  ground: Int16Array
  lamps: [number, number, number][]
}

export const at = (x: number, y: number, z: number) => (y * SIZE + z) * SIZE + x
export const inside = (x: number, y: number, z: number) => x >= 0 && y >= 0 && z >= 0 && x < SIZE && y < HEIGHT && z < SIZE

export function random(seed: number) {
  let s = seed >>> 0
  return () => {
    s = (s + 0x6d2b79f5) >>> 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Perlin noise in two dimensions, between about -1 and 1. */
function perlin(seed: number) {
  const next = random(seed)
  const p = Array.from({ length: 256 }, (_, i) => i)
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(next() * (i + 1))
    ;[p[i], p[j]] = [p[j], p[i]]
  }
  const grad = (h: number, x: number, y: number) => {
    const a = (h / 256) * Math.PI * 2
    return Math.cos(a) * x + Math.sin(a) * y
  }
  const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10)
  const one = (x: number, y: number) => {
    const X = Math.floor(x), Y = Math.floor(y), fx = x - X, fy = y - Y
    const h = (i: number, j: number) => p[(p[(X + i) & 255] + Y + j) & 255]
    const u = fade(fx), v = fade(fy)
    const a = grad(h(0, 0), fx, fy) * (1 - u) + grad(h(1, 0), fx - 1, fy) * u
    const b = grad(h(0, 1), fx, fy - 1) * (1 - u) + grad(h(1, 1), fx - 1, fy - 1) * u
    return (a * (1 - v) + b * v) * 1.5
  }
  return (x: number, y: number, octaves = 4) => {
    let sum = 0, amp = 1, f = 1, total = 0
    for (let o = 0; o < octaves; o++) {
      sum += one(x * f + o * 19.7, y * f - o * 7.3) * amp
      total += amp
      amp *= 0.5
      f *= 2
    }
    return sum / total
  }
}

export function makeIsland(seed: number, biome: Biome): Island {
  const next = random(seed ^ 0x9e3779b9)
  const noise = perlin(seed)
  const blocks = new Uint8Array(SIZE * SIZE * HEIGHT)
  const ground = new Int16Array(SIZE * SIZE).fill(-1)
  const lamps: Island['lamps'] = []
  const set = (x: number, y: number, z: number, b: number, soft = false) => {
    if (inside(x, y, z) && !(soft && blocks[at(x, y, z)])) blocks[at(x, y, z)] = b
  }
  const mid = (SIZE - 1) / 2
  const peak = biome === 'snow' ? 15 : 8
  const angle = next() * Math.PI * 2
  const px = mid + Math.cos(angle) * 9, pz = mid + Math.sin(angle) * 9
  const riverTurn = angle + Math.PI / 2 + (next() - 0.5)

  for (let z = 0; z < SIZE; z++)
    for (let x = 0; x < SIZE; x++) {
      const dx = (x - mid) / mid, dz = (z - mid) / mid
      const r = Math.hypot(dx, dz) + noise(x * 0.09 + 50, z * 0.09, 3) * 0.24
      if (r > 0.9) continue
      const hill = Math.max(0, 1 - Math.hypot(x - px, z - pz) / 15)
      let h = SEA + 1.6 + noise(x * 0.055, z * 0.055, 4) * 5 + hill * hill * peak
      // A river runs from the middle to the edge, where it falls off.
      const along = (x - mid) * Math.cos(riverTurn) + (z - mid) * Math.sin(riverTurn)
      const side = -(x - mid) * Math.sin(riverTurn) + (z - mid) * Math.cos(riverTurn) + Math.sin(along * 0.28) * 2.4
      const wide = along > -4 ? 2.1 : 4.6 - Math.abs(along + 7) * 0.5
      if (along > -13 && Math.abs(side) < wide + 2.4) {
        const k = Math.max(0, Math.min(1, (Math.abs(side) - wide) / 2.4))
        h = (SEA - 1.6) * (1 - k) + h * k
      }
      h = Math.max(SEA - 3, Math.min(HEIGHT - 10, Math.round(h)))
      const under = Math.round(SEA - 2 - Math.pow(Math.max(0, 0.9 - r), 0.72) * 15 - Math.abs(noise(x * 0.16, z * 0.16 + 90, 3)) * 5)
      const beach = h <= SEA
      const cold = biome === 'snow' && h > SEA + 4 + noise(x * 0.2, z * 0.2, 2) * 3
      for (let y = Math.max(0, under); y <= h; y++) {
        const depth = h - y
        let b: number = B.stone
        if (depth === 0) b = beach ? B.sand : cold || biome === 'snow' ? B.snow : B.grass
        else if (depth < 3) b = beach ? B.sand : hill > 0.62 && biome === 'snow' ? B.stone : B.dirt
        else if (next() < 0.022) b = B.ore
        set(x, y, z, b)
      }
      ground[z * SIZE + x] = h
    }

  // Water, and waterfalls where it reaches the edge.
  const wet: [number, number][] = []
  for (let z = 0; z < SIZE; z++)
    for (let x = 0; x < SIZE; x++) {
      const h = ground[z * SIZE + x]
      if (h < 0 || h >= SEA) continue
      for (let y = h + 1; y <= SEA; y++) set(x, y, z, B.water)
      wet.push([x, z])
    }
  for (const [x, z] of wet)
    for (const [ax, az] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + ax, nz = z + az
      if (nx < 0 || nz < 0 || nx >= SIZE || nz >= SIZE || ground[nz * SIZE + nx] >= 0) continue
      const drop = 9 + Math.floor(next() * 7)
      for (let y = SEA; y > SEA - drop; y--) set(nx, y, nz, B.water, true)
    }

  const flat = (x: number, z: number) => {
    const h = ground[z * SIZE + x]
    return h > SEA && Math.hypot(x - mid, z - mid) < mid * 0.78 ? h : -1
  }
  const ball = (cx: number, cy: number, cz: number, rx: number, ry: number) => {
    for (let y = -ry; y <= ry; y++)
      for (let z = -rx; z <= rx; z++)
        for (let x = -rx; x <= rx; x++) {
          const d = (x * x + z * z) / (rx * rx + 0.6) + (y * y) / (ry * ry + 0.4)
          if (d > 1 || (d > 0.72 && next() < 0.3)) continue
          set(Math.round(cx + x), Math.round(cy + y), Math.round(cz + z), next() < 0.3 ? B.leafB : B.leafA, true)
        }
  }
  const spots: [number, number][] = []
  const far = (x: number, z: number, d: number) => spots.every(([a, b]) => Math.hypot(a - x, b - z) >= d)
  const wanted = biome === 'snow' ? 17 : 11
  for (let tries = 0; tries < 500 && spots.length < wanted; tries++) {
    const x = 4 + Math.floor(next() * (SIZE - 8)), z = 4 + Math.floor(next() * (SIZE - 8))
    const h = flat(x, z)
    if (h < 0 || h > SEA + 11 || !far(x, z, biome === 'snow' ? 4 : 6)) continue
    spots.push([x, z])
    if (biome === 'snow') {
      // Deodar
      const tall = 7 + Math.floor(next() * 4)
      for (let y = 1; y <= tall; y++) set(x, h + y, z, B.trunk)
      for (let y = 2; y <= tall + 1; y++) {
        const w = Math.max(0, Math.min(3, Math.floor((tall + 2 - y) / 2.4) + ((tall - y) % 2 === 0 ? 1 : 0)))
        for (let a = -w; a <= w; a++)
          for (let b = -w; b <= w; b++)
            if (Math.abs(a) + Math.abs(b) <= w + (w > 1 ? 1 : 0)) set(x + a, h + y, z + b, (tall - y) % 2 === 0 ? B.snowyLeaf : B.leafA, true)
      }
      set(x, h + tall + 2, z, B.snowyLeaf)
    } else {
      const tall = 4 + Math.floor(next() * 3)
      const lean = next() < 0.5 ? 1 : -1
      for (let y = 1; y <= tall; y++) set(x + (y > tall - 2 ? lean : 0), h + y, z, B.trunk)
      const cx = x + lean, cy = h + tall + 1
      ball(cx, cy, z, 3, 2)
      ball(cx + 2 * lean, cy - 1, z + 1, 2, 1)
      ball(cx - 2 * lean, cy, z - 2, 2, 1)
      if (next() < 0.6) ball(cx, cy + 2, z, 2, 1)
    }
  }
  // Lamps
  let left = biome === 'night' ? 6 : 2
  for (let tries = 0; tries < 300 && left > 0; tries++) {
    const x = 5 + Math.floor(next() * (SIZE - 10)), z = 5 + Math.floor(next() * (SIZE - 10))
    const h = flat(x, z)
    if (h < 0 || h > SEA + 5 || !far(x, z, 3) || blocks[at(x, h + 1, z)] || blocks[at(x, h + 4, z)]) continue
    spots.push([x, z])
    set(x, h + 1, z, B.trunk)
    set(x, h + 2, z, B.trunk)
    set(x, h + 3, z, B.lamp)
    lamps.push([x, h + 3, z])
    left--
  }
  // Flowers
  if (biome !== 'snow')
    for (let i = 0; i < 90; i++) {
      const x = Math.floor(next() * SIZE), z = Math.floor(next() * SIZE)
      const h = ground[z * SIZE + x]
      if (h > SEA && blocks[at(x, h, z)] === B.grass) set(x, h + 1, z, B.flower, true)
    }
  return { blocks, ground, lamps }
}
