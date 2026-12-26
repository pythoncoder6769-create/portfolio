import { useEffect, useMemo, useRef, useState, type RefObject } from 'react'
import { Environment, Lightformer, MeshReflectorMaterial } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js'
import { TECH_STACK, type TechDefinition, type TechScrollState } from '../../data/tech'
import type { TechId } from '../../types'

const RAW_LOGOS = import.meta.glob('../../assets/tech/*.svg', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>

function logoSvg(id: TechId): string {
  const file = id === 'tailwind' ? 'tailwindcss' : id
  return RAW_LOGOS[`../../assets/tech/${file}.svg`] ?? ''
}

interface LogoPiece {
  geometry: THREE.ExtrudeGeometry
  material: THREE.MeshPhysicalMaterial
}

const FLOOR_Y = -2.72
const EXTRUDE_DEPTH = 15
const LAYER_STEP = 0.55
const CURVE_SEGMENTS = 10

function buildLogo(def: TechDefinition): LogoPiece[] {
  const raw = logoSvg(def.id)
  if (!raw) return []

  const flipped = raw.replace(
    /(<svg[^>]*>)([\s\S]*)(<\/svg>\s*$)/i,
    '$1<g transform="translate(0 128) scale(1 -1)">$2</g>$3',
  )

  const parsed = new SVGLoader().parse(flipped)
  const paths = parsed.paths.slice(0, def.pathLimit ?? parsed.paths.length)
  const pieces: Array<{ geometry: THREE.ExtrudeGeometry; color: string }> = []

  paths.forEach((path, pathIndex) => {
    const color = def.colors[Math.min(pathIndex, def.colors.length - 1)]
    const shapes = path.toShapes()

    shapes.forEach((shape) => {
      const geometry = new THREE.ExtrudeGeometry(shape, {
        depth: EXTRUDE_DEPTH,
        steps: 1,
        curveSegments: CURVE_SEGMENTS,
        bevelEnabled: true,
        bevelThickness: 1.2,
        bevelSize: 0.85,
        bevelOffset: 0,
        bevelSegments: 2,
      })
      geometry.translate(0, 0, pathIndex * LAYER_STEP)
      pieces.push({ geometry, color })
    })
  })

  if (!pieces.length) return []

  const bounds = new THREE.Box3()
  pieces.forEach(({ geometry }) => {
    geometry.computeBoundingBox()
    if (geometry.boundingBox) bounds.union(geometry.boundingBox)
  })

  const center = bounds.getCenter(new THREE.Vector3())
  const size = bounds.getSize(new THREE.Vector3())
  const normalize = 1 / Math.max(size.x, size.y, 0.001)

  return pieces.map(({ geometry, color }) => {
    geometry.translate(-center.x, -center.y, -center.z)
    geometry.scale(normalize, normalize, normalize)
    geometry.computeBoundingSphere()

    const isInk = color.toLowerCase() === '#323330'
    const material = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(color),
      roughness: isInk ? 0.46 : 0.3,
      metalness: 0.16,
      clearcoat: 0.7,
      clearcoatRoughness: 0.24,
      reflectivity: 0.62,
      envMapIntensity: 1.2,
    })

    return { geometry, material }
  })
}

interface SceneContentsProps {
  active: boolean
  scrollRef: RefObject<TechScrollState>
  onHoverChange?: (id: TechId | null) => void
  onReady?: () => void
}

