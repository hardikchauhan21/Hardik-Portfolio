import * as THREE from 'three'
import { animate, makeCritter, type Critter, type Kind } from './critters'

/** A small transparent scene with a row of animals that look at the mouse. */
export class CritterStage {
  private renderer: THREE.WebGLRenderer
  private scene = new THREE.Scene()
  private camera = new THREE.OrthographicCamera()
  private critters: (Critter & { base: number; jump: number })[] = []
  private clock = new THREE.Clock()
  private mouse = { x: 0, y: 0 }

  constructor(private canvas: HTMLCanvasElement, kinds: Kind[], private opts: { gap: number; view: number; calm: boolean; walk?: boolean }) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    const sun = new THREE.DirectionalLight('#ffe2c4', 2.8)
    sun.position.set(-3, 5, 6)
    this.scene.add(sun, new THREE.HemisphereLight('#ffffff', '#6d5a78', 1.7))
    kinds.forEach((kind, i) => {
      const c = makeCritter(kind)
      const base = kinds.length > 1 ? (i - (kinds.length - 1) / 2) * -0.24 : -0.55
      c.group.position.x = (i - (kinds.length - 1) / 2) * opts.gap
      c.group.rotation.y = base
      this.scene.add(c.group)
      this.critters.push({ ...c, base, jump: 0 })
    })
    window.addEventListener('pointermove', this.onMouse, { passive: true })
    canvas.addEventListener('pointerdown', this.onPoke)
    this.resize()
  }

  private onMouse = (e: PointerEvent) => {
    this.mouse.x = e.clientX
    this.mouse.y = e.clientY
  }
  private onPoke = (e: PointerEvent) => {
    const r = this.canvas.getBoundingClientRect()
    const i = Math.min(this.critters.length - 1, Math.max(0, Math.floor(((e.clientX - r.left) / r.width) * this.critters.length)))
    if (!this.opts.calm && this.critters[i].jump <= 0) this.critters[i].jump = 1
  }

  resize() {
    const w = this.canvas.clientWidth, h = this.canvas.clientHeight
    if (!w || !h) return
    this.renderer.setSize(w, h, false)
    const half = this.opts.view / 2, tall = (half * h) / w
    Object.assign(this.camera, { left: -half, right: half, top: tall * 2, bottom: 0, near: -100, far: 200 })
    this.camera.position.set(0, 4, 40)
    this.camera.rotation.x = -0.1
    this.camera.updateProjectionMatrix()
    this.draw(0)
  }

  private draw(dt: number) {
    const time = this.clock.elapsedTime
    const r = this.canvas.getBoundingClientRect()
    this.critters.forEach((c, i) => {
      const cx = r.left + (r.width * (i + 0.5)) / this.critters.length
      const seen = this.mouse.x || this.mouse.y
      const yaw = seen ? Math.atan2(this.mouse.x - cx, 420) : 0
      const pitch = seen ? Math.atan2(this.mouse.y - (r.top + r.height / 2), 620) : 0
      c.head.rotation.y += (Math.max(-0.9, Math.min(0.9, yaw - c.group.rotation.y)) - c.head.rotation.y) * Math.min(1, dt * 7)
      c.head.rotation.x += (Math.max(-0.35, Math.min(0.45, pitch)) - c.head.rotation.x) * Math.min(1, dt * 7)
      if (c.jump > 0) c.jump = Math.max(0, c.jump - dt * 1.9)
      c.group.position.y = Math.sin(c.jump * Math.PI) * 4.5
      c.group.rotation.y = c.base + (this.opts.walk ? Math.sin(time * 0.5) * 0.5 : 0) + c.jump * c.jump * (3 - 2 * c.jump) * Math.PI * 2
      c.group.scale.y = 1 + Math.sin(time * 2 + i) * 0.012
      animate(c, time + i, this.opts.walk ? 0.35 : c.jump > 0 ? 0.6 : 0)
    })
    this.renderer.render(this.scene, this.camera)
  }

  start() {
    if (this.opts.calm) return this.draw(0)
    this.clock.getDelta()
    this.renderer.setAnimationLoop(() => this.draw(Math.min(0.05, this.clock.getDelta())))
  }
  stop() {
    this.renderer.setAnimationLoop(null)
  }
  dispose() {
    this.stop()
    window.removeEventListener('pointermove', this.onMouse)
    this.canvas.removeEventListener('pointerdown', this.onPoke)
    this.renderer.dispose()
  }
}
