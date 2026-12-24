'use client'
import React, { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, Sparkles, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

// Scroll + Mouse reactive 3D Liquid Titanium Sculpture (runs across entire portfolio)
function SculpturalRig({ scrollRef, pointerRef }: { scrollRef: React.MutableRefObject<number>; pointerRef: React.MutableRefObject<{ x: number; y: number }> }) {
  const coreRef = useRef<THREE.Group>(null)
  const knotRef = useRef<THREE.Mesh>(null)
  const ring1Ref = useRef<THREE.Mesh>(null)
  const ring2Ref = useRef<THREE.Mesh>(null)
  const satRef = useRef<THREE.Mesh>(null)
  const { viewport } = useThree()

  const isCompact = viewport.width < 6

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const s = scrollRef.current // 0..1 across full page
    const px = pointerRef.current.x
    const py = pointerRef.current.y

    if (coreRef.current) {
      // Choreography across the full scroll journey (Hero -> Profile -> Work -> Reels -> Capabilities -> Footer)
      const targetX = isCompact
        ? 0
        : Math.sin(s * Math.PI * 3.0) * 2.1
      const targetY = Math.cos(s * Math.PI * 2.0) * 0.45
      const targetZ = -0.6 - Math.sin(s * Math.PI) * 1.1
      const targetScale = isCompact ? 0.7 : 1.0 + Math.sin(s * Math.PI * 2) * 0.14

      coreRef.current.position.x = THREE.MathUtils.lerp(coreRef.current.position.x, targetX + px * 0.35, delta * 2.8)
      coreRef.current.position.y = THREE.MathUtils.lerp(coreRef.current.position.y, targetY + py * 0.25, delta * 2.8)
      coreRef.current.position.z = THREE.MathUtils.lerp(coreRef.current.position.z, targetZ, delta * 2.2)
      coreRef.current.scale.setScalar(THREE.MathUtils.lerp(coreRef.current.scale.x, targetScale, delta * 2.5))
      coreRef.current.rotation.y = THREE.MathUtils.lerp(coreRef.current.rotation.y, s * Math.PI * 4 + px * 0.4, delta * 2.0)
      coreRef.current.rotation.x = THREE.MathUtils.lerp(coreRef.current.rotation.x, s * Math.PI * 1.5 - py * 0.25, delta * 2.0)
    }

    if (knotRef.current) {
      knotRef.current.rotation.x = t * 0.18 + s * 2.5
      knotRef.current.rotation.y = t * 0.24
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.14 + s * 3.0
      ring1Ref.current.rotation.x = Math.PI * 0.36 + py * 0.15
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.2 - s * 4.0
      ring2Ref.current.rotation.y = Math.PI * 0.25 + px * 0.2
    }

    if (satRef.current) {
      const a = t * 0.8 + s * 6
      satRef.current.position.set(Math.cos(a) * 2.35, Math.sin(a) * 0.9, Math.sin(a) * 2.0)
    }
  })

  return (
    <group ref={coreRef} position={[0, 0, -0.8]}>
      {/* Centerpiece Liquid-Metal Architectural Torus Knot */}
      <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.45}>
        <mesh ref={knotRef}>
          <torusKnotGeometry args={[1.05, 0.3, 180, 32, 2, 3]} />
          <MeshDistortMaterial
            color="#E8E4DC"
            metalness={0.94}
            roughness={0.14}
            distort={0.22}
            speed={1.8}
          />
        </mesh>
      </Float>

      {/* Inner Dark Obsidian Core Sphere */}
      <mesh>
        <sphereGeometry args={[0.58, 32, 32]} />
        <meshStandardMaterial color="#0A0C10" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Precision Machined Outer Telemetry Ring 1 */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[2.15, 0.012, 16, 128]} />
        <meshStandardMaterial color="#8EA4C8" metalness={0.9} roughness={0.2} transparent opacity={0.55} />
      </mesh>

      {/* Precision Machined Outer Telemetry Ring 2 (Ferrari Red Accent) */}
      <mesh ref={ring2Ref}>
        <torusGeometry args={[2.45, 0.008, 16, 128]} />
        <meshStandardMaterial color="#FF3B1F" emissive="#FF3B1F" emissiveIntensity={1.4} transparent opacity={0.75} />
      </mesh>

      {/* Orbiting Signal Red Laser Beacon */}
      <mesh ref={satRef}>
        <sphereGeometry args={[0.075, 24, 24]} />
        <meshStandardMaterial color="#FF3B1F" emissive="#FF3B1F" emissiveIntensity={2.8} toneMapped={false} />
      </mesh>
    </group>
  )
}

