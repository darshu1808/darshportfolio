'use client'
import React, { useEffect, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

// Calm, museum-grade 3D sculptural ceramic/linen form in warm daylight studio lighting
function GallerySculpture({
  scrollRef,
  pointerRef,
}: {
  scrollRef: React.MutableRefObject<number>
  pointerRef: React.MutableRefObject<{ x: number; y: number }>
}) {
  const groupRef = useRef<THREE.Group>(null)
  const mainRef = useRef<THREE.Mesh>(null)
  const archRef = useRef<THREE.Mesh>(null)
  const { viewport } = useThree()
  const isCompact = viewport.width < 6

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const s = scrollRef.current
    const px = pointerRef.current.x
    const py = pointerRef.current.y

    if (groupRef.current) {
      const targetX = isCompact ? 0.5 : 1.7 + Math.sin(s * Math.PI * 1.8) * 1.2
      const targetY = -0.15 + Math.cos(s * Math.PI * 1.5) * 0.45
      const targetScale = isCompact ? 0.72 : 1.05
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX + px * 0.22, delta * 2)
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY + py * 0.18, delta * 2)
      groupRef.current.scale.setScalar(THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, delta * 2))
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, s * Math.PI * 1.6 + px * 0.2, delta * 1.6)
    }

    if (mainRef.current) {
      mainRef.current.rotation.x = t * 0.08 + s * 0.8
      mainRef.current.rotation.z = t * 0.06
    }

    if (archRef.current) {
      archRef.current.rotation.z = -t * 0.05 + s * 1.1
    }
  })

  return (
    <group ref={groupRef} position={[1.7, -0.1, -1.6]}>
      {/* Warm Matte Porcelain / Limestone Pebble Form */}
      <Float speed={1.1} rotationIntensity={0.14} floatIntensity={0.28}>
        <mesh ref={mainRef}>
          <icosahedronGeometry args={[1.65, 5]} />
          <MeshDistortMaterial
            color="#E8E1D4"
            roughness={0.78}
            metalness={0.04}
            distort={0.28}
            speed={0.9}
          />
        </mesh>
      </Float>

      {/* Secondary Soft Terracotta Ceramic Sphere tucked in depth */}
      <Float speed={0.9} rotationIntensity={0.1} floatIntensity={0.2}>
        <mesh position={[-1.4, -1.1, 0.5]}>
          <sphereGeometry args={[0.52, 48, 48]} />
          <meshStandardMaterial color="#C86D52" roughness={0.85} metalness={0.02} />
        </mesh>
      </Float>

      {/* Subtle Sculpted Stone Arch / Ring */}
      <mesh ref={archRef} rotation={[Math.PI * 0.35, 0.3, 0]}>
        <torusGeometry args={[2.1, 0.035, 24, 128]} />
        <meshStandardMaterial color="#D5CCB9" roughness={0.85} metalness={0.05} />
      </mesh>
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
      return <div className="w-full h-full bg-[#FAF8F4]" />
    }
    return this.props.children
  }
}

export default function GlobalCanvas() {
  const scrollRef = useRef(0)
  const pointerRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement
      const max = Math.max(1, doc.scrollHeight - window.innerHeight)
      scrollRef.current = Math.min(1, Math.max(0, window.scrollY / max))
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
    <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
      <CanvasErrorBoundary>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 6.8], fov: 40 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <color attach="background" args={['#FAF8F4']} />
          <fog attach="fog" args={['#FAF8F4', 7, 18]} />

          {/* Warm Daylight Gallery Lighting */}
          <ambientLight intensity={0.95} color="#FFFDF8" />
          <directionalLight position={[5, 8, 6]} intensity={1.35} color="#FFF5E4" />
          <directionalLight position={[-6, -3, 3]} intensity={0.55} color="#DCE4DE" />
          <pointLight position={[2, 2, 4]} intensity={0.5} color="#FFE9D6" />

          <GallerySculpture scrollRef={scrollRef} pointerRef={pointerRef} />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  )
}
