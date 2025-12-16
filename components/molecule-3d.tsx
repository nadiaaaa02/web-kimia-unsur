"use client"

import type React from "react"

import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls, Sphere, Html, Environment } from "@react-three/drei"
import { useRef } from "react"
import type * as THREE from "three"
import { EffectComposer, Bloom, ChromaticAberration } from "@react-three/postprocessing"
import { BlendFunction } from "postprocessing"

interface Atom {
  position: [number, number, number]
  color: string
  label: string
  size: number
  emission?: string
}

interface Bond {
  start: [number, number, number]
  end: [number, number, number]
}

function AtomSphere({ position, color, label, size, emission }: Atom) {
  const meshRef = useRef<THREE.Mesh>(null)
  const glowRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      // Subtle pulsing effect only, no movement
      const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.05
      meshRef.current.scale.set(scale, scale, scale)
    }
    if (glowRef.current) {
      // Pulsing glow effect
      const scale = 1 + Math.sin(state.clock.elapsedTime * 3) * 0.1
      glowRef.current.scale.set(scale, scale, scale)
    }
  })

  return (
    <group position={position}>
      {/* Outer glow layer */}
      <Sphere ref={glowRef} args={[size * 1.3, 32, 32]}>
        <meshBasicMaterial color={emission || color} transparent opacity={0.2} />
      </Sphere>

      {/* Main atom sphere with high-quality materials */}
      <Sphere ref={meshRef} args={[size, 64, 64]} castShadow receiveShadow>
        <meshPhysicalMaterial
          color={color}
          metalness={0.6}
          roughness={0.2}
          clearcoat={1.0}
          clearcoatRoughness={0.1}
          reflectivity={0.9}
          envMapIntensity={1.5}
          emissive={emission || color}
          emissiveIntensity={0.3}
        />
      </Sphere>

      {/* Label with enhanced styling */}
      <Html distanceFactor={10}>
        <div className="text-white font-bold text-base bg-gradient-to-br from-black/80 to-black/60 px-3 py-1.5 rounded-lg pointer-events-none whitespace-nowrap shadow-lg backdrop-blur-sm border border-white/20">
          {label}
        </div>
      </Html>
    </group>
  )
}

function Bond({ start, end }: Bond) {
  const meshRef = useRef<THREE.Mesh>(null)

  const direction = [end[0] - start[0], end[1] - start[1], end[2] - start[2]]
  const length = Math.sqrt(direction[0] ** 2 + direction[1] ** 2 + direction[2] ** 2)
  const midpoint: [number, number, number] = [(start[0] + end[0]) / 2, (start[1] + end[1]) / 2, (start[2] + end[2]) / 2]

  // Calculate rotation to align cylinder with bond direction
  const phi = Math.atan2(direction[1], direction[0])
  const theta = Math.acos(direction[2] / length)

  useFrame((state) => {
    if (meshRef.current) {
      // Subtle pulsing effect
      const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.03
      meshRef.current.scale.set(scale, 1, scale)
    }
  })

  return (
    <group position={midpoint} rotation={[0, 0, phi]} rotation-y={theta}>
      <mesh ref={meshRef} castShadow receiveShadow rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.12, 0.12, length, 16]} />
        <meshPhysicalMaterial
          color="#e0e0e0"
          metalness={0.7}
          roughness={0.25}
          clearcoat={0.8}
          envMapIntensity={1.2}
          emissive="#555555"
          emissiveIntensity={0.2}
        />
      </mesh>
    </group>
  )
}

function FloatingParticles() {
  const particlesRef = useRef<THREE.Points>(null)

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.05
    }
  })

  const particleCount = 100
  const positions = new Float32Array(particleCount * 3)

  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 20
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20
    positions[i * 3 + 2] = (Math.random() - 0.5) * 20
  }

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={particleCount} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#ffffff" transparent opacity={0.6} sizeAttenuation />
    </points>
  )
}

function RotatingGroup({ children }: { children: React.ReactNode }) {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.2
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.1
    }
  })

  return <group ref={groupRef}>{children}</group>
}

