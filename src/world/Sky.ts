import * as THREE from 'three'
import type { Biome } from './terrain'

const BIRDS = 7
const PARTS = 3 // body, left wing, right wing

/** What flies around the island: a flock of birds and a balloon by day, stars and shooting stars at night. */
export class Sky {
  readonly group = new THREE.Group()
  private birds = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshLambertMaterial(), BIRDS * PARTS)
  private balloon = new THREE.Group()
  private stars: THREE.Points<THREE.BufferGeometry, THREE.PointsMaterial>
  private comet = new THREE.Mesh(new THREE.BoxGeometry(7, 0.16, 0.16), new THREE.MeshBasicMaterial({ color: '#fff3d6', transparent: true }))
  private night = false

  constructor() {
    this.birds.frustumCulled = false
    this.makeBalloon()
    const at: number[] = []
    for (let i = 0; i < 420; i++) {
      const y = Math.random() * 2 - 1, a = Math.random() * Math.PI * 2, r = Math.sqrt(1 - y * y)
      at.push(Math.cos(a) * r * 170, y * 170, Math.sin(a) * r * 170)
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3))
    this.stars = new THREE.Points(g, new THREE.PointsMaterial({ color: '#fff', size: 1.1, transparent: true }))
    this.group.add(this.birds, this.balloon, this.stars, this.comet)
  }

  /** A ball of blocks with stripes, and a basket. */
  private makeBalloon() {
    const spots: [number, number, number, string][] = []
    const R = 3.4
    for (let x = -4; x <= 4; x++)
      for (let y = -4; y <= 4; y++)
        for (let z = -4; z <= 4; z++) {
          const d = Math.hypot(x, y * (y < 0 ? 0.8 : 1), z)
          if (d > R || d < R - 1.2) continue
          const stripe = Math.floor(((Math.atan2(z, x) + Math.PI) / (Math.PI * 2)) * 8 + 0.01) % 2
          spots.push([x, y, z, stripe ? '#ff9a5c' : '#fff4e8'])
        }
    for (const x of [-0.5, 0.5]) for (const z of [-0.5, 0.5]) spots.push([x, -7, z, '#8a5a3c'])
    const blocks = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshLambertMaterial(), spots.length)
    const m = new THREE.Matrix4()
    spots.forEach(([x, y, z, color], i) => {
      blocks.setMatrixAt(i, m.makeTranslation(x, y, z))
      blocks.setColorAt(i, new THREE.Color(color))
    })
    this.balloon.add(blocks)
    const rope = new THREE.MeshLambertMaterial({ color: '#8a5a3c' })
    for (const x of [-0.9, 0.9])
      for (const z of [-0.9, 0.9]) {
        const r = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.6, 0.12), rope)
        r.position.set(x, -5.4, z)
        this.balloon.add(r)
      }
    this.balloon.scale.setScalar(0.62)
  }

  setBiome(biome: Biome) {
    this.night = biome === 'night'
    this.birds.visible = this.balloon.visible = !this.night
    this.stars.visible = this.comet.visible = this.night
    this.birds.material.color.set(biome === 'snow' ? '#4b5675' : '#ffffff')
  }

  private o = new THREE.Object3D()
  update(time: number, yaw: number) {
    if (this.night) {
      this.stars.material.opacity = 0.75 + 0.25 * Math.sin(time * 1.3)
      // One shooting star every six seconds, for about one second. It passes behind the island.
      const t = (time % 6) / 1.1
      this.comet.visible = t < 1
      if (t < 1) {
        const side = -50 + 55 * t + (Math.floor(time / 6) % 3) * 5
        const cos = Math.cos(yaw), sin = Math.sin(yaw)
        this.comet.position.set(side * cos - 40 * sin, 21 - 15 * t, -side * sin - 40 * cos)
        this.comet.rotation.set(0, yaw, -0.28, 'YXZ')
        this.comet.material.opacity = Math.sin(t * Math.PI)
      }
      return
    }
    for (let i = 0; i < BIRDS; i++) {
      // The flock flies in a V. Each bird is a little behind the one before it.
      const side = i % 2 ? 1 : -1, back = Math.ceil(i / 2)
      const a = time * 0.22 - back * 0.085
      const r = 25 + side * back * 1.5
      const flap = Math.sin(time * 9 + i * 1.3) * 0.75 * (Math.sin(time * 0.9 + i) > -0.55 ? 1 : 0.12)
      const y = 33 + Math.sin(time * 0.7 + i) * 0.6
      this.o.rotation.set(0, -a, 0, 'YXZ')
      this.o.position.set(Math.cos(a) * r, y, Math.sin(a) * r)
      this.o.scale.set(0.34, 0.3, 1.3)
      this.o.updateMatrix()
      this.birds.setMatrixAt(i * PARTS, this.o.matrix)
      for (const w of [-1, 1]) {
        this.o.rotation.set(0, -a, w * flap)
        this.o.position.set(Math.cos(a) * (r + w * 0.72 * Math.cos(flap)), y + 0.72 * Math.sin(flap), Math.sin(a) * (r + w * 0.72 * Math.cos(flap)))
        this.o.scale.set(1.3, 0.12, 0.62)
        this.o.updateMatrix()
        this.birds.setMatrixAt(i * PARTS + (w < 0 ? 1 : 2), this.o.matrix)
      }
    }
    this.birds.instanceMatrix.needsUpdate = true
    const b = time * 0.09 + 2.2
    this.balloon.position.set(Math.cos(b) * 25, 26 + Math.sin(time * 0.6) * 1.1, Math.sin(b) * 25)
    this.balloon.rotation.set(Math.sin(time * 0.8) * 0.04, time * 0.25, Math.cos(time * 0.7) * 0.05)
  }
}
