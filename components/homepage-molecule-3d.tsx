"use client"

import { Canvas } from "@react-three/fiber"
import { OrbitControls, Environment, Sparkles } from "@react-three/drei"
import { Suspense } from "react"
import * as THREE from "three"
import { EffectComposer, Bloom } from "@react-three/postprocessing"

function WaterMolecule() {
  const bondLength = 1.0
  const angleInDegrees = 104.5
  const halfAngleRad = (angleInDegrees / 2) * (Math.PI / 180)

  const oxygenPos = new THREE.Vector3(0, 0, 0)
  const hydrogen1Pos = new THREE.Vector3(bondLength * Math.sin(halfAngleRad), bondLength * Math.cos(halfAngleRad), 0)
  const hydrogen2Pos = new THREE.Vector3(-bondLength * Math.sin(halfAngleRad), bondLength * Math.cos(halfAngleRad), 0)

  const Bond = ({ start, end }: { start: THREE.Vector3; end: THREE.Vector3 }) => {
    const direction = new THREE.Vector3().subVectors(end, start)
    const length = direction.length()
    const midpoint = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5)

    const axis = new THREE.Vector3(0, 1, 0)
    const quaternion = new THREE.Quaternion().setFromUnitVectors(axis, direction.normalize())

    return (
      <group>
        <mesh position={midpoint.toArray()} quaternion={quaternion.toArray() as [number, number, number, number]}>
          <cylinderGeometry args={[0.08, 0.08, length, 16]} />
          <meshPhysicalMaterial
            color="#e5e5e5"
            roughness={0.15}
            metalness={0.6}
            clearcoat={0.8}
            clearcoatRoughness={0.2}
            reflectivity={1}
          />
        </mesh>
        {/* Outer glow layer */}
        <mesh position={midpoint.toArray()} quaternion={quaternion.toArray() as [number, number, number, number]}>
          <cylinderGeometry args={[0.12, 0.12, length, 16]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.15} />
        </mesh>
      </group>
    )
  }

  return (
    <group rotation={[0.3, 0, 0]}>
      <Bond start={oxygenPos} end={hydrogen1Pos} />
      <Bond start={oxygenPos} end={hydrogen2Pos} />

      <group position={oxygenPos.toArray()}>
        <mesh>
          <sphereGeometry args={[0.35, 64, 64]} />
          <meshPhysicalMaterial
            color="#ef4444"
            roughness={0.1}
            metalness={0.5}
            clearcoat={1}
            clearcoatRoughness={0.1}
            emissive="#ef4444"
            emissiveIntensity={0.3}
            reflectivity={1}
          />
        </mesh>
        {/* Outer glow */}
        <mesh>
          <sphereGeometry args={[0.45, 32, 32]} />
          <meshBasicMaterial color="#ff6b6b" transparent opacity={0.2} />
        </mesh>
        {/* Inner highlight */}
        <mesh position={[0.1, 0.1, 0.1]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.8} />
        </mesh>
      </group>

      <group position={hydrogen1Pos.toArray()}>
        <mesh>
          <sphereGeometry args={[0.22, 64, 64]} />
          <meshPhysicalMaterial
            color="#f8fafc"
            roughness={0.05}
            metalness={0.4}
            clearcoat={1}
            clearcoatRoughness={0.05}
            emissive="#e0e7ff"
            emissiveIntensity={0.2}
            reflectivity={1}
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.28, 32, 32]} />
          <meshBasicMaterial color="#dbeafe" transparent opacity={0.15} />
        </mesh>
        <mesh position={[0.08, 0.08, 0.08]}>
          <sphereGeometry args={[0.05, 16, 16]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      </group>

      <group position={hydrogen2Pos.toArray()}>
        <mesh>
          <sphereGeometry args={[0.22, 64, 64]} />
          <meshPhysicalMaterial
            color="#f8fafc"
            roughness={0.05}
            metalness={0.4}
            clearcoat={1}
            clearcoatRoughness={0.05}
            emissive="#e0e7ff"
            emissiveIntensity={0.2}
            reflectivity={1}
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.28, 32, 32]} />
          <meshBasicMaterial color="#dbeafe" transparent opacity={0.15} />
        </mesh>
        <mesh position={[0.08, 0.08, 0.08]}>
          <sphereGeometry args={[0.05, 16, 16]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      </group>
    </group>
  )
}

