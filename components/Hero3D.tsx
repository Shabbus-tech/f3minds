"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer, MeshDistortMaterial, MeshTransmissionMaterial } from "@react-three/drei";
import { useRef } from "react";
import type { Group } from "three";

function Shapes() {
  const group = useRef<Group>(null);
  useFrame((state, delta) => {
    if (!group.current) return;
    const { x, y } = state.pointer;
    group.current.rotation.y += (x * 0.6 - group.current.rotation.y) * delta * 2;
    group.current.rotation.x += (-y * 0.4 - group.current.rotation.x) * delta * 2;
  });

  return (
    <group ref={group}>
      <Float speed={2} rotationIntensity={0.6} floatIntensity={1.2}>
        <mesh scale={1.55}>
          <icosahedronGeometry args={[1, 64]} />
          <MeshDistortMaterial color="#2f6b3e" emissive="#0d2a15" roughness={0.15} metalness={0.6} distort={0.42} speed={2.2} />
        </mesh>
      </Float>
      <Float speed={3} rotationIntensity={2} floatIntensity={2}>
        <mesh position={[2.6, 1.2, -0.5]} scale={0.55}>
          <torusGeometry args={[1, 0.38, 64, 128]} />
          <MeshTransmissionMaterial color="#c6ff3d" thickness={0.6} roughness={0.05} chromaticAberration={0.6} backside />
        </mesh>
      </Float>
      <Float speed={2.5} rotationIntensity={1.5} floatIntensity={1.5}>
        <mesh position={[-2.7, -1.1, 0.3]} scale={0.45}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#c6ff3d" roughness={0.2} metalness={0.9} />
        </mesh>
      </Float>
    </group>
  );
}

export default function Hero3D() {
  return (
    <Canvas resize={{ offsetSize: true }} camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 1.75]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.4} />
      <directionalLight position={[4, 4, 4]} intensity={2.2} color="#ffffff" />
      <pointLight position={[-4, -2, 2]} intensity={40} color="#c6ff3d" />
      <pointLight position={[3, -3, 1]} intensity={30} color="#ff5f9e" />
      <Shapes />
      {/* Local studio lighting: no HDR download needed */}
      <Environment resolution={256}>
        <Lightformer intensity={3} position={[0, 4, -6]} scale={[10, 4, 1]} color="#ffffff" />
        <Lightformer intensity={2} position={[-6, 0, 0]} rotation-y={Math.PI / 2} scale={[6, 6, 1]} color="#c6ff3d" />
        <Lightformer intensity={2} position={[6, 0, 0]} rotation-y={-Math.PI / 2} scale={[6, 6, 1]} color="#ff7ab6" />
      </Environment>
    </Canvas>
  );
}
