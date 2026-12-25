import * as THREE from 'three'

/** Animals made of boxes. One unit is one pixel; a block is 8 units wide. */

export type Kind = 'redpanda' | 'yak' | 'monal' | 'dog' | 'cat' | 'robot' | 'bug'

export interface Critter {
  group: THREE.Group
  head: THREE.Group
  legs: THREE.Object3D[]
  tail?: THREE.Object3D
}

type Box = [x: number, y: number, z: number, w: number, h: number, d: number, color: string]

const geo = new THREE.BoxGeometry(1, 1, 1)
const materials = new Map<string, THREE.MeshLambertMaterial>()
function material(color: string) {
  let m = materials.get(color)
  if (!m) materials.set(color, (m = new THREE.MeshLambertMaterial({ color })))
  return m
}

/** x, y, z is the middle of the bottom of the box. The animal looks along +z. */
function part(boxes: Box[], at: [number, number, number] = [0, 0, 0]) {
  const g = new THREE.Group()
  g.position.set(...at)
  for (const [x, y, z, w, h, d, color] of boxes) {
    const m = new THREE.Mesh(geo, material(color))
    m.scale.set(w, h, d)
    m.position.set(x, y + h / 2, z)
    m.castShadow = m.receiveShadow = true
    g.add(m)
  }
  return g
}

function assemble(body: Box[], head: THREE.Group, legs: [number, number, number, number, number, string, string?][], tail?: THREE.Group): Critter {
  const group = new THREE.Group()
  group.add(part(body), head)
  if (tail) group.add(tail)
  const feet = legs.map(([x, top, z, w, h, color, foot]) => {
    const boxes: Box[] = [[0, -h, 0, w, h, w, color]]
    if (foot) boxes.push([0, -h, 0.05, w + 0.1, h * 0.3, w + 0.1, foot])
    const l = part(boxes, [x, top, z])
    group.add(l)
    return l
  })
  return { group, head, legs: feet, tail }
}

const four = (x: number, top: number, front: number, back: number, w: number, color: string, foot?: string) =>
  [[-x, top, front, w, top, color, foot], [x, top, front, w, top, color, foot], [-x, top, back, w, top, color, foot], [x, top, back, w, top, color, foot]] as [number, number, number, number, number, string, string?][]

