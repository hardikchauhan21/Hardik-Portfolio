import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/**
 * Live 3D Neural Network Background built with Three.js.
 * Renders floating 3D nodes, connecting axon lines, pulsing signals,
 * and mouse-interactive 3D depth parallax.
 * Stays softly in the background without overpowering hero copy.
 */
export default function NeuralNetwork3D() {
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Scene setup
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      60,
      container.clientWidth / container.clientHeight,
      0.1,
      1000,
    )
    camera.position.z = 220

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(container.clientWidth, container.clientHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    // Node & Connection Data Generation (Neural Network Layers in 3D)
    const nodeCount = 75
    const maxDistance = 65
    const nodes: { position: THREE.Vector3; velocity: THREE.Vector3; baseScale: number }[] = []

    const positions = new Float32Array(nodeCount * 3)
    const colors = new Float32Array(nodeCount * 3)

    // Palette: Cyan (#38bdf8), Violet (#818cf8), Coral (#fb7185), Lavender (#c084fc)
    const colorChoices = [
      new THREE.Color('#38bdf8'),
      new THREE.Color('#818cf8'),
      new THREE.Color('#fb7185'),
      new THREE.Color('#c084fc'),
      new THREE.Color('#22d3ee'),
    ]

    for (let i = 0; i < nodeCount; i++) {
      const x = (Math.random() - 0.5) * 320
      const y = (Math.random() - 0.5) * 220
      const z = (Math.random() - 0.5) * 180

      positions[i * 3] = x
      positions[i * 3 + 1] = y
      positions[i * 3 + 2] = z

      const color = colorChoices[Math.floor(Math.random() * colorChoices.length)]
      colors[i * 3] = color.r
      colors[i * 3 + 1] = color.g
      colors[i * 3 + 2] = color.b

      nodes.push({
        position: new THREE.Vector3(x, y, z),
        velocity: new THREE.Vector3(
          (Math.random() - 0.5) * 0.12,
          (Math.random() - 0.5) * 0.12,
          (Math.random() - 0.5) * 0.08,
        ),
        baseScale: 1.5 + Math.random() * 2.5,
      })
    }

    // Node Points Geometry & Material
    const pointGeometry = new THREE.BufferGeometry()
    pointGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    pointGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))

    // Glowing sprite particle canvas texture
    const canvas = document.createElement('canvas')
    canvas.width = 32
    canvas.height = 32
    const ctx = canvas.getContext('2d')
    if (ctx) {
      const grad = ctx.createRadialGradient(16, 16, 0, 16, 16, 16)
      grad.addColorStop(0, 'rgba(255, 255, 255, 1)')
      grad.addColorStop(0.3, 'rgba(56, 189, 248, 0.8)')
      grad.addColorStop(0.7, 'rgba(129, 140, 248, 0.3)')
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, 32, 32)
    }

    const pointTexture = new THREE.CanvasTexture(canvas)
    const pointMaterial = new THREE.PointsMaterial({
      size: 7,
      vertexColors: true,
      map: pointTexture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      opacity: 0.85,
    })

    const pointsMesh = new THREE.Points(pointGeometry, pointMaterial)
    scene.add(pointsMesh)

    // Lines (Axon Connections) Geometry & Material
    const lineMaxPairs = (nodeCount * (nodeCount - 1)) / 2
    const linePositions = new Float32Array(lineMaxPairs * 6)
    const lineColors = new Float32Array(lineMaxPairs * 6)

    const lineGeometry = new THREE.BufferGeometry()
    lineGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3))
    lineGeometry.setAttribute('color', new THREE.BufferAttribute(lineColors, 3))

    const lineMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })

    const linesMesh = new THREE.LineSegments(lineGeometry, lineMaterial)
    scene.add(linesMesh)

    // Interactive Mouse Tracking
    let mouseX = 0
    let mouseY = 0
    let targetMouseX = 0
    let targetMouseY = 0

    const handleMouseMove = (e: MouseEvent) => {
      if (reducedMotion) return
      const halfW = window.innerWidth / 2
      const halfH = window.innerHeight / 2
      targetMouseX = (e.clientX - halfW) * 0.15
      targetMouseY = (e.clientY - halfH) * 0.15
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })

    // Resize Handler
    const handleResize = () => {
      if (!container) return
      camera.aspect = container.clientWidth / container.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(container.clientWidth, container.clientHeight)
    }

    window.addEventListener('resize', handleResize)

    // Animation Loop
    let animationFrameId: number
    let clock = new THREE.Clock()

    const animate = () => {
      const elapsedTime = clock.getElapsedTime()

      // Smooth camera mouse follow
      mouseX += (targetMouseX - mouseX) * 0.05
      mouseY += (targetMouseY - mouseY) * 0.05

      camera.position.x = mouseX
      camera.position.y = -mouseY
      camera.lookAt(scene.position)

      if (!reducedMotion) {
        // Rotate graph gently
        scene.rotation.y = elapsedTime * 0.04
        scene.rotation.x = Math.sin(elapsedTime * 0.02) * 0.05

        // Update node positions softly
        const posAttr = pointGeometry.attributes.position as THREE.BufferAttribute
        const posArray = posAttr.array as Float32Array

        for (let i = 0; i < nodeCount; i++) {
          const node = nodes[i]
          node.position.add(node.velocity)

          // Bounce off boundary limits
          if (Math.abs(node.position.x) > 160) node.velocity.x *= -1
          if (Math.abs(node.position.y) > 110) node.velocity.y *= -1
          if (Math.abs(node.position.z) > 90) node.velocity.z *= -1

          posArray[i * 3] = node.position.x
          posArray[i * 3 + 1] = node.position.y
          posArray[i * 3 + 2] = node.position.z
        }
        posAttr.needsUpdate = true

        // Update neural connection lines dynamically
        let vertexIdx = 0
        let colorIdx = 0

        for (let i = 0; i < nodeCount; i++) {
          for (let j = i + 1; j < nodeCount; j++) {
            const dist = nodes[i].position.distanceTo(nodes[j].position)

            if (dist < maxDistance) {
              const alpha = (1 - dist / maxDistance) * 0.45

              linePositions[vertexIdx++] = nodes[i].position.x
              linePositions[vertexIdx++] = nodes[i].position.y
              linePositions[vertexIdx++] = nodes[i].position.z

              linePositions[vertexIdx++] = nodes[j].position.x
              linePositions[vertexIdx++] = nodes[j].position.y
              linePositions[vertexIdx++] = nodes[j].position.z

              // Blend colors from node i and j with alpha intensity
              const c1 = colorChoices[i % colorChoices.length]
              const c2 = colorChoices[j % colorChoices.length]

              lineColors[colorIdx++] = c1.r * alpha
              lineColors[colorIdx++] = c1.g * alpha
              lineColors[colorIdx++] = c1.b * alpha

              lineColors[colorIdx++] = c2.r * alpha
              lineColors[colorIdx++] = c2.g * alpha
              lineColors[colorIdx++] = c2.b * alpha
            }
          }
        }

        lineGeometry.setDrawRange(0, vertexIdx / 3)
        const linePosAttr = lineGeometry.attributes.position as THREE.BufferAttribute
        const lineColAttr = lineGeometry.attributes.color as THREE.BufferAttribute
        linePosAttr.needsUpdate = true
        lineColAttr.needsUpdate = true
      }

      renderer.render(scene, camera)
      animationFrameId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', handleResize)
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement)
      }
      pointGeometry.dispose()
      pointMaterial.dispose()
      lineGeometry.dispose()
      lineMaterial.dispose()
      renderer.dispose()
    }
  }, [])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-75"
    />
  )
}