export function Molecule3D({ type = "water" }: { type?: "water" | "sodium" | "chlorine" | "methane" }) {
  const molecules = {
    water: {
      atoms: [
        {
          position: [0, 0.2, 0] as [number, number, number],
          color: "#ef4444",
          label: "O",
          size: 0.65,
          emission: "#ff6666",
        },
        {
          position: [-0.75, -0.4, 0.3] as [number, number, number],
          color: "#f0f0f0",
          label: "H",
          size: 0.38,
          emission: "#ffffff",
        },
        {
          position: [0.75, -0.4, 0.3] as [number, number, number],
          color: "#f0f0f0",
          label: "H",
          size: 0.38,
          emission: "#ffffff",
        },
      ],
      bonds: [
        { start: [0, 0.2, 0] as [number, number, number], end: [-0.75, -0.4, 0.3] as [number, number, number] },
        { start: [0, 0.2, 0] as [number, number, number], end: [0.75, -0.4, 0.3] as [number, number, number] },
      ],
    },
    sodium: {
      atoms: [
        {
          position: [0, 0, 0] as [number, number, number],
          color: "#fbbf24",
          label: "Na",
          size: 0.9,
          emission: "#fcd34d",
        },
      ],
      bonds: [],
    },
    chlorine: {
      atoms: [
        {
          position: [-1.05, 0, 0] as [number, number, number],
          color: "#10b981",
          label: "Cl",
          size: 0.75,
          emission: "#34d399",
        },
        {
          position: [1.05, 0, 0] as [number, number, number],
          color: "#10b981",
          label: "Cl",
          size: 0.75,
          emission: "#34d399",
        },
      ],
      bonds: [{ start: [-1.05, 0, 0] as [number, number, number], end: [1.05, 0, 0] as [number, number, number] }],
    },
    methane: {
      atoms: [
        {
          position: [0, 0, 0] as [number, number, number],
          color: "#374151",
          label: "C",
          size: 0.65,
          emission: "#6b7280",
        },
        {
          position: [0.94, 0.94, 0.94] as [number, number, number],
          color: "#f8f8f8",
          label: "H",
          size: 0.38,
          emission: "#ffffff",
        },
        {
          position: [-0.94, -0.94, 0.94] as [number, number, number],
          color: "#f8f8f8",
          label: "H",
          size: 0.38,
          emission: "#ffffff",
        },
        {
          position: [-0.94, 0.94, -0.94] as [number, number, number],
          color: "#f8f8f8",
          label: "H",
          size: 0.38,
          emission: "#ffffff",
        },
        {
          position: [0.94, -0.94, -0.94] as [number, number, number],
          color: "#f8f8f8",
          label: "H",
          size: 0.38,
          emission: "#ffffff",
        },
      ],
      bonds: [
        { start: [0, 0, 0] as [number, number, number], end: [0.94, 0.94, 0.94] as [number, number, number] },
        { start: [0, 0, 0] as [number, number, number], end: [-0.94, -0.94, 0.94] as [number, number, number] },
        { start: [0, 0, 0] as [number, number, number], end: [-0.94, 0.94, -0.94] as [number, number, number] },
        { start: [0, 0, 0] as [number, number, number], end: [0.94, -0.94, -0.94] as [number, number, number] },
      ],
    },
  }

  const selectedMolecule = molecules[type]

  return (
    <div className="w-full h-[400px] rounded-xl overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-purple-950 shadow-2xl border border-blue-500/20">
      <Canvas camera={{ position: [0, 0, 6], fov: 50 }} shadows gl={{ antialias: true, alpha: true }} dpr={[1, 2]}>
        <ambientLight intensity={0.4} />
        <directionalLight
          position={[10, 10, 10]}
          intensity={1.8}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        <pointLight position={[-10, -10, -10]} intensity={0.8} color="#4f46e5" />
        <pointLight position={[5, 5, -5]} intensity={0.6} color="#06b6d4" />
        <spotLight position={[0, 10, 0]} intensity={0.5} angle={0.3} penumbra={1} castShadow color="#ffffff" />

        <Environment preset="city" />

        <FloatingParticles />

        <RotatingGroup>
          {selectedMolecule.bonds.map((bond, index) => (
            <Bond key={`bond-${index}`} {...bond} />
          ))}
          {selectedMolecule.atoms.map((atom, index) => (
            <AtomSphere key={`atom-${index}`} {...atom} />
          ))}
        </RotatingGroup>

        <EffectComposer>
          <Bloom intensity={0.5} luminanceThreshold={0.2} luminanceSmoothing={0.9} mipmapBlur />
          <ChromaticAberration blendFunction={BlendFunction.NORMAL} offset={[0.0002, 0.0002]} />
        </EffectComposer>

        <OrbitControls enableZoom={true} enablePan={false} autoRotate={false} minDistance={4} maxDistance={12} />
      </Canvas>
    </div>
  )
}
