import * as THREE from 'three'
import { blockColor, makeAtlas } from './atlas'
import { animate, makeCritter, type Critter, type Kind } from './critters'
import { buildMeshes } from './mesher'
import { Sky } from './Sky'
import { B, BIOMES, HEIGHT, SIZE, at, inside, makeIsland, type Biome, type Island } from './terrain'

export type Tool = 'break' | 'build'

interface Light { sun: string; power: number; sky: string; ground: string; ambient: number; sea: string }

const LIGHT: Record<Biome, Light> = {
  sunset: { sun: '#ffd2a0', power: 3.1, sky: '#ffd9c2', ground: '#8a6a7d', ambient: 1.9, sea: '#6cc0d0' },
  blossom: { sun: '#fff1e0', power: 2.9, sky: '#e8f1ff', ground: '#b08c96', ambient: 2.1, sea: '#74cbe0' },
  snow: { sun: '#fff6ea', power: 2.7, sky: '#dbe9ff', ground: '#8b93ad', ambient: 2.1, sea: '#7cc0e0' },
  night: { sun: '#cfd4ff', power: 1.5, sky: '#aeb0e6', ground: '#57507f', ambient: 1.7, sea: '#6a86dc' },
}
const FALLING: Record<Biome, { colors: string[]; size: number; speed: number; count: number }> = {
  sunset: { colors: ['#f7b04a', '#ef8a3c', '#ffd27a'], size: 0.34, speed: 1.5, count: 90 },
  blossom: { colors: ['#f7a8c0', '#ffd3df', '#fff'], size: 0.32, speed: 1.3, count: 120 },
  snow: { colors: ['#ffffff'], size: 0.24, speed: 1.9, count: 240 },
  night: { colors: ['#ffd98a', '#ffe9b8'], size: 0.17, speed: -0.35, count: 90 },
}
const WALKERS: Record<Biome, Kind[]> = {
  sunset: ['redpanda', 'robot', 'dog'],
  blossom: ['monal', 'redpanda', 'cat'],
  snow: ['yak', 'yak', 'robot'],
  night: ['cat', 'robot', 'redpanda'],
}

interface Walker extends Critter { x: number; z: number; fromX: number; fromZ: number; fromY: number; y: number; t: number; wait: number; turn: number; jump: number }

export interface WorldEvents { onChange: (broken: number, built: number) => void }

