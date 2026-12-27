import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Stars, Environment, Sparkles } from '@react-three/drei'
import { useRef } from 'react'
import * as THREE from 'three'

function Orb() {
  const mesh = useRef<THREE.Mesh>(null!)
  useFrame((state, delta) => {
    mesh.current.rotation.x += delta * 0.12
    mesh.current.rotation.y += delta * 0.2
    mesh.current.position.y = Math.sin(state.clock.elapsedTime * 0.7) * 0.12
  })
  return (
    <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.5}>
      <mesh ref={mesh} scale={1.48}>
        <icosahedronGeometry args={[1, 32]} />
        <MeshDistortMaterial color="#6d5dfc" roughness={0.18} metalness={0.75} distort={0.32} speed={1.7} />
      </mesh>
      <mesh scale={1.85}>
        <icosahedronGeometry args={[1, 2]} />
        <meshBasicMaterial color="#a89cff" wireframe transparent opacity={0.2} />
      </mesh>
    </Float>
  )
}

export default function Scene() {
  return (
    <div className="scene-wrap" aria-label="Animated abstract 3D object">
      <Canvas camera={{ position: [0, 0, 5.4], fov: 42 }} dpr={[1, 1.6]}>
        <ambientLight intensity={1.2} />
        <pointLight position={[4, 3, 4]} intensity={28} color="#8b7cff" />
        <pointLight position={[-4, -2, 2]} intensity={18} color="#18d6c5" />
        <Orb />
        <Stars radius={55} depth={35} count={1000} factor={2} fade speed={0.5} />
        <Sparkles count={45} scale={5.5} size={2} speed={0.25} color="#b7b0ff" />
        <Environment preset="city" />
      </Canvas>
    </div>
  )
}
