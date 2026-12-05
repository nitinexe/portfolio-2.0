
import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import {
  Float,
  MeshDistortMaterial,
  Environment,
  Sparkles,
} from '@react-three/drei'

function CameraRig() {
  useFrame((state, delta) => {
    const { pointer, camera } = state
    const smooth = Math.min(delta * 2, 1)

    camera.position.x += (pointer.x * 0.45 - camera.position.x) * smooth
    camera.position.y += (pointer.y * 0.3 - camera.position.y) * smooth

    camera.lookAt(0, 0, 0)
  })

  return null
}

function Core() {
  const mesh = useRef()

  useFrame((state, delta) => {
    if (!mesh.current) return

    mesh.current.rotation.x += delta * 0.15
    mesh.current.rotation.y += delta * 0.22

    mesh.current.position.y =
      Math.sin(state.clock.elapsedTime * 0.8) * 0.12
  })

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.8}>
      <mesh ref={mesh} scale={1.35}>
        <icosahedronGeometry args={[1, 32]} />

        <MeshDistortMaterial
          color="#b58aff"
          roughness={0.15}
          metalness={0.65}
          distort={0.38}
          speed={2}
        />
      </mesh>
    </Float>
  )
}

function Orb({ position, color, size, speed = 1 }) {
  return (
    <Float speed={speed} rotationIntensity={1.2} floatIntensity={1.5}>
      <mesh position={position}>
        <sphereGeometry args={[size, 48, 48]} />

        <meshPhysicalMaterial
          color={color}
          roughness={0.12}
          metalness={0.3}
          transmission={0.45}
          thickness={1.5}
          clearcoat={1}
        />
      </mesh>
    </Float>
  )
}

function SceneContent() {
  return (
    <>
      <ambientLight intensity={0.8} />

      <pointLight position={[4, 4, 5]} intensity={35} color="#b58aff" />
      <pointLight position={[-4, -2, 3]} intensity={25} color="#70e7ff" />
      <pointLight position={[0, 4, -3]} intensity={20} color="#ff8bba" />

      <Core />

      <Orb position={[-2, 1, 0]} color="#70e7ff" size={0.38} speed={1.3} />
      <Orb position={[2, -0.7, 0]} color="#ff9b54" size={0.45} speed={1.8} />
      <Orb position={[1.7, 1.5, -1]} color="#b9ff70" size={0.24} speed={2} />
      <Orb position={[-1.5, -1.5, 0]} color="#ff8bba" size={0.3} speed={1.5} />

      <Sparkles
        count={100}
        scale={6}
        size={2}
        speed={0.4}
        opacity={0.7}
        color="#ffffff"
      />

      <Environment preset="city" />
    </>
  )
}

export default function AbstractScene() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
      >
        <CameraRig />
        <SceneContent />
      </Canvas>
    </div>
  )
}