function ChlorineMolecule() {
  const bondLength = 1.5

  const chlorine1Pos = new THREE.Vector3(-bondLength / 2, 0, 0)
  const chlorine2Pos = new THREE.Vector3(bondLength / 2, 0, 0)

  return (
    <group rotation={[0, 0.3, 0]}>
      <group>
        <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.1, 0.1, bondLength, 16]} />
          <meshPhysicalMaterial
            color="#cbd5e1"
            roughness={0.15}
            metalness={0.7}
            clearcoat={0.9}
            clearcoatRoughness={0.1}
            reflectivity={1}
          />
        </mesh>
        <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.14, 0.14, bondLength, 16]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.12} />
        </mesh>
      </group>

      <group position={chlorine1Pos.toArray()}>
        <mesh>
          <sphereGeometry args={[0.4, 64, 64]} />
          <meshPhysicalMaterial
            color="#10b981"
            roughness={0.08}
            metalness={0.6}
            clearcoat={1}
            clearcoatRoughness={0.1}
            emissive="#10b981"
            emissiveIntensity={0.4}
            reflectivity={1}
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.52, 32, 32]} />
          <meshBasicMaterial color="#34d399" transparent opacity={0.2} />
        </mesh>
        <mesh position={[0.12, 0.12, 0.12]}>
          <sphereGeometry args={[0.09, 16, 16]} />
          <meshBasicMaterial color="#d1fae5" transparent opacity={0.9} />
        </mesh>
      </group>

      <group position={chlorine2Pos.toArray()}>
        <mesh>
          <sphereGeometry args={[0.4, 64, 64]} />
          <meshPhysicalMaterial
            color="#10b981"
            roughness={0.08}
            metalness={0.6}
            clearcoat={1}
            clearcoatRoughness={0.1}
            emissive="#10b981"
            emissiveIntensity={0.4}
            reflectivity={1}
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.52, 32, 32]} />
          <meshBasicMaterial color="#34d399" transparent opacity={0.2} />
        </mesh>
        <mesh position={[0.12, 0.12, 0.12]}>
          <sphereGeometry args={[0.09, 16, 16]} />
          <meshBasicMaterial color="#d1fae5" transparent opacity={0.9} />
        </mesh>
      </group>
    </group>
  )
}

export function HomepageMolecule3D({ type }: { type: "water" | "chlorine" }) {
  return (
    <div className="h-[300px] w-full rounded-xl border bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 shadow-2xl overflow-hidden">
      <Canvas camera={{ position: [0, 0, 4], fov: 50 }} shadows>
        <Suspense fallback={null}>
          <ambientLight intensity={0.4} />
          <directionalLight position={[5, 5, 5]} intensity={1.2} castShadow />
          <directionalLight position={[-5, -5, 5]} intensity={0.6} />
          <pointLight position={[0, 3, 2]} intensity={0.8} color="#60a5fa" />
          <pointLight position={[0, -3, -2]} intensity={0.5} color="#a78bfa" />
          <spotLight position={[3, 3, 3]} intensity={0.7} angle={0.3} penumbra={1} castShadow />

          <Environment preset="city" />

          <Sparkles count={40} scale={5} size={2} speed={0.3} opacity={0.4} color="#60a5fa" />

          <group>{type === "water" ? <WaterMolecule /> : <ChlorineMolecule />}</group>

          <OrbitControls enableZoom={true} enablePan={false} autoRotate autoRotateSpeed={1.5} />

          <EffectComposer>
            <Bloom intensity={0.5} luminanceThreshold={0.2} luminanceSmoothing={0.9} />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  )
}
