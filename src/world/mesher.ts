import * as THREE from 'three'
import { FACES, TILES } from './atlas'
import { B, HEIGHT, SIZE, at, inside } from './terrain'

/**
 * Turns the blocks into one mesh. Only faces that touch air are kept, and each
 * corner is darkened by the blocks around it (ambient occlusion).
 */

const DIRS = [
  { n: [0, 1, 0], u: [1, 0, 0], v: [0, 0, -1], o: [0, 1, 1], face: 0, light: 1 },
  { n: [0, -1, 0], u: [1, 0, 0], v: [0, 0, 1], o: [0, 0, 0], face: 2, light: 0.72 },
  { n: [1, 0, 0], u: [0, 0, -1], v: [0, 1, 0], o: [1, 0, 1], face: 1, light: 0.95 },
  { n: [-1, 0, 0], u: [0, 0, 1], v: [0, 1, 0], o: [0, 0, 0], face: 1, light: 0.95 },
  { n: [0, 0, 1], u: [1, 0, 0], v: [0, 1, 0], o: [0, 0, 1], face: 1, light: 0.95 },
  { n: [0, 0, -1], u: [-1, 0, 0], v: [0, 1, 0], o: [1, 0, 0], face: 1, light: 0.95 },
]
const AO = [0.5, 0.68, 0.85, 1]

const isTree = (b: number) => b === B.leafA || b === B.leafB || b === B.snowyLeaf || b === B.trunk || b === B.lamp || b === B.flower

function geometry(pos: number[], nor: number[], uv: number[], col: number[], rise: number[], idx: number[]) {
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3))
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3))
  g.setAttribute('rise', new THREE.Float32BufferAttribute(rise, 2))
  g.setIndex(idx)
  return g
}

export function buildMeshes(blocks: Uint8Array) {
  const get = (x: number, y: number, z: number) => (inside(x, y, z) ? blocks[at(x, y, z)] : 0)
  const solid = (x: number, y: number, z: number) => {
    const b = get(x, y, z)
    return b !== 0 && b !== B.water && b !== B.flower
  }
  const land = { p: [] as number[], n: [] as number[], t: [] as number[], c: [] as number[], r: [] as number[], i: [] as number[] }
  const sea = { p: [] as number[], n: [] as number[], t: [] as number[], c: [] as number[], r: [] as number[], i: [] as number[] }
  const half = SIZE / 2

  for (let y = 0; y < HEIGHT; y++)
    for (let z = 0; z < SIZE; z++)
      for (let x = 0; x < SIZE; x++) {
        const b = blocks[at(x, y, z)]
        if (!b) continue
        const water = b === B.water
        const out = water ? sea : land
        const tree = isTree(b)
        const small = b === B.flower
        // When the block appears, and how far it travels: ground rises, trees drop.
        const delay = Math.hypot(x - half, z - half) * 0.028 + (tree ? 0.75 + y * 0.012 : (HEIGHT - y) * 0.004)
        const travel = tree ? 16 : -22
        const jitter = 0.94 + (((x * 73856093) ^ (y * 19349663) ^ (z * 83492791)) & 15) * 0.008
        const openTop = water && get(x, y + 1, z) !== B.water

        for (const d of DIRS) {
          const nx = x + d.n[0], ny = y + d.n[1], nz = z + d.n[2]
          if (water ? get(nx, ny, nz) !== 0 && get(nx, ny, nz) !== B.flower : !small && solid(nx, ny, nz)) continue
          if (small && d.n[1] === -1) continue
          const base = out.p.length / 3
          const tile = FACES[b][d.face]
          const ao: number[] = []
          for (const [cu, cv] of [[0, 0], [1, 0], [1, 1], [0, 1]]) {
            let vx = d.o[0] + d.u[0] * cu + d.v[0] * cv
            let vy = d.o[1] + d.u[1] * cu + d.v[1] * cv
            let vz = d.o[2] + d.u[2] * cu + d.v[2] * cv
            if (small) {
              vx = 0.36 + vx * 0.28
              vz = 0.36 + vz * 0.28
              vy *= 0.42
            }
            if (openTop && vy === 1) vy = 0.84
            out.p.push(x + vx - half, y + vy, z + vz - half)
            out.n.push(d.n[0], d.n[1], d.n[2])
            out.t.push((tile + 0.02 + cu * 0.96) / TILES, 0.02 + cv * 0.96)
            out.r.push(delay, travel)
            let level = 3
            if (!water && !small) {
              const su = cu ? 1 : -1, sv = cv ? 1 : -1
              const s1 = solid(nx + d.u[0] * su, ny + d.u[1] * su, nz + d.u[2] * su)
              const s2 = solid(nx + d.v[0] * sv, ny + d.v[1] * sv, nz + d.v[2] * sv)
              const co = solid(nx + d.u[0] * su + d.v[0] * sv, ny + d.u[1] * su + d.v[1] * sv, nz + d.u[2] * su + d.v[2] * sv)
              level = s1 && s2 ? 0 : 3 - (+s1 + +s2 + +co)
            }
            ao.push(level)
            const glow = b === B.lamp ? 2.2 : 1
            const shade = AO[level] * d.light * jitter * glow
            out.c.push(shade, shade, shade)
          }
          if (ao[0] + ao[2] > ao[1] + ao[3]) out.i.push(base, base + 1, base + 2, base, base + 2, base + 3)
          else out.i.push(base + 1, base + 2, base + 3, base + 1, base + 3, base)
        }
      }
  return {
    land: geometry(land.p, land.n, land.t, land.c, land.r, land.i),
    sea: geometry(sea.p, sea.n, sea.t, sea.c, sea.r, sea.i),
  }
}