function SceneContents({ active, scrollRef, onHoverChange, onReady }: SceneContentsProps) {
  const assets = useMemo(() => TECH_STACK.map((def) => buildLogo(def)), [])
  const { gl, viewport, invalidate } = useThree()

  const worldRef = useRef<THREE.Group>(null)
  const logoRefs = useRef<Array<THREE.Group | null>>([])
  const hoverProgress = useRef<number[]>(TECH_STACK.map(() => 0))
  const hoveredRef = useRef<number | null>(null)
  const [, setHovered] = useState<number | null>(null)
  const activeRef = useRef(active)
  const pointerTarget = useRef({ x: 0, y: 0, active: false })
  const pointer = useRef({ x: 0, y: 0 })
  const announcedRef = useRef(false)

  useEffect(() => {
    activeRef.current = active
    if (active) invalidate()
  }, [active, invalidate])

  useEffect(() => {
    const element = gl.domElement
    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      const rect = element.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      pointerTarget.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
      pointerTarget.current.y = -(((event.clientY - rect.top) / rect.height) * 2 - 1)
      pointerTarget.current.active = true
    }
    const handleLeave = () => {
      pointerTarget.current.active = false
    }

    element.addEventListener('pointermove', handleMove, { passive: true })
    element.addEventListener('pointerleave', handleLeave)
    element.addEventListener('pointercancel', handleLeave)

    return () => {
      element.removeEventListener('pointermove', handleMove)
      element.removeEventListener('pointerleave', handleLeave)
      element.removeEventListener('pointercancel', handleLeave)
    }
  }, [gl])

  const setHover = (index: number | null) => {
    if (hoveredRef.current === index) return
    hoveredRef.current = index
    setHovered(index)
    onHoverChange?.(index === null ? null : TECH_STACK[index].id)
  }

  useFrame((state, rawDelta) => {
    if (!announcedRef.current) {
      announcedRef.current = true
      onReady?.()
    }
    if (!activeRef.current) return

    const delta = Math.min(rawDelta, 0.05)
    const time = state.clock.elapsedTime
    const scroll = THREE.MathUtils.clamp(scrollRef.current?.progress ?? 0.5, 0, 1)

    const target = pointerTarget.current
    const pointerEase = 1 - Math.exp(-4.5 * delta)
    pointer.current.x += ((target.active ? target.x : 0) - pointer.current.x) * pointerEase
    pointer.current.y += ((target.active ? target.y : 0) - pointer.current.y) * pointerEase

    const world = worldRef.current
    if (world) {
      const targetRotY = pointer.current.x * 0.11 + (scroll - 0.5) * -0.2
      const targetRotX = -pointer.current.y * 0.065 + (scroll - 0.5) * 0.085
      const worldEase = 1 - Math.exp(-5 * delta)
      world.rotation.y += (targetRotY - world.rotation.y) * worldEase
      world.rotation.x += (targetRotX - world.rotation.x) * worldEase
      world.position.y = (0.5 - scroll) * 0.46
      world.position.x = pointer.current.x * 0.18
    }

    const hoverEase = 1 - Math.exp(-8 * delta)

    TECH_STACK.forEach((def, index) => {
      const group = logoRefs.current[index]
      if (!group) return

      const isHovered = hoveredRef.current === index
      hoverProgress.current[index] +=
        ((isHovered ? 1 : 0) - hoverProgress.current[index]) * hoverEase
      const lift = hoverProgress.current[index]

      group.position.set(
        def.position[0],
        def.position[1] + Math.sin(time * 0.8 + def.phase) * 0.075,
        def.position[2] +
          Math.sin(time * 0.6 + def.phase * 1.3) * 0.12 +
          lift * 0.48,
      )

      group.rotation.set(
        def.rotation[0] +
          Math.sin(time * 0.34 + def.phase) * 0.05 -
          pointer.current.y * 0.08 * lift,
        def.rotation[1] +
          Math.sin(time * 0.42 + def.phase) * 0.13 +
          pointer.current.x * 0.3 * lift,
        def.rotation[2] + Math.sin(time * 0.5 + def.phase) * 0.02,
      )

      group.scale.setScalar(def.scale * (1 + lift * 0.095))
    })

    state.invalidate()
  })

  const fit = Math.min(1, viewport.width / 13.1)

  return (
    <>
      <color attach="background" args={['#050505']} />
      <fog attach="fog" args={['#050505', 16, 36]} />

      <ambientLight intensity={0.34} />
      <directionalLight position={[6, 9, 8]} intensity={2.5} color="#ffffff" />
      <directionalLight position={[-7, 3, -4]} intensity={1.3} color="#b8c4ff" />

      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={4}
          color="#ffffff"
          position={[0, 5, -6]}
          scale={[12, 2, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.2}
          color="#ffe8d2"
          position={[-7, 2, 2]}
          scale={[2, 8, 1]}
          rotation={[0, Math.PI / 2, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.8}
          color="#dbe7ff"
          position={[7, 1, 2]}
          scale={[2, 7, 1]}
          rotation={[0, -Math.PI / 2, 0]}
        />
        <Lightformer
          form="ring"
          intensity={2}
          color="#ffffff"
          position={[0, 6, 3]}
          scale={4}
          rotation={[Math.PI / 2, 0, 0]}
        />
      </Environment>

      <group ref={worldRef} scale={fit}>
        {TECH_STACK.map((def, index) => (
          <group
            key={def.id}
            ref={(node) => {
              logoRefs.current[index] = node
            }}
            position={def.position}
            rotation={def.rotation}
            scale={def.scale}
            onPointerOver={(event) => {
              event.stopPropagation()
              setHover(index)
            }}
            onPointerOut={(event) => {
              event.stopPropagation()
              if (hoveredRef.current === index) setHover(null)
            }}
          >
            {assets[index].map((piece, pieceIndex) => (
              <mesh
                key={pieceIndex}
                geometry={piece.geometry}
                material={piece.material}
              />
            ))}
          </group>
        ))}
      </group>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, FLOOR_Y, 0]}>
        <planeGeometry args={[70, 40]} />
        <MeshReflectorMaterial
          resolution={256}
          blur={[280, 90]}
          mixBlur={1}
          mixStrength={12}
          depthScale={1.1}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.35}
          color="#070707"
          metalness={0.55}
          roughness={0.82}
          mirror={0.42}
        />
      </mesh>
    </>
  )
}

interface TechSceneProps {
  active: boolean
  scrollRef: RefObject<TechScrollState>
  onHoverChange?: (id: TechId | null) => void
  onReady?: () => void
  onFail?: () => void
}

export default function TechScene({
  active,
  scrollRef,
  onHoverChange,
  onReady,
  onFail,
}: TechSceneProps) {
  const readyRef = useRef(onReady)
  const failRef = useRef(onFail)

  useEffect(() => {
    readyRef.current = onReady
    failRef.current = onFail
  }, [onReady, onFail])

  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 1.5]}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      }}
      camera={{ fov: 32, near: 0.1, far: 80, position: [0, 0.65, 13] }}
      onCreated={({ gl, camera }) => {
        camera.lookAt(0, 0, 0)

        gl.domElement.addEventListener('webglcontextlost', (event) => {
          event.preventDefault()
          failRef.current?.()
        })
      }}
    >
      <SceneContents
        active={active}
        scrollRef={scrollRef}
        onHoverChange={onHoverChange}
        onReady={() => readyRef.current?.()}
      />
    </Canvas>
  )
}
