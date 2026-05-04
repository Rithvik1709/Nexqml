import { useEffect, useRef } from 'react'
import * as THREE from 'three'

function sectionPresence(id) {
  const el = document.getElementById(id)
  if (!el) return 0
  const rect = el.getBoundingClientRect()
  const center = rect.top + rect.height / 2
  const distance = Math.abs(window.innerHeight / 2 - center)
  return Math.max(0, 1 - distance / (window.innerHeight * 0.82))
}

function makeRibbon(count, yOffset, color) {
  const geometry = new THREE.BufferGeometry()
  const positions = new Float32Array(count * 3)
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  const material = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.38 })
  const line = new THREE.Line(geometry, material)
  line.userData = { count, yOffset }
  return line
}

export default function ThreeResearchScene() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(window.innerWidth, window.innerHeight)
    let isNarrow = window.innerWidth < 768

    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x050914, 0.055)

    const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 80)
    camera.position.set(0.2, 0.4, 10)

    scene.add(new THREE.AmbientLight(0x9fc7d7, 0.48))

    const cyanLight = new THREE.PointLight(0x5ad7cc, 1.8, 26)
    cyanLight.position.set(-3.8, 3.5, 4)
    scene.add(cyanLight)

    const redLight = new THREE.PointLight(0xff5f5f, 1.1, 24)
    redLight.position.set(4.5, -2.6, 2)
    scene.add(redLight)

    const amberLight = new THREE.PointLight(0xffc96b, 0.8, 22)
    amberLight.position.set(1, 4, -5)
    scene.add(amberLight)

    const root = new THREE.Group()
    root.position.set(isNarrow ? 0.35 : 1.2, isNarrow ? -0.7 : -0.1, 0)
    root.scale.setScalar(isNarrow ? 0.78 : 1)
    scene.add(root)

    const planeW = 34
    const planeH = 18
    const gridGeo = new THREE.PlaneGeometry(planeW, planeH, 86, 44)
    const basePositions = gridGeo.attributes.position.array.slice()
    const gridMat = new THREE.MeshBasicMaterial({
      color: 0x58d8ca,
      wireframe: true,
      transparent: true,
      opacity: 0.105,
    })
    const field = new THREE.Mesh(gridGeo, gridMat)
    field.rotation.x = -1.06
    field.position.set(0, -2.8, -2.7)
    root.add(field)

    const surfaceGeo = new THREE.PlaneGeometry(planeW, planeH, 86, 44)
    const surfaceMat = new THREE.MeshBasicMaterial({
      color: 0x0d4c59,
      transparent: true,
      opacity: 0.05,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
    const surface = new THREE.Mesh(surfaceGeo, surfaceMat)
    surface.rotation.copy(field.rotation)
    surface.position.copy(field.position)
    root.add(surface)

    const paneGroup = new THREE.Group()
    const paneMat = new THREE.MeshBasicMaterial({
      color: 0xdaf8ff,
      transparent: true,
      opacity: 0.09,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
    const paneEdgeMat = new THREE.LineBasicMaterial({ color: 0xff6f61, transparent: true, opacity: 0.45 })
    for (let i = 0; i < 7; i++) {
      const w = 0.95 + (i % 3) * 0.28
      const h = 1.25 + (i % 2) * 0.35
      const pane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), paneMat.clone())
      pane.position.set(-4.5 + i * 1.35, -0.9 + Math.sin(i) * 0.8, -2.2 + (i % 3) * 0.75)
      pane.rotation.set(0.05 + i * 0.03, -0.35 + i * 0.1, -0.12 + i * 0.04)
      pane.userData = { phase: i * 0.7 }
      paneGroup.add(pane)

      const edges = new THREE.LineSegments(new THREE.EdgesGeometry(pane.geometry), paneEdgeMat.clone())
      edges.position.copy(pane.position)
      edges.rotation.copy(pane.rotation)
      edges.userData = { pane, phase: pane.userData.phase }
      paneGroup.add(edges)
    }
    root.add(paneGroup)

    const ribbonA = makeRibbon(260, 0.65, 0x76fff0)
    const ribbonB = makeRibbon(260, -0.2, 0xff7a68)
    const ribbonC = makeRibbon(260, -1.0, 0xffd37c)
    root.add(ribbonA, ribbonB, ribbonC)

    const bitsCount = 420
    const bitPositions = new Float32Array(bitsCount * 3)
    const bitSeeds = []
    for (let i = 0; i < bitsCount; i++) {
      bitSeeds.push({
        x: (Math.random() - 0.5) * 18,
        y: (Math.random() - 0.5) * 10,
        z: (Math.random() - 0.5) * 13,
        speed: 0.25 + Math.random() * 0.7,
        phase: Math.random() * Math.PI * 2,
      })
    }
    const bitGeo = new THREE.BufferGeometry()
    bitGeo.setAttribute('position', new THREE.BufferAttribute(bitPositions, 3))
    const bitMat = new THREE.PointsMaterial({
      color: 0xe8fbff,
      size: 0.026,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    })
    const bits = new THREE.Points(bitGeo, bitMat)
    scene.add(bits)

    const markerGeo = new THREE.IcosahedronGeometry(0.06, 0)
    const markerMat = new THREE.MeshBasicMaterial({ color: 0xff6f61, transparent: true, opacity: 0.8 })
    const markers = []
    for (let i = 0; i < 26; i++) {
      const marker = new THREE.Mesh(markerGeo, markerMat)
      marker.position.set((Math.random() - 0.5) * 9, (Math.random() - 0.5) * 4.2, (Math.random() - 0.5) * 5)
      marker.userData = { base: marker.position.clone(), phase: Math.random() * 6.28 }
      markers.push(marker)
      root.add(marker)
    }

    const aperture = new THREE.Mesh(
      new THREE.TorusGeometry(1.35, 0.025, 8, 96),
      new THREE.MeshBasicMaterial({ color: 0x76fff0, transparent: true, opacity: 0.38 })
    )
    aperture.position.set(-2.9, 0.9, -0.8)
    aperture.rotation.set(1.25, 0.08, -0.35)
    root.add(aperture)

    const startTime = performance.now()
    let animationFrame = 0
    let pointerX = 0
    let pointerY = 0
    let lastScroll = window.scrollY
    let scrollVelocity = 0

    const onPointerMove = (event) => {
      pointerX = event.clientX / window.innerWidth - 0.5
      pointerY = event.clientY / window.innerHeight - 0.5
    }

    const onResize = () => {
      isNarrow = window.innerWidth < 768
      camera.aspect = window.innerWidth / window.innerHeight
      camera.fov = isNarrow ? 54 : 48
      camera.updateProjectionMatrix()
      root.scale.setScalar(isNarrow ? 0.78 : 1)
      renderer.setSize(window.innerWidth, window.innerHeight)
    }

    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('resize', onResize)

    const updateRibbon = (line, t, scrollProgress, intensity, twist) => {
      const { count, yOffset } = line.userData
      const pos = line.geometry.attributes.position.array
      for (let i = 0; i < count; i++) {
        const p = i / (count - 1)
        const x = (p - 0.5) * 11.8
        const wave = Math.sin(p * Math.PI * 6 + t * (0.8 + twist) + yOffset * 2)
        const counter = Math.cos(p * Math.PI * 3.5 - t * 0.55 + scrollProgress * 8)
        pos[i * 3] = x
        pos[i * 3 + 1] = yOffset + wave * (0.38 + intensity * 0.3) + counter * 0.15
        pos[i * 3 + 2] = -1.2 + Math.sin(p * Math.PI * 4 + t * 0.4) * 1.15 + intensity * 0.7
      }
      line.geometry.attributes.position.needsUpdate = true
      line.material.opacity = 0.22 + intensity * 0.28
    }

    const animate = () => {
      const t = (performance.now() - startTime) / 1000
      const scrollMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      const scrollProgress = window.scrollY / scrollMax
      const dy = window.scrollY - lastScroll
      lastScroll = window.scrollY
      scrollVelocity = scrollVelocity * 0.9 + dy * 0.014

      const focus = sectionPresence('focus')
      const research = sectionPresence('research')
      const stack = sectionPresence('stack')
      const publications = sectionPresence('publications')
      const contact = sectionPresence('contact')
      const intensity = Math.max(focus, research, stack * 0.9, publications * 0.82)

      const fieldPositions = gridGeo.attributes.position.array
      const surfacePositions = surfaceGeo.attributes.position.array
      for (let i = 0; i < fieldPositions.length; i += 3) {
        const x = basePositions[i]
        const y = basePositions[i + 1]
        const d = Math.sqrt(x * x + y * y)
        const wave =
          Math.sin(d * 0.72 - t * 1.1 + scrollProgress * 7) * (0.22 + intensity * 0.3) +
          Math.cos(x * 0.7 + t * 0.45) * 0.08
        fieldPositions[i + 2] = wave
        surfacePositions[i + 2] = wave - 0.08
      }
      gridGeo.attributes.position.needsUpdate = true
      surfaceGeo.attributes.position.needsUpdate = true

      updateRibbon(ribbonA, t, scrollProgress, intensity, 0.08)
      updateRibbon(ribbonB, t + 1.6, scrollProgress, Math.max(publications, intensity * 0.7), 0.18)
      updateRibbon(ribbonC, t + 3.1, scrollProgress, Math.max(stack, intensity * 0.55), 0.03)

      const bitArray = bitGeo.attributes.position.array
      for (let i = 0; i < bitsCount; i++) {
        const seed = bitSeeds[i]
        const idx = i * 3
        const travel = ((t * seed.speed + seed.phase + scrollProgress * 6) % 12) - 6
        bitArray[idx] = seed.x + Math.sin(t * 0.22 + seed.phase) * 0.45
        bitArray[idx + 1] = seed.y * 0.62 + Math.cos(t * 0.3 + seed.phase) * 0.28
        bitArray[idx + 2] = travel + seed.z * 0.16
      }
      bitGeo.attributes.position.needsUpdate = true

      paneGroup.children.forEach((child) => {
        const phase = child.userData.phase || 0
        child.position.y += Math.sin(t * 0.8 + phase) * 0.0009
        child.rotation.z += Math.sin(t * 0.35 + phase) * 0.0008
        if (child.material) child.material.opacity = child.type === 'LineSegments' ? 0.28 + publications * 0.28 : 0.055 + publications * 0.08
      })

      markers.forEach((marker, i) => {
        const { base, phase } = marker.userData
        marker.position.x = base.x + Math.sin(t * 0.7 + phase) * (0.18 + intensity * 0.2)
        marker.position.y = base.y + Math.cos(t * 0.52 + phase) * 0.16
        marker.position.z = base.z + Math.sin(t * 0.42 + i) * 0.28
        marker.scale.setScalar(0.9 + Math.sin(t * 1.4 + phase) * 0.28 + intensity * 0.55)
      })

      aperture.rotation.z = t * 0.18 + scrollProgress * 4
      aperture.scale.setScalar(1 + Math.abs(scrollVelocity) * 0.16 + research * 0.22)
      aperture.material.opacity = 0.22 + research * 0.32 + Math.abs(scrollVelocity) * 0.05

      root.rotation.y = -0.17 + pointerX * 0.28 + scrollProgress * 0.55
      root.rotation.x = pointerY * 0.16 - intensity * 0.08
      root.position.x = (isNarrow ? 0.35 : 1.15) - scrollProgress * (isNarrow ? 0.45 : 1.2)
      root.position.y = (isNarrow ? -0.72 : -0.05) + Math.sin(t * 0.22) * 0.11 + contact * 0.35

      camera.position.x += (pointerX * 0.7 - camera.position.x) * 0.035
      camera.position.y += (0.45 - pointerY * 0.45 + stack * 0.35 - camera.position.y) * 0.04
      camera.position.z += ((isNarrow ? 11.2 : 9.6) - intensity * 1.55 - publications * 0.45 - camera.position.z) * 0.04
      camera.lookAt(0, -0.25, -1.2)

      cyanLight.intensity = 1.25 + intensity * 1.2
      redLight.intensity = 0.7 + publications * 1.15
      amberLight.intensity = 0.55 + stack * 0.75
      gridMat.opacity = 0.055 + intensity * 0.105
      surfaceMat.opacity = 0.028 + focus * 0.05
      bitMat.opacity = 0.48 + Math.max(research, publications) * 0.28

      renderer.render(scene, camera)
      animationFrame = window.requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.cancelAnimationFrame(animationFrame)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('resize', onResize)

      gridGeo.dispose()
      gridMat.dispose()
      surfaceGeo.dispose()
      surfaceMat.dispose()
      ribbonA.geometry.dispose()
      ribbonA.material.dispose()
      ribbonB.geometry.dispose()
      ribbonB.material.dispose()
      ribbonC.geometry.dispose()
      ribbonC.material.dispose()
      bitGeo.dispose()
      bitMat.dispose()
      markerGeo.dispose()
      markerMat.dispose()
      aperture.geometry.dispose()
      aperture.material.dispose()
      paneGroup.children.forEach((child) => {
        child.geometry.dispose()
        child.material.dispose()
      })
      renderer.dispose()
    }
  }, [])

  return <canvas id="ml-three-canvas" ref={canvasRef} />
}