export class World {
  private renderer: THREE.WebGLRenderer
  private scene = new THREE.Scene()
  private camera = new THREE.PerspectiveCamera(26, 1, 1, 400)
  private sun = new THREE.DirectionalLight()
  private hemi = new THREE.HemisphereLight()
  private lamps: THREE.PointLight[] = []
  private land = new THREE.Mesh<THREE.BufferGeometry, THREE.MeshLambertMaterial>()
  private sea = new THREE.Mesh<THREE.BufferGeometry, THREE.MeshLambertMaterial>()
  private marker: THREE.LineSegments
  private falling = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 0.15, 1), new THREE.MeshBasicMaterial(), 240)
  private drops: { x: number; y: number; z: number; s: number; p: number }[] = []
  private chips = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshLambertMaterial(), 240)
  private chipData: { p: THREE.Vector3; v: THREE.Vector3; life: number; size: number }[] = []
  private nextChip = 0
  private clouds = new THREE.Group()
  private walkers: Walker[] = []
  private uTime = { value: 0 }
  private uWave = { value: 0 }
  /** Where and when the last block changed: x, z, time. A ring runs over the land from there. */
  private uHit = { value: new THREE.Vector3(0, 0, -99) }
  private sky = new Sky()
  private look = { x: 0, y: 0, toX: 0, toY: 0 }
  /** How far the page is scrolled past the island, 0 to 1. */
  scrolled = 0

  private island!: Island
  private first!: Uint8Array
  private edits: { i: number; before: number; after: number }[] = []
  private fixing = false
  biome: Biome = 'sunset'

  private yaw = 0.72
  private pitch = 0.5
  private spin = 0
  private clock = new THREE.Clock()
  private running = false
  private frame = 0
  private mode: 'in' | 'out' | 'idle' = 'in'
  private pending?: () => void
  private down?: { x: number; y: number; id: number; moved: boolean }
  private ray = new THREE.Raycaster()
  tool: Tool = 'break'

  constructor(private canvas: HTMLCanvasElement, private events: WorldEvents, private calm: boolean) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap
    this.renderer.shadowMap.autoUpdate = false

    this.sun.position.set(-34, 46, 26)
    this.sun.castShadow = true
    this.sun.shadow.mapSize.set(2048, 2048)
    this.sun.shadow.bias = -0.0006
    this.sun.shadow.normalBias = 0.04
    Object.assign(this.sun.shadow.camera, { left: -36, right: 36, top: 36, bottom: -36, near: 1, far: 140 })
    this.scene.add(this.sun, this.hemi, this.clouds, this.sky.group)
    for (let i = 0; i < 6; i++) {
      const l = new THREE.PointLight('#ffb765', 0, 13, 1.6)
      this.lamps.push(l)
      this.scene.add(l)
    }

    // The blocks move in the vertex shader, so a whole new island costs one draw call.
    const patch = (wave: boolean) => (s: { uniforms: Record<string, unknown>; vertexShader: string; fragmentShader: string }) => {
      s.uniforms.uTime = this.uTime
      s.uniforms.uWave = this.uWave
      s.uniforms.uHit = this.uHit
      s.vertexShader = s.vertexShader
        .replace('#include <common>', '#include <common>\nattribute vec2 rise;uniform float uTime;uniform float uWave;uniform vec3 uHit;varying float vShown;')
        .replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
          vShown = clamp((uTime - rise.x) / 0.75, 0.0, 1.0);
          float left = pow(1.0 - vShown, 3.0);
          transformed.y += left * rise.y;
          float age = uWave - uHit.z;
          float ring = age * 15.0 - distance(position.xz, uHit.xy);
          transformed.y += exp(-ring * ring * 0.22 - age * 2.4) * 0.7;
          ${wave ? 'transformed.y += (sin(uWave * 1.6 + position.x * 0.8 + position.z * 0.5) * 0.06 - 0.03) * step(0.0, position.y);' : ''}`,
        )
      s.fragmentShader = s.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying float vShown;')
        .replace('void main() {', 'void main() {\nif (vShown <= 0.001) discard;')
    }
    this.land.material = new THREE.MeshLambertMaterial({ vertexColors: true })
    this.land.material.onBeforeCompile = patch(false)
    this.land.castShadow = this.land.receiveShadow = true
    this.land.frustumCulled = false
    const depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking })
    depth.onBeforeCompile = patch(false)
    this.land.customDepthMaterial = depth
    this.sea.material = new THREE.MeshLambertMaterial({ transparent: true, opacity: 0.78 })
    this.sea.material.onBeforeCompile = patch(true)
    this.sea.receiveShadow = true
    this.sea.frustumCulled = false
    this.scene.add(this.land, this.sea)

    this.marker = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.02, 1.02, 1.02)), new THREE.LineBasicMaterial({ color: '#1b1626' }))
    this.marker.visible = false
    this.scene.add(this.marker)
    this.falling.frustumCulled = this.chips.frustumCulled = false
    this.chips.castShadow = false
    const none = new THREE.Matrix4().makeScale(0, 0, 0)
    for (let i = 0; i < 240; i++) {
      this.chips.setMatrixAt(i, none)
      this.chips.setColorAt(i, new THREE.Color('#fff'))
      this.falling.setColorAt(i, new THREE.Color('#fff'))
      this.chipData.push({ p: new THREE.Vector3(), v: new THREE.Vector3(), life: 0, size: 0 })
      this.drops.push({ x: (Math.random() - 0.5) * 110, y: Math.random() * 62 - 8, z: (Math.random() - 0.5) * 60, s: 0.7 + Math.random() * 0.6, p: Math.random() * 7 })
    }
    this.scene.add(this.falling, this.chips)

    canvas.addEventListener('pointerdown', this.onDown)
    canvas.addEventListener('pointermove', this.onMove)
    canvas.addEventListener('pointerup', this.onUp)
    canvas.addEventListener('pointercancel', this.onCancel)
    canvas.addEventListener('pointerleave', this.onLeave)
    if (!calm) window.addEventListener('pointermove', this.onLook, { passive: true })
  }

  /** Shows a new island. The old one goes down first. */
  load(seed: number, biome: Biome, now = false) {
    const show = () => {
      this.biome = biome
      this.island = makeIsland(seed, biome)
      this.first = this.island.blocks.slice()
      this.edits = []
      this.events.onChange(0, 0)
      const l = LIGHT[biome]
      this.sun.color.set(l.sun)
      this.sun.intensity = l.power
      this.hemi.color.set(l.sky)
      this.hemi.groundColor.set(l.ground)
      this.hemi.intensity = l.ambient
      this.sea.material.color.set(l.sea)
      this.sea.material.emissive.set(l.sea).multiplyScalar(0.22)
      this.land.material.map?.dispose()
      this.land.material.map = makeAtlas(biome)
      this.land.material.needsUpdate = true
      this.lamps.forEach((lamp, i) => {
        const p = this.island.lamps[i]
        lamp.intensity = p ? (biome === 'night' ? 60 : 14) : 0
        if (p) lamp.position.set(p[0] - SIZE / 2 + 0.5, p[1] + 0.9, p[2] - SIZE / 2 + 0.5)
      })
      const f = FALLING[biome]
      this.falling.count = f.count
      for (let i = 0; i < f.count; i++) this.falling.setColorAt(i, new THREE.Color(f.colors[i % f.colors.length]))
      if (this.falling.instanceColor) this.falling.instanceColor.needsUpdate = true
      this.sky.setBiome(biome)
      this.makeClouds()
      this.makeWalkers()
      this.remesh()
      this.uTime.value = this.calm ? 99 : 0
      this.mode = this.calm ? 'idle' : 'in'
    }
    if (now || this.calm || !this.island) show()
    else {
      this.pending = show
      this.uTime.value = Math.min(this.uTime.value, 2.3)
      this.mode = 'out'
      this.spin = 1.6
    }
    if (this.calm) this.draw(0)
  }

  private remesh() {
    const { land, sea } = buildMeshes(this.island.blocks)
    this.land.geometry.dispose()
    this.sea.geometry.dispose()
    this.land.geometry = land
    this.sea.geometry = sea
    this.renderer.shadowMap.needsUpdate = true
  }

  private makeClouds() {
    this.clouds.clear()
    const m = new THREE.MeshBasicMaterial({ color: this.biome === 'night' ? '#8d8fd6' : '#ffffff', transparent: true, opacity: this.biome === 'night' ? 0.22 : 0.62 })
    const g = new THREE.BoxGeometry(1, 1, 1)
    for (let i = 0; i < 6; i++) {
      const cloud = new THREE.Group()
      for (let j = 0; j < 3; j++) {
        const b = new THREE.Mesh(g, m)
        b.scale.set(4 + Math.random() * 6, 1.2, 3 + Math.random() * 3)
        b.position.set((j - 1) * 3.4, j === 1 ? 0.7 : 0, (Math.random() - 0.5) * 2)
        cloud.add(b)
      }
      const a = (i / 6) * Math.PI * 2
      cloud.position.set(Math.cos(a) * 31, [35, 6, 37, 3, 36, 10][i], Math.sin(a) * 31)
      this.clouds.add(cloud)
    }
  }

  private top(x: number, z: number) {
    if (x < 1 || z < 1 || x >= SIZE - 1 || z >= SIZE - 1) return -1
    const { blocks } = this.island
    for (let y = HEIGHT - 1; y > 4; y--) {
      const b = blocks[at(x, y, z)]
      if (b === B.leafA || b === B.leafB || b === B.snowyLeaf || b === B.trunk || b === B.lamp) return -1
      if (b === B.water) return -1
      if (b && b !== B.flower) return y + 1
    }
    return -1
  }

  private makeWalkers() {
    this.walkers.forEach((w) => this.scene.remove(w.group))
    this.walkers = []
    for (const kind of WALKERS[this.biome]) {
      let x = 0, z = 0, y = -1
      for (let i = 0; i < 400 && y < 0; i++) {
        // Near the side that the camera sees first.
        x = Math.floor(SIZE / 2 + Math.random() * 14)
        z = Math.floor(SIZE / 2 + Math.random() * 14)
        y = this.top(x, z)
      }
      if (y < 0) continue
      const c = makeCritter(kind)
      c.group.scale.setScalar(kind === 'yak' ? 0.21 : 0.24)
      this.scene.add(c.group)
      this.walkers.push({ ...c, x, z, y, fromX: x, fromZ: z, fromY: y, t: 1, wait: Math.random() * 2 + 1, turn: Math.random() * 6, jump: 0 })
    }
  }

  private moveWalkers(dt: number, time: number) {
    for (const w of this.walkers) {
      w.group.visible = this.mode === 'idle' || this.uTime.value > 1.9
      if (w.t < 1) w.t = Math.min(1, w.t + dt * 2.1)
      else {
        const y = this.top(w.x, w.z)
        if (y >= 0 && y !== w.y) {
          w.fromX = w.x
          w.fromZ = w.z
          w.fromY = w.y
          w.y = y
          w.t = 0
        } else if ((w.wait -= dt) < 0) {
          const turns = [w.turn, w.turn + Math.PI / 2, w.turn - Math.PI / 2, w.turn + Math.PI]
          if (Math.random() < 0.25) turns.push(turns.shift()!)
          for (const a of turns) {
            const nx = w.x + Math.round(Math.sin(a)), nz = w.z + Math.round(Math.cos(a)), ny = this.top(nx, nz)
            const busy = this.walkers.some((o) => o !== w && Math.abs(o.x - nx) + Math.abs(o.z - nz) < 3)
            if (ny < 0 || Math.abs(ny - w.y) > 1 || busy) continue
            Object.assign(w, { fromX: w.x, fromZ: w.z, fromY: w.y, x: nx, z: nz, y: ny, t: 0 })
            w.turn = Math.atan2(Math.round(Math.sin(a)), Math.round(Math.cos(a)))
            break
          }
          w.wait = Math.random() < 0.72 ? 0 : 1 + Math.random() * 3
        }
      }
      const k = w.t
      const hop = w.y !== w.fromY ? Math.sin(k * Math.PI) * 0.7 : 0
      const half = SIZE / 2 - 0.5
      w.group.position.set(w.fromX + (w.x - w.fromX) * k - half, w.fromY + (w.y - w.fromY) * k + hop, w.fromZ + (w.z - w.fromZ) * k - half)
      if (w.jump > 0) {
        w.jump = Math.max(0, w.jump - dt * 1.5)
        w.group.position.y += Math.sin(w.jump * Math.PI) * 2.4
        w.group.rotation.y += dt * 9.4
      }
      let d = (w.turn - w.group.rotation.y) % (Math.PI * 2)
      if (d > Math.PI) d -= Math.PI * 2
      if (d < -Math.PI) d += Math.PI * 2
      w.group.rotation.y += d * Math.min(1, dt * 9)
      w.head.rotation.x = k >= 1 ? Math.sin(time * 1.4 + w.x) * 0.14 : 0
      w.head.rotation.y = k >= 1 ? Math.sin(time * 0.8 + w.z) * 0.4 : 0
      animate(w, time, k < 1 ? 1 : 0)
    }
  }

  // Looking around and clicking

  /** The camera leans a little to where the mouse is. */
  private onLook = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    this.look.toX = (e.clientX / window.innerWidth) * 2 - 1
    this.look.toY = (e.clientY / window.innerHeight) * 2 - 1
  }

  /** The animal under the mouse, unless land hides it. */
  private pickWalker(e: PointerEvent) {
    this.aim(e)
    const near = this.walkers
      .map((w) => ({ w, hit: this.ray.intersectObject(w.group, true)[0] }))
      .filter((h) => h.hit)
      .sort((a, b) => a.hit.distance - b.hit.distance)[0]
    if (!near) return null
    const land = this.ray.intersectObject(this.land, false)[0]
    return land && land.distance < near.hit.distance ? null : near.w
  }

  private aim(e: PointerEvent) {
    const r = this.canvas.getBoundingClientRect()
    this.ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2), this.camera)
  }

  private pick(e: PointerEvent) {
    this.aim(e)
    const hit = this.ray.intersectObject(this.land, false)[0]
    if (!hit?.face) return null
    const n = hit.face.normal
    const p = hit.point.clone().addScaledVector(n, this.tool === 'build' ? 0.4 : -0.4)
    const x = Math.floor(p.x + SIZE / 2), y = Math.floor(p.y), z = Math.floor(p.z + SIZE / 2)
    return inside(x, y, z) ? { x, y, z } : null
  }

  private onDown = (e: PointerEvent) => {
    this.down = { x: e.clientX, y: e.clientY, id: e.pointerId, moved: false }
  }
  private onMove = (e: PointerEvent) => {
    if (this.down && this.down.id === e.pointerId) {
      const dx = e.clientX - this.down.x
      if (!this.down.moved && Math.hypot(dx, e.clientY - this.down.y) > 6) {
        this.down.moved = true
        this.canvas.setPointerCapture(e.pointerId)
        this.marker.visible = false
      }
      if (this.down.moved) {
        this.yaw -= dx * 0.007
        this.spin = -dx * 0.007 * 30
        if (e.pointerType === 'mouse') this.pitch = Math.max(0.16, Math.min(1.1, this.pitch + (e.clientY - this.down.y) * 0.004))
        this.down.x = e.clientX
        this.down.y = e.clientY
        if (this.calm) this.draw(0)
      }
      return
    }
    if (e.pointerType !== 'mouse' || this.mode !== 'idle') return
    const c = this.pickWalker(e) ? null : this.pick(e)
    this.canvas.style.cursor = c || this.pickWalker(e) ? 'pointer' : 'grab'
    this.marker.visible = !!c
    if (c) this.marker.position.set(c.x - SIZE / 2 + 0.5, c.y + 0.5, c.z - SIZE / 2 + 0.5)
    if (this.calm) this.draw(0)
  }
  private onUp = (e: PointerEvent) => {
    const click = this.down && !this.down.moved
    this.down = undefined
    if (!click || this.mode !== 'idle' || this.fixing) return
    const animal = this.calm ? null : this.pickWalker(e)
    if (animal) {
      if (animal.jump <= 0) animal.jump = 1
      this.burst(animal.x, animal.y + 1, animal.z, '#ff7f9a', 12)
      return
    }
    const c = this.pick(e)
    if (!c) return
    const i = at(c.x, c.y, c.z)
    const before = this.island.blocks[i]
    if (this.tool === 'break') {
      if (!before) return
      this.change(i, 0)
      this.burst(c.x, c.y, c.z, before, 14)
      const above = at(c.x, c.y + 1, c.z)
      if (c.y + 1 < HEIGHT && this.island.blocks[above] === B.flower) this.change(above, 0)
    } else if (!before || before === B.water || before === B.flower) {
      this.change(i, B.brick)
      this.burst(c.x, c.y, c.z, B.brick, 5)
    }
    this.uHit.value.set(c.x - SIZE / 2 + 0.5, c.z - SIZE / 2 + 0.5, this.calm ? -99 : this.uWave.value)
    this.remesh()
    this.count()
    this.marker.visible = false
    if (this.calm) this.draw(0)
  }
  private onCancel = () => (this.down = undefined)
  private onLeave = () => {
    this.marker.visible = false
    if (this.calm) this.draw(0)
  }

  private change(i: number, after: number) {
    this.edits.push({ i, before: this.island.blocks[i], after })
    this.island.blocks[i] = after
  }

  private count() {
    let broken = 0, built = 0
    for (const i of new Set(this.edits.map((e) => e.i))) {
      const a = this.first[i], b = this.island.blocks[i]
      if (a && a !== B.flower && !b) broken++
      if (b === B.brick) built++
    }
    this.events.onChange(broken, built)
  }

  /** Undoes every change, newest first. */
  fix() {
    if (this.fixing || !this.edits.length) return
    this.fixing = true
    const each = Math.max(1, Math.ceil(this.edits.length / 24))
    const step = () => {
      for (let k = 0; k < each && this.edits.length; k++) {
        const e = this.edits.pop()!
        this.island.blocks[e.i] = e.before
        const x = e.i % SIZE, z = Math.floor(e.i / SIZE) % SIZE, y = Math.floor(e.i / SIZE / SIZE)
        this.burst(x, y, z, e.before || B.brick, 3)
      }
      this.remesh()
      this.count()
      if (this.calm) this.draw(0)
      if (this.edits.length) window.setTimeout(step, 45)
      else this.fixing = false
    }
    step()
  }

  private burst(x: number, y: number, z: number, block: number | string, n: number) {
    if (this.calm) return
    const color = new THREE.Color(typeof block === 'string' ? block : blockColor(this.biome, block))
    for (let k = 0; k < n; k++) {
      const c = this.chipData[this.nextChip]
      c.p.set(x - SIZE / 2 + 0.2 + Math.random() * 0.6, y + 0.2 + Math.random() * 0.6, z - SIZE / 2 + 0.2 + Math.random() * 0.6)
      c.v.set((Math.random() - 0.5) * 7, 3 + Math.random() * 6, (Math.random() - 0.5) * 7)
      c.life = 1
      c.size = 0.16 + Math.random() * 0.2
      this.chips.setColorAt(this.nextChip, color.clone().offsetHSL(0, 0, (Math.random() - 0.5) * 0.1))
      this.nextChip = (this.nextChip + 1) % 240
    }
    this.chips.instanceColor!.needsUpdate = true
  }

  // Drawing

  resize() {
    const w = this.canvas.clientWidth, h = this.canvas.clientHeight
    if (!w || !h) return
    this.renderer.setSize(w, h, false)
    this.camera.aspect = w / h
    const wide = w >= 900
    // On a computer the island sits right of the text, on a phone below it.
    const distance = wide ? Math.max(112, 112 * (1.6 / Math.max(this.camera.aspect, 0.9))) : Math.max(112, 92 / Math.min(this.camera.aspect, 1))
    this.camera.userData.distance = distance
    if (wide) this.camera.setViewOffset(w, h, -w * 0.225, -h * 0.02, w, h)
    else this.camera.setViewOffset(w, h, 0, -h * 0.215, w, h)
    this.camera.updateProjectionMatrix()
    if (!this.running) this.draw(0)
  }

  private o = new THREE.Object3D()
  private draw(dt: number) {
    if (!this.island) return
    const time = this.clock.elapsedTime
    this.uWave.value = time
    if (this.mode === 'in') {
      this.uTime.value += dt
      this.renderer.shadowMap.needsUpdate = true
      if (this.uTime.value > 2.9) this.mode = 'idle'
    } else if (this.mode === 'out') {
      this.uTime.value -= dt * 3.4
      this.renderer.shadowMap.needsUpdate = true
      if (this.uTime.value <= 0) {
        this.pending?.()
        this.pending = undefined
      }
    }
    if (!this.down?.moved) {
      this.yaw += this.spin * dt + (this.calm ? 0 : 0.045 * dt)
      this.spin *= Math.exp(-dt * 3.2)
    }
    this.look.x += (this.look.toX - this.look.x) * Math.min(1, dt * 3)
    this.look.y += (this.look.toY - this.look.y) * Math.min(1, dt * 3)
    // The camera flies in while an island builds, and rises over it when the page scrolls.
    const far = Math.pow(1 - Math.min(1, this.uTime.value / 2.9), 3)
    const d = (this.camera.userData.distance ?? 100) * (1 + far * 0.3 - this.scrolled * 0.12)
    const yaw = this.yaw - far * 1.1 + this.look.x * 0.09 + this.scrolled * 0.9
    const pitch = Math.min(1.25, this.pitch + this.look.y * 0.05 + this.scrolled * 0.45)
    this.camera.position.set(Math.sin(yaw) * Math.cos(pitch) * d, 15 + Math.sin(pitch) * d, Math.cos(yaw) * Math.cos(pitch) * d)
    this.camera.lookAt(0, 15, 0)
    this.moveWalkers(dt, time)
    this.sky.update(time, yaw)

    const f = FALLING[this.biome]
    for (let i = 0; i < f.count; i++) {
      const p = this.drops[i]
      p.y -= f.speed * p.s * dt * 1.6
      p.x += Math.sin(time * 0.7 + p.p) * dt * 0.9
      if (p.y < -10) p.y = 52
      if (p.y > 52) p.y = -10
      const glow = this.biome === 'night' ? 0.5 + 0.5 * Math.sin(time * 2 + p.p * 4) : 1
      this.o.position.set(p.x, p.y, p.z)
      this.o.rotation.set(time * p.s + p.p, time * 0.6 * p.s, p.p)
      this.o.scale.setScalar(f.size * p.s * glow)
      this.o.updateMatrix()
      this.falling.setMatrixAt(i, this.o.matrix)
    }
    this.falling.instanceMatrix.needsUpdate = true

    let alive = false
    this.chipData.forEach((c, i) => {
      if (c.life <= 0) return
      alive = true
      c.life -= dt * 1.25
      c.v.y -= 22 * dt
      c.p.addScaledVector(c.v, dt)
      this.o.position.copy(c.p)
      this.o.rotation.set(c.life * 6, c.life * 4, 0)
      this.o.scale.setScalar(Math.max(0, Math.min(1, c.life * 2)) * c.size)
      this.o.updateMatrix()
      this.chips.setMatrixAt(i, this.o.matrix)
    })
    if (alive) this.chips.instanceMatrix.needsUpdate = true
    this.clouds.rotation.y = time * 0.012
    // Animals cast shadows too. Every third frame is enough.
    if (this.mode === 'idle' && !this.calm && this.frame++ % 3 === 0) this.renderer.shadowMap.needsUpdate = true
    this.renderer.render(this.scene, this.camera)
  }

  start() {
    if (this.running || this.calm) return
    this.running = true
    this.clock.getDelta()
    this.renderer.setAnimationLoop(() => this.draw(Math.min(0.05, this.clock.getDelta())))
  }
  stop() {
    this.running = false
    this.renderer.setAnimationLoop(null)
  }
  /** For screenshots and tests. */
  step(seconds: number) {
    for (let t = 0; t < seconds; t += 0.05) {
      this.clock.elapsedTime += 0.05
      this.draw(0.05)
    }
  }
  dispose() {
    this.stop()
    window.removeEventListener('pointermove', this.onLook)
    this.canvas.removeEventListener('pointerdown', this.onDown)
    this.canvas.removeEventListener('pointermove', this.onMove)
    this.canvas.removeEventListener('pointerup', this.onUp)
    this.canvas.removeEventListener('pointercancel', this.onCancel)
    this.canvas.removeEventListener('pointerleave', this.onLeave)
    this.land.geometry.dispose()
    this.sea.geometry.dispose()
    this.land.material.map?.dispose()
    this.renderer.dispose()
  }
}

export const nextBiome = (b: Biome) => BIOMES[(BIOMES.indexOf(b) + 1) % BIOMES.length]