export function makeCritter(kind: Kind): Critter {
  switch (kind) {
    case 'redpanda': {
      const R = '#c4552d', D = '#2e211f', W = '#fff1e2'
      const head = part([
        [0, -2, 1.5, 7, 5, 5, R], [0, -2, 4.3, 3.2, 2.2, 1.6, W], [0, -0.6, 5.2, 1.2, 0.8, 0.5, D],
        [-2.6, -1.6, 4.05, 1.6, 2, 0.3, W], [2.6, -1.6, 4.05, 1.6, 2, 0.3, W], [-1.8, 1.9, 4.05, 1.3, 0.8, 0.3, W], [1.8, 1.9, 4.05, 1.3, 0.8, 0.3, W],
        [-1.9, 0.5, 4.1, 0.9, 0.9, 0.3, D], [1.9, 0.5, 4.1, 0.9, 0.9, 0.3, D],
        [-2.8, 3, 1.4, 2, 2, 1, W], [2.8, 3, 1.4, 2, 2, 1, W], [-2.8, 3, 1.95, 1.1, 1.2, 0.2, D], [2.8, 3, 1.95, 1.1, 1.2, 0.2, D],
      ], [0, 6, 4])
      const tail = part([0, 1, 2, 3, 4].map((i) => [0, -1.2, -1.2 - i * 2, 2.7, 2.7, 2, i % 2 ? '#e79a63' : i === 4 ? D : R] as Box), [0, 5.4, -4])
      return assemble([[0, 3, 0, 5.4, 4.6, 9, R], [0, 2.7, 0, 4.4, 0.6, 8, D]], head, four(1.7, 3.2, 3, -3, 1.9, D), tail)
    }
    case 'yak': {
      const C = '#4a3630', L = '#33241f', H = '#e8dcc4'
      const head = part([
        [0, -3, 2, 5, 5.4, 5, C], [0, -3.2, 5, 3.8, 3, 1.8, '#cdb59c'], [-0.9, -2, 5.95, 0.6, 0.6, 0.2, L], [0.9, -2, 5.95, 0.6, 0.6, 0.2, L],
        [-2.2, 0, 4.4, 0.8, 0.9, 0.4, '#16100e'], [2.2, 0, 4.4, 0.8, 0.9, 0.4, '#16100e'], [0, 2, 2.6, 3.6, 1.4, 4, L],
        [-3.7, 1, 1.6, 2.6, 1.1, 1.1, H], [3.7, 1, 1.6, 2.6, 1.1, 1.1, H], [-4.6, 1.8, 1.6, 1, 2.2, 1, H], [4.6, 1.8, 1.6, 1, 2.2, 1, H],
      ], [0, 9, 6])
      const tail = part([[0, -5, -0.5, 1.6, 5, 1.6, L]], [0, 9, -7])
      return assemble([[0, 4.5, 0, 7.6, 7, 13, C], [0, 2.4, 0, 8.2, 3.4, 12, L], [0, 10.8, 2.5, 5.6, 1.4, 6, C], [0, 11, -2.5, 6, 1, 4.6, '#d9593d'], [0, 11, -2.5, 6.2, 1.05, 1.2, '#ffd27a']], head, four(2.4, 4, 4, -4, 2.2, L), tail)
    }
    case 'monal': {
      const head = part([[0, -1, 0.6, 2.8, 3, 2.8, '#1f9e78'], [0, -0.2, 2.6, 1, 0.9, 1.6, '#e9c46a'], [-1.45, 0.6, 1.1, 0.2, 0.8, 0.8, '#14202a'], [1.45, 0.6, 1.1, 0.2, 0.8, 0.8, '#14202a'], [0, 2, 0, 0.5, 2.2, 0.5, '#2f6fd0'], [0, 4, -0.2, 1.1, 0.8, 0.8, '#36c1b0']], [0, 7, 2.4])
      const tail = part([[0, -0.6, -2, 3, 0.8, 4, '#c96a2b'], [0, -0.7, -4, 3.4, 0.8, 0.8, '#e59a4c']], [0, 5.4, -3])
      return assemble([[0, 2.6, 0, 4.2, 4, 6, '#20305e'], [0, 5, 2, 3, 2.4, 2.4, '#c2542b'], [-2.3, 3.4, -0.4, 0.8, 2.6, 5, '#2b62c4'], [2.3, 3.4, -0.4, 0.8, 2.6, 5, '#2b62c4'], [0, 6.5, -1.6, 2.8, 0.5, 2.6, '#f4f2ee']], head, [[-1, 2.6, 0.3, 0.7, 2.6, '#d9a441'], [1, 2.6, 0.3, 0.7, 2.6, '#d9a441']], tail)
    }
    case 'dog': {
      const C = '#d9a066', W = '#fff4e6', D = '#3a2a22'
      const head = part([[0, -2, 1.5, 5.4, 5, 4.6, C], [0, -2, 4.6, 2.8, 2.4, 2, W], [0, -0.2, 5.6, 1.2, 0.8, 0.4, D], [-1.6, 0.8, 3.85, 0.8, 0.9, 0.2, D], [1.6, 0.8, 3.85, 0.8, 0.9, 0.2, D], [-2.9, -0.6, 1.4, 0.9, 3.4, 2, '#a86f3d'], [2.9, -0.6, 1.4, 0.9, 3.4, 2, '#a86f3d'], [0, -2.7, 4.7, 1.3, 0.9, 1, '#ef7a85']], [0, 8, 4])
      const tail = part([[0, 0, -0.4, 1.3, 3.6, 1.3, C], [0, 3, -0.4, 1.35, 1, 1.35, W]], [0, 7.2, -4])
      return assemble([[0, 4, 0, 4.8, 4.4, 9.4, C], [0, 3.8, 1, 3.4, 0.8, 6, W], [0, 6.2, 3.6, 5, 1, 1, '#3f7fd6']], head, four(1.5, 4.2, 3.2, -3.4, 1.6, C, W), tail)
    }
    case 'cat': {
      const C = '#3a3d4a', W = '#f1f1f4', E = '#ffc857'
      const head = part([[0, -1.8, 1.2, 4.8, 4.2, 4, C], [0, -1.8, 3.3, 2.2, 1.6, 0.6, W], [0, -0.6, 3.65, 0.7, 0.5, 0.2, '#ef9aa8'], [-1.4, 0.4, 3.25, 1, 1, 0.2, E], [1.4, 0.4, 3.25, 1, 1, 0.2, E], [-1.4, 0.4, 3.32, 0.35, 1, 0.2, '#111'], [1.4, 0.4, 3.32, 0.35, 1, 0.2, '#111'], [-1.6, 2.4, 1.2, 1.4, 1.5, 0.8, C], [1.6, 2.4, 1.2, 1.4, 1.5, 0.8, C]], [0, 7.4, 3.4])
      const tail = part([[0, 0, -0.4, 1, 4.6, 1, C], [0, 4.4, 0.1, 1, 1, 2, W]], [0, 6.2, -3.8])
      return assemble([[0, 3.8, 0, 3.8, 3.6, 8.4, C], [0, 3.6, 2.4, 2.8, 1.4, 3, W]], head, four(1.1, 4, 3, -3, 1.2, C, W), tail)
    }
    case 'robot': {
      const W = '#f3ede4', D = '#2a2438', A = '#ff9d5c'
      const head = part([[0, -2.4, 0, 7, 5.4, 5.4, W], [0, -1.6, 2.75, 5.6, 3.8, 0.3, D], [-1.4, -0.1, 2.95, 1.1, 1.3, 0.2, '#8ff0e0'], [1.4, -0.1, 2.95, 1.1, 1.3, 0.2, '#8ff0e0'], [0, -1, 2.95, 1.8, 0.4, 0.2, '#8ff0e0'], [-3.8, -1, 0, 0.8, 2.2, 2.2, A], [3.8, -1, 0, 0.8, 2.2, 2.2, A], [0, 3, 0, 0.5, 1.8, 0.5, D], [0, 4.6, 0, 1.3, 1.3, 1.3, A]], [0, 11, 0])
      return assemble([[0, 3.4, 0, 5.4, 5, 4, W], [0, 4.6, 2.05, 2.4, 2, 0.2, A], [-3.3, 4, 0.2, 1.2, 4, 1.4, D], [3.3, 4, 0.2, 1.2, 4, 1.4, D]], head, [[-1.4, 3.6, 0, 1.8, 3.6, D, A], [1.4, 3.6, 0, 1.8, 3.6, D, A]])
    }
    case 'bug': {
      const R = '#e8503a', D = '#231a22'
      const head = part([[0, -1.2, 0.8, 4, 3, 2.4, D], [-1.1, 0, 2.05, 1, 1, 0.2, '#fff'], [1.1, 0, 2.05, 1, 1, 0.2, '#fff'], [-1.1, 0, 2.15, 0.5, 0.5, 0.2, '#111'], [1.1, 0, 2.15, 0.5, 0.5, 0.2, '#111'], [-1.3, 1.8, 1.2, 0.4, 2, 0.4, D], [1.3, 1.8, 1.2, 0.4, 2, 0.4, D], [-1.3, 3.6, 1.2, 0.8, 0.8, 0.8, '#ffb27a'], [1.3, 3.6, 1.2, 0.8, 0.8, 0.8, '#ffb27a']], [0, 3.2, 3.6])
      const legs = [2, 0, -2].flatMap((z) => [[-3.2, 2, z, 0.8, 2, D], [3.2, 2, z, 0.8, 2, D]] as [number, number, number, number, number, string][])
      return assemble([[0, 1.4, 0, 6.4, 3.4, 7, R], [0, 4.6, 0, 4.8, 1.2, 5.4, R], [0, 1.5, 0, 0.5, 4.4, 7.1, D], [-1.9, 3.3, 1.7, 1.4, 2.55, 1.4, D], [1.9, 3.3, -1.7, 1.4, 2.55, 1.4, D], [1.9, 3.3, 1.9, 1.2, 2.55, 1.2, D], [-1.9, 3.3, -1.5, 1.2, 2.55, 1.2, D]], head, legs)
    }
  }
}

/** Swings the legs and the tail. `pace` is 0 when the animal stands still. */
export function animate(c: Critter, time: number, pace: number) {
  c.legs.forEach((l, i) => (l.rotation.x = Math.sin(time * 11 + (i % 2 ^ (i >> 1) % 2 ? Math.PI : 0)) * 0.7 * pace))
  if (c.tail) c.tail.rotation.y = Math.sin(time * 3) * 0.25
}