// Architectural Depth Grid Floor floating subtly below
function HorizonGrid({ scrollRef }: { scrollRef: React.MutableRefObject<number> }) {
  const gridRef = useRef<THREE.Group>(null)
  const positions = useMemo(() => {
    const pts: number[] = []
    const count = 220
    for (let i = 0; i < count; i++) {
      pts.push((Math.random() - 0.5) * 18, (Math.random() - 0.5) * 12, (Math.random() - 0.5) * 10 - 2)
    }
    return new Float32Array(pts)
  }, [])

  useFrame((state) => {
    if (gridRef.current) {
      gridRef.current.rotation.y = state.clock.elapsedTime * 0.018 + scrollRef.current * 0.8
    }
  })

  return (
    <group ref={gridRef}>
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={positions.length / 3}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial size={0.032} color="#E8E4DC" transparent opacity={0.35} sizeAttenuation />
      </points>
    </group>
  )
}

class CanvasErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean }> {
  constructor(props: { children: React.ReactNode }) {
    super(props)
    this.state = { hasError: false }
  }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full bg-[radial-gradient(ellipse_at_50%_35%,rgba(255,59,31,0.12),#060709_65%)]" />
      )
    }
    return this.props.children
  }
}

export default function GlobalCanvas() {
  const scrollRef = useRef(0)
  const pointerRef = useRef({ x: 0, y: 0 })
  const [scrollPct, setScrollPct] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement
      const max = Math.max(1, doc.scrollHeight - window.innerHeight)
      const p = Math.min(1, Math.max(0, window.scrollY / max))
      scrollRef.current = p
      setScrollPct(Math.round(p * 100))
    }
    const onMove = (e: MouseEvent) => {
      pointerRef.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -((e.clientY / window.innerHeight) * 2 - 1),
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('mousemove', onMove)
    }
  }, [])

  return (
    <>
      {/* Full-Viewport Persistent Three.js WebGL Stage */}
      <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
        <CanvasErrorBoundary>
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 0, 6.2], fov: 42 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          >
            <color attach="background" args={['#060709']} />
            <fog attach="fog" args={['#060709', 6, 18]} />

            {/* Automotive Studio Three-Point Lighting */}
            <ambientLight intensity={0.28} />
            <directionalLight position={[6, 6, 5]} intensity={2.4} color="#FFFFFF" />
            <pointLight position={[-6, 3, 4]} intensity={2.2} color="#8EA4C8" />
            <pointLight position={[5, -4, 3]} intensity={2.6} color="#FF3B1F" />
            <pointLight position={[0, 5, -4]} intensity={1.8} color="#E8E4DC" />

            <SculpturalRig scrollRef={scrollRef} pointerRef={pointerRef} />
            <HorizonGrid scrollRef={scrollRef} />
            <Sparkles count={45} scale={11} size={1.6} speed={0.25} color="#FF3B1F" opacity={0.35} />
          </Canvas>
        </CanvasErrorBoundary>

        {/* Subtle Dark Vignette for razor-sharp foreground text legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 45%, rgba(6,7,9,0.06) 0%, rgba(6,7,9,0.52) 72%, rgba(6,7,9,0.88) 100%)',
          }}
        />
      </div>

      {/* Right-Edge Automotive Telemetry Scroll Progress Rail */}
      <div className="fixed right-3 sm:right-5 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-center gap-2 pointer-events-none">
        <span className="font-mono text-[9px] text-white/45 tracking-widest">
          {String(scrollPct).padStart(2, '0')}
        </span>
        <div className="w-[2px] h-28 bg-white/12 rounded-full overflow-hidden">
          <div
            className="w-full bg-[#FF3B1F] transition-all duration-150"
            style={{ height: `${scrollPct}%` }}
          />
        </div>
        <span className="w-1.5 h-1.5 rounded-full bg-[#FF3B1F]" />
      </div>
    </>
  )
}
