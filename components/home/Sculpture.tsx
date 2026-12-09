"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import type { MotionValue } from "framer-motion";

const ORANGE = new THREE.Color("#FF5A1F");
const GOLD = new THREE.Color("#FFC928");

/**
 * Kinetic growth sculpture: a molten core inside orbiting metal rings, with
 * blades that rise into a spiral as you scroll. Progress 0 → 1 drives the change.
 */
function Rig({ progress, lite }: { progress: MotionValue<number>; lite: boolean }) {
  const root = useRef<THREE.Group>(null);
  const rings = useRef<THREE.Group>(null);
  const blades = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const dust = useRef<THREE.Points>(null);
  const smooth = useRef(0);
  const { viewport } = useThree();
  const wide = viewport.aspect > 1.15;
  const baseX = wide ? Math.min(3, viewport.width * 0.27) : 0;
  const baseY = wide ? 0 : 1.9;
  const baseScale = wide ? 1 : 0.55;

  const ringDefs = useMemo(
    () => [
      { r: 1.55, t: 0.045, tilt: [1.2, 0.2, 0] },
      { r: 1.95, t: 0.03, tilt: [0.4, 1.1, 0.3] },
      { r: 2.35, t: 0.055, tilt: [1.8, -0.5, 0.6] },
      { r: 2.8, t: 0.02, tilt: [0.9, 0.7, -0.8] },
    ],
    []
  );

  const bladeCount = 14;
  const dustGeo = useMemo(() => {
    const n = lite ? 250 : 700;
    const pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const r = 2.5 + Math.random() * 4;
      const a = Math.random() * Math.PI * 2;
      pos.set([Math.cos(a) * r, (Math.random() - 0.5) * 6, Math.sin(a) * r - 1], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return g;
  }, [lite]);

  const metal = useMemo(() => new THREE.MeshStandardMaterial({ color: "#1c1c1c", metalness: 1, roughness: 0.18 }), []);
  const brass = useMemo(() => new THREE.MeshStandardMaterial({ color: "#c98a2c", metalness: 1, roughness: 0.25 }), []);

  useFrame((state, delta) => {
    const p = progress.get();
    smooth.current += (p - smooth.current) * Math.min(1, delta * 3);
    const s = smooth.current;
    const t = state.clock.elapsedTime;

    if (root.current) {
      // mouse parallax + drift toward centre as the hero scrolls away
      root.current.rotation.y += (state.pointer.x * 0.35 + s * 1.2 - root.current.rotation.y) * delta * 2;
      root.current.rotation.x += (-state.pointer.y * 0.2 - root.current.rotation.x) * delta * 2;
      const k = Math.min(1, s * 1.6);
      root.current.position.x = THREE.MathUtils.lerp(baseX, 0, k);
      root.current.position.y = THREE.MathUtils.lerp(baseY, 0, k);
      root.current.scale.setScalar(baseScale * (1 + s * 0.35));
    }
    if (rings.current) {
      rings.current.children.forEach((m, i) => {
        const d = ringDefs[i];
        m.rotation.x = d.tilt[0] + t * (0.15 + i * 0.05) * (i % 2 ? -1 : 1);
        m.rotation.y = d.tilt[1] + t * 0.1;
        // rings open up and flatten into a horizon as you scroll
        m.rotation.x = THREE.MathUtils.lerp(m.rotation.x, Math.PI / 2, s);
        m.scale.setScalar(1 + s * (0.4 + i * 0.25));
      });
    }
    if (blades.current) {
      blades.current.children.forEach((m, i) => {
        const k = i / bladeCount;
        const ang = k * Math.PI * 2 + t * 0.25;
        const rad = 3.2 - s * 1.2;
        // from a flat halo into a rising growth spiral
        m.position.set(Math.cos(ang) * rad, THREE.MathUtils.lerp(-0.2, -2.2 + k * 4.4, s), Math.sin(ang) * rad);
        m.rotation.y = -ang;
        m.rotation.z = THREE.MathUtils.lerp(0.5, 0, s);
      });
    }
    if (core.current) {
      const pulse = 1 + Math.sin(t * 2) * 0.03;
      core.current.scale.setScalar(pulse * (1 + s * 0.2));
      (core.current.material as THREE.MeshStandardMaterial).emissiveIntensity = 1.1 + Math.sin(t * 2) * 0.25 + s * 1.2;
    }
    if (dust.current) dust.current.rotation.y = t * 0.03;
  });

  return (
    <group ref={root}>
      <mesh ref={core}>
        <icosahedronGeometry args={[0.95, lite ? 3 : 6]} />
        <meshStandardMaterial color="#ff4a10" emissive="#ff3d0a" emissiveIntensity={1.2} roughness={0.35} metalness={0.2} />
      </mesh>
      <mesh scale={1.12}>
        <icosahedronGeometry args={[0.95, 1]} />
        <meshStandardMaterial color="#111" metalness={1} roughness={0.3} wireframe />
      </mesh>
      <group ref={rings}>
        {ringDefs.map((d, i) => (
          <mesh key={i} material={i === 2 ? brass : metal}>
            <torusGeometry args={[d.r, d.t, 24, lite ? 96 : 200]} />
          </mesh>
        ))}
      </group>
      <group ref={blades}>
        {Array.from({ length: bladeCount }).map((_, i) => (
          <mesh key={i} material={i % 4 === 0 ? brass : metal}>
            <boxGeometry args={[0.06, 0.55 + (i % 3) * 0.2, 0.32]} />
          </mesh>
        ))}
      </group>
      <points ref={dust} geometry={dustGeo}>
        <pointsMaterial color={GOLD} size={0.025} transparent opacity={0.7} sizeAttenuation depthWrite={false} />
      </points>
      <pointLight color={ORANGE} intensity={30} distance={8} />
    </group>
  );
}

export default function Sculpture({ progress, lite }: { progress: MotionValue<number>; lite: boolean }) {
  return (
    <Canvas
      camera={{ position: [0, 0.4, 8], fov: 40 }}
      dpr={lite ? [1, 1.25] : [1, 1.75]}
      gl={{ antialias: !lite, alpha: true, powerPreference: "high-performance" }}
      resize={{ offsetSize: true }}
    >
      <ambientLight intensity={0.15} />
      <spotLight position={[4, 6, 5]} angle={0.4} penumbra={1} intensity={60} color="#F5F2EB" />
      <Rig progress={progress} lite={lite} />
      {!lite && <ContactShadows position={[2.4, -3, 0]} opacity={0.5} scale={12} blur={2.5} far={4} color="#000" />}
      <Environment resolution={256}>
        <Lightformer intensity={4} position={[0, 5, -4]} scale={[12, 2, 1]} color="#F5F2EB" />
        <Lightformer intensity={3} position={[-6, 1, 0]} rotation-y={Math.PI / 2} scale={[8, 3, 1]} color="#FF5A1F" />
        <Lightformer intensity={2.5} position={[6, -1, 0]} rotation-y={-Math.PI / 2} scale={[8, 3, 1]} color="#FFC928" />
        <Lightformer intensity={1} position={[0, -5, 2]} rotation-x={-Math.PI / 2} scale={[10, 10, 1]} color="#151515" />
      </Environment>
      {!lite && (
        <EffectComposer>
          <Bloom intensity={0.9} luminanceThreshold={0.55} luminanceSmoothing={0.3} mipmapBlur />
        </EffectComposer>
      )}
    </Canvas>
  );
}
