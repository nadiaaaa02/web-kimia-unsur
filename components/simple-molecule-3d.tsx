"use client"

import { Canvas } from "@react-three/fiber"
import { OrbitControls, Environment, ContactShadows, Sparkles } from "@react-three/drei"
import { useRef } from "react"
import * as THREE from "three"

function WaterMolecule() {
  const groupRef = useRef<THREE.Group>(null)

  // Sudut bengkok H-O-H = 104.5 derajat
  const angle = (104.5 * Math.PI) / 180
  const bondLength = 1.2

  // Posisi atom Hidrogen
  const h1Position: [number, number, number] = [bondLength * Math.sin(angle / 2), bondLength * Math.cos(angle / 2), 0]
  const h2Position: [number, number, number] = [-bondLength * Math.sin(angle / 2), bondLength * Math.cos(angle / 2), 0]

  return (
    <group ref={groupRef} rotation={[0.3, 0.5, 0]}>
      <mesh position={[0, 0, 0]} castShadow>
        <sphereGeometry args={[0.4, 64, 64]} />
        <meshPhysicalMaterial
          color="#ff3333"
          metalness={0.3}
          roughness={0.2}
          clearcoat={1}
          clearcoatRoughness={0.1}
          emissive="#ff6666"
          emissiveIntensity={0.2}
        />
      </mesh>

      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshBasicMaterial color="#ff4444" transparent opacity={0.15} />
      </mesh>

      <mesh position={h1Position} castShadow>
        <sphereGeometry args={[0.25, 64, 64]} />
        <meshPhysicalMaterial
          color="#ffffff"
          metalness={0.2}
          roughness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.05}
          emissive="#ddddff"
          emissiveIntensity={0.3}
        />
      </mesh>

      <mesh position={h1Position}>
        <sphereGeometry args={[0.32, 32, 32]} />
        <meshBasicMaterial color="#aaaaff" transparent opacity={0.2} />
      </mesh>

      <mesh position={h2Position} castShadow>
        <sphereGeometry args={[0.25, 64, 64]} />
        <meshPhysicalMaterial
          color="#ffffff"
          metalness={0.2}
          roughness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.05}
          emissive="#ddddff"
          emissiveIntensity={0.3}
        />
      </mesh>

      <mesh position={h2Position}>
        <sphereGeometry args={[0.32, 32, 32]} />
        <meshBasicMaterial color="#aaaaff" transparent opacity={0.2} />
      </mesh>

      <mesh position={[h1Position[0] / 2, h1Position[1] / 2, 0]} rotation={[0, 0, -angle / 2]} castShadow>
        <cylinderGeometry args={[0.09, 0.09, bondLength, 16]} />
        <meshPhysicalMaterial
          color="#e0e0e0"
          metalness={0.6}
          roughness={0.2}
          emissive="#ffffff"
          emissiveIntensity={0.1}
        />
      </mesh>

      <mesh position={[h2Position[0] / 2, h2Position[1] / 2, 0]} rotation={[0, 0, angle / 2]} castShadow>
        <cylinderGeometry args={[0.09, 0.09, bondLength, 16]} />
        <meshPhysicalMaterial
          color="#e0e0e0"
          metalness={0.6}
          roughness={0.2}
          emissive="#ffffff"
          emissiveIntensity={0.1}
        />
      </mesh>
    </group>
  )
}

function MethaneMolecule() {
  const groupRef = useRef<THREE.Group>(null)

  // Sudut tetrahedral = 109.5 derajat
  const bondLength = 1.3

  // Posisi 4 atom H dalam geometri tetrahedral sempurna
  const tetrahedralAngle = (109.5 * Math.PI) / 180

  // Perhitungan posisi tetrahedral yang benar
  const h1: [number, number, number] = [0, bondLength, 0]
  const h2: [number, number, number] = [
    bondLength * Math.sin(tetrahedralAngle) * Math.cos(0),
    -bondLength * Math.cos(tetrahedralAngle),
    bondLength * Math.sin(tetrahedralAngle) * Math.sin(0),
  ]
  const h3: [number, number, number] = [
    bondLength * Math.sin(tetrahedralAngle) * Math.cos((2 * Math.PI) / 3),
    -bondLength * Math.cos(tetrahedralAngle),
    bondLength * Math.sin(tetrahedralAngle) * Math.sin((2 * Math.PI) / 3),
  ]
  const h4: [number, number, number] = [
    bondLength * Math.sin(tetrahedralAngle) * Math.cos((4 * Math.PI) / 3),
    -bondLength * Math.cos(tetrahedralAngle),
    bondLength * Math.sin(tetrahedralAngle) * Math.sin((4 * Math.PI) / 3),
  ]

  const hPositions = [h1, h2, h3, h4]

  return (
    <group ref={groupRef} rotation={[0.3, 0.5, 0]}>
      <mesh position={[0, 0, 0]} castShadow>
        <sphereGeometry args={[0.35, 64, 64]} />
        <meshPhysicalMaterial
          color="#444444"
          metalness={0.4}
          roughness={0.2}
          clearcoat={1}
          clearcoatRoughness={0.1}
          emissive="#666666"
          emissiveIntensity={0.2}
        />
      </mesh>

      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.45, 32, 32]} />
        <meshBasicMaterial color="#555555" transparent opacity={0.15} />
      </mesh>

      {hPositions.map((pos, i) => {
        const direction = new THREE.Vector3(...pos).normalize()
        const quaternion = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction)
        const euler = new THREE.Euler().setFromQuaternion(quaternion)

        return (
          <group key={i}>
            {/* Atom Hidrogen dengan material premium */}
            <mesh position={pos} castShadow>
              <sphereGeometry args={[0.22, 64, 64]} />
              <meshPhysicalMaterial
                color="#ffffff"
                metalness={0.2}
                roughness={0.1}
                clearcoat={1}
                clearcoatRoughness={0.05}
                emissive="#ddddff"
                emissiveIntensity={0.3}
              />
            </mesh>

            {/* Outer glow untuk H */}
            <mesh position={pos}>
              <sphereGeometry args={[0.28, 32, 32]} />
              <meshBasicMaterial color="#aaaaff" transparent opacity={0.2} />
            </mesh>

            {/* Ikatan C-H dengan material premium */}
            <mesh position={[pos[0] / 2, pos[1] / 2, pos[2] / 2]} rotation={[euler.x, euler.y, euler.z]} castShadow>
              <cylinderGeometry args={[0.09, 0.09, bondLength, 16]} />
              <meshPhysicalMaterial
                color="#e0e0e0"
                metalness={0.6}
                roughness={0.2}
                emissive="#ffffff"
                emissiveIntensity={0.1}
              />
            </mesh>
          </group>
        )
      })}
    </group>
  )
}

export function SimpleMolecule3D({ type }: { type: "water" | "methane" }) {
  return (
    <div className="h-[300px] w-full rounded-lg bg-gradient-to-b from-blue-950 to-purple-950 overflow-hidden">
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }} shadows>
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} castShadow />
        <directionalLight position={[-5, -5, -5]} intensity={0.5} />
        <pointLight position={[0, 3, 0]} intensity={0.8} color="#ffffff" />
        <spotLight position={[0, 5, 5]} angle={0.3} intensity={0.6} castShadow />

        <Environment preset="night" />

        <Sparkles count={50} scale={8} size={2} speed={0.3} color="#ffffff" opacity={0.4} />

        {type === "water" ? <WaterMolecule /> : <MethaneMolecule />}

        <ContactShadows position={[0, -2, 0]} opacity={0.5} scale={10} blur={2} far={3} />

        <OrbitControls enableZoom={true} enablePan={false} autoRotate autoRotateSpeed={2} />
      </Canvas>
    </div>
  )
}
